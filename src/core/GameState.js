/**
 * GameState - Administrador reactivo del estado del juego
 * Integra:
 * - 4 barras gruesas estilo Pou: Hambre, Higiene, Energía, Amor/Felicidad
 * - TimeManager orgánico para degradación periódica controlada
 * - Validaciones de cuidado animal tipo Pou (rechazos tiernos si está llena/limpia/activa/cansada)
 * - Progresión real de Capítulos (Capítulo 1 -> 2 -> 3) conectada a hitos narrativos auténticos
 * - Integración con ModalQueue para evitar solapamiento de modales
 */
import { storage } from './StorageManager.js';
import { modalQueue } from '../ui/ModalQueue.js';

class GameStateManager {
    constructor() {
        this.data = storage.load();
        this.listeners = new Map();
        this.naturalDecayInterval = null;
        this.isSleeping = false;
        this.isDefeatActive = false;
        this.messageTimeout = null;

        // Sanitizar estadísticas para evitar flotantes no redondeados (ej. 19.450000000000003%)
        if (this.data) {
            this.data.bondLevel = Math.round(this.data.bondLevel || 0);
            this.data.hunger = Math.round(this.data.hunger ?? 65);
            this.data.cleanliness = Math.round(this.data.cleanliness ?? 65);
            this.data.energy = Math.round(this.data.energy ?? 70);
            this.data.happiness = Math.round(this.data.happiness ?? 60);

            // Sanitización y consistencia de Capítulos
            const hasBath = Boolean(this.data.hasFirstBath);
            const hasVac = this.isFullyVaccinated();

            if (!hasBath || !hasVac) {
                // Sin primer baño y 3 vacunas completas, SIEMPRE permanece en Capítulo 1
                this.data.chapter = 1;
                this.data.chapter1Completed = false;
                this.data.chapter2Completed = false;
            } else if (!this.data.hasCompletedBirthday && !this.data.chapter2Completed) {
                // Completó baño y vacunas: está viviendo el Capítulo 2
                this.data.chapter = 2;
                this.data.chapter1Completed = true;
                this.data.chapter2Completed = false;
                // Si venía con 100% de vínculo de Cap 1, ajustarlo a un valor tierno para vivir Cap 2
                if (this.data.bondLevel >= 100 && (this.data.playedGames || []).length < 2) {
                    this.data.bondLevel = 25;
                }
            } else {
                // Solo si completó el Capítulo 2 (100% vínculo + minijuegos) o fiesta de cumpleaños
                this.data.chapter = 3;
                this.data.chapter1Completed = true;
                this.data.chapter2Completed = true;
            }
        }

        this.lastKnownChapter = this.getChapter().num;

        // Exponer en window para retrocompatibilidad
        window.gameState = this.data;
    }

    on(event, callback) {
        if (!this.listeners.has(event)) {
            this.listeners.set(event, []);
        }
        this.listeners.get(event).push(callback);
    }

    off(event, callback) {
        if (!this.listeners.has(event)) return;
        const list = this.listeners.get(event);
        const idx = list.indexOf(callback);
        if (idx !== -1) {
            list.splice(idx, 1);
        }
    }

    emit(event, payload) {
        if (this.listeners.has(event)) {
            this.listeners.get(event).forEach(cb => {
                try { cb(payload); } catch (e) { console.error(e); }
            });
        }
    }

    get state() {
        return this.data;
    }

    setName(name) {
        this.data.name = name.trim();
        this.save();
        this.emit('nameChange', this.data.name);
    }

    // =========================================================================
    // 1. LÓGICA REAL DE CAPÍTULOS (PROGRESIÓN NARRATIVA CON HITOS AUTÉNTICOS)
    // =========================================================================
    /**
     * Capítulo 1 – Sanar y Confiar:
     * Comienza con la perrita sucia, tímida y con hambre.
     * Para pasar al Cap 2 DEBE:
     * 1. Haber recibido su primer baño completo (hasFirstBath: true)
     * 2. Haber comido al menos una vez (hasFedFirstTime: true)
     * 3. Haber completado los 3 sellos del Carnet de Vacunas (deworming, coreVaccine, healthCheck)
     */
    isChapter1Completed() {
        return Boolean(this.data.chapter1Completed || (this.data.chapter || 1) >= 2);
    }

    /**
     * Capítulo 2 – Volviendo a Jugar:
     * Se desbloquea la Biblioteca completa de Minijuegos y la tienda de Vestuario.
     * Para pasar al Cap 3 DEBE:
     * 1. Estar en el Capítulo 2
     * 2. Llenar completamente la barra de Vínculo al 100%
     * 3. Haber jugado a los minijuegos desbloqueados (al menos 2 minijuegos distintos)
     */
    isChapter2Completed() {
        return Boolean(this.data.chapter2Completed || (this.data.chapter || 1) >= 3);
    }

    getChapter() {
        const num = this.data.chapter || 1;
        if (num === 1) {
            return {
                num: 1,
                title: 'Cap. 1: Sanar y Confiar',
                desc: 'Báñala y completa los 3 sellos del Carnet de Vacunas para devolverle la confianza.'
            };
        } else if (num === 2) {
            return {
                num: 2,
                title: 'Cap. 2: Volviendo a Jugar',
                desc: 'Juega en los minijuegos desbloqueados y llena completamente tu barra de Vínculo al 100%.'
            };
        } else {
            return {
                num: 3,
                title: 'Cap. 3: Inseparables',
                desc: '¡Vínculo eterno y lealtad plena! Es hora de celebrar su gran fiesta de Cumpleaños.'
            };
        }
    }

    // =========================================================================
    // 2. VALIDACIONES DE CUIDADO REALISTA TIPO POU
    // =========================================================================
    /**
     * Validación para Jugar:
     * Si Energía < 15% o Hambre < 15%, la perrita se niega tiernamente
     */
    canPlay() {
        const energy = this.data.energy ?? 70;
        const hunger = this.data.hunger ?? 65;

        if (energy < 15) {
            return {
                allowed: false,
                reason: 'tired',
                message: '¡Estoy muy cansadita para jugar! Necesito dormir o descansar un poco en mi camita 💤'
            };
        }
        if (hunger < 15) {
            return {
                allowed: false,
                reason: 'hungry',
                message: '¡Tengo mucha hambre! Necesito comer algo rico antes de correr y jugar 🍖'
            };
        }
        return { allowed: true };
    }

    /**
     * Validación para Comer:
     * Si Hambre >= 98%, dice que ya está llena y rechaza la comida
     */
    canEat() {
        const hunger = this.data.hunger ?? 65;
        if (hunger >= 98) {
            return {
                allowed: false,
                message: '¡Ya tengo la pancita llena y contenta! No puedo comer más por ahora 🐾'
            };
        }
        return { allowed: true };
    }

    /**
     * Validación para Bañar:
     * Si Higiene >= 98%, indica que ya está súper limpia y brillante
     */
    canWash() {
        const cleanliness = this.data.cleanliness ?? 65;
        if (cleanliness >= 98) {
            return {
                allowed: false,
                message: '¡Ya estoy súper limpiecita, fresca y oliendo a flores! ✨'
            };
        }
        return { allowed: true };
    }

    /**
     * Validación para Dormir:
     * Si Energía > 85%, no te deja dormir ni saltar días
     */
    canSleep() {
        const energy = this.data.energy ?? 70;
        if (energy > 85) {
            return {
                allowed: false,
                message: '¡Aún tengo demasiada energía para dormir! Quiero jugar o compartir contigo ⚡'
            };
        }
        return { allowed: true };
    }

    // =========================================================================
    // 3. ACTUALIZACIÓN DE ESTADÍSTICAS Y TIME MANAGER
    // =========================================================================
    updateStat(stat, amount, setExact = false) {
        if (setExact) {
            this.data[stat] = amount;
        } else {
            this.data[stat] = (this.data[stat] || 0) + amount;
        }

        // Limitar entre 0 y 100
        this.data[stat] = Math.max(0, Math.min(100, Math.round(this.data[stat])));

        this.save();
        this.emit('statChange', { stat, value: this.data[stat], all: this.data });
        this.updateBarsDOM();
        this.checkCriticalDefeat();
        this.checkChapterTransition();
    }

    checkCriticalDefeat() {
        if (this.isDefeatActive) return;

        let criticalCount = 0;
        if ((this.data.hunger ?? 50) <= 0) criticalCount++;
        if ((this.data.cleanliness ?? 50) <= 0) criticalCount++;
        if ((this.data.energy ?? 50) <= 0) criticalCount++;
        if ((this.data.happiness ?? 50) <= 0) criticalCount++;

        // Si 2 o más necesidades vitales llegan al 0%
        if (criticalCount >= 2) {
            this.isDefeatActive = true;
            this.emit('criticalDefeatReached');
        }
    }

    recoverFromCritical() {
        this.isDefeatActive = false;
        this.data.hunger = 45;
        this.data.cleanliness = 45;
        this.data.energy = 45;
        this.data.happiness = 45;
        this.save();
        this.updateBarsDOM();
        this.emit('criticalRecovered');
    }

    addPaws(amount) {
        this.data.paws = Math.max(0, (this.data.paws || 0) + amount);
        this.save();
        this.emit('pawsChange', this.data.paws);
        this.updateBarsDOM();
    }

    addBond(amount) {
        const newBond = Math.max(0, Math.min(100, (this.data.bondLevel || 0) + amount));
        this.data.bondLevel = Math.round(newBond);
        this.save();
        this.emit('bondChange', this.data.bondLevel);
        this.updateBarsDOM();
        this.checkChapterTransition();
    }

    checkChapterTransition() {
        const currentCap = this.data.chapter || 1;

        if (currentCap === 1) {
            // Requisito estricto: el carnet de vacunas y el primer baño son obligatorios para pasar a Cap 2
            const hasBath = Boolean(this.data.hasFirstBath);
            const hasVaccines = this.isFullyVaccinated();

            if (hasBath && hasVaccines) {
                this.advanceToChapter(2);
            }
        } else if (currentCap === 2) {
            // Requisito estricto para pasar al Capítulo 3:
            // 1. Barra de Vínculo llena completamente al 100%
            // 2. Haber jugado al menos 2 minijuegos distintos en la Biblioteca
            const bond = this.data.bondLevel || 0;
            const playedCount = (this.data.playedGames || []).length;

            if (bond >= 100 && playedCount >= 2) {
                this.advanceToChapter(3);
            }
        }
    }

    advanceToChapter(targetChapter) {
        const oldChapter = this.data.chapter || 1;
        if (targetChapter <= oldChapter) return;

        this.data.chapter = targetChapter;

        if (targetChapter === 2) {
            this.data.chapter1Completed = true;
            // Al entrar al Capítulo 2, la barra de Vínculo inicia limpia (15%) para que el jugador
            // experimente el progreso completo de llenarla jugando y compartiendo con ella
            this.data.bondLevel = 15;
            this.save();
            this.updateBarsDOM();
            this.emit('chapterUnlocked', {
                chapter: 2,
                info: this.getChapter()
            });
            this.showMessage("🌟 ¡Capítulo 2: Volviendo a Jugar desbloqueado! 🐾", 4500);
        } else if (targetChapter === 3) {
            this.data.chapter2Completed = true;
            this.data.bondLevel = 100;
            this.save();
            this.updateBarsDOM();
            this.emit('chapterUnlocked', {
                chapter: 3,
                info: this.getChapter()
            });
            this.showMessage("🎂 ¡Capítulo 3: Inseparables! ¡Es hora de su fiesta de Cumpleaños! 🎉", 5000);

            // Desencadenar la fiesta de cumpleaños al llegar al Capítulo 3
            setTimeout(() => {
                this.checkBirthdayVictory();
            }, 800);
        }
    }

    checkBirthdayVictory() {
        if (this.data.hasCompletedBirthday) return;

        // Condición de Victoria: Estar estrictamente en Capítulo 3 con 100% de Vínculo
        if ((this.data.chapter || 1) >= 3 && (this.data.bondLevel || 0) >= 100) {
            this.emit('birthdayVictoryReady');
        }
    }

    markBirthdayCompleted() {
        this.data.hasCompletedBirthday = true;
        this.save();
    }

    // =========================================================================
    // 4. ACCIONES DE CUIDADO (COMIDA, BAÑO, SUEÑO, VESTUARIO)
    // =========================================================================
    /**
     * Alimentar en la nueva pestaña de Cocina
     */
    feedFood(foodId) {
        const validation = this.canEat();
        if (!validation.allowed) {
            this.showMessage(validation.message);
            return { success: false, reason: 'full', message: validation.message };
        }

        const FOOD_PROPS = {
            kibble: { name: 'Croquetas Nutritivas', hunger: 25, happiness: 5, pawsCost: 0, dirt: 6 },
            warm_milk: { name: 'Leche Tibia con Miel', hunger: 35, happiness: 10, pawsCost: 0, dirt: 8 },
            chicken_rice: { name: 'Pollo con Arroz Tibio', hunger: 50, happiness: 18, pawsCost: 8, dirt: 10 },
            cookie_treat: { name: 'Galletita Premio', hunger: 20, happiness: 22, pawsCost: 5, bond: 2, dirt: 6 },
            puppy_cake: { name: 'Pastelito Canino', hunger: 60, happiness: 30, pawsCost: 15, bond: 4, dirt: 12 }
        };

        const food = FOOD_PROPS[foodId] || FOOD_PROPS.kibble;

        if (food.pawsCost > 0 && (this.data.paws || 0) < food.pawsCost) {
            return {
                success: false,
                reason: 'insufficient_paws',
                message: `Necesitas ${food.pawsCost} Huellitas para este platillo especial 🐾`
            };
        }

        if (food.pawsCost > 0) {
            this.data.paws -= food.pawsCost;
        }

        this.data.hasFedFirstTime = true;
        this.updateStat('hunger', food.hunger);
        this.updateStat('happiness', food.happiness);
        if (food.bond) this.addBond(food.bond);

        // Comer ensucia progresivamente (migajitas en los bigotes y lametones de comida)
        const dirtAmount = food.dirt || 7;
        this.updateStat('cleanliness', -dirtAmount);

        this.save();
        this.emit('puppyFed', { foodId, food });
        return { success: true, food };
    }

    /**
     * Baño completado
     */
    recordFirstBath() {
        const wasFirst = !this.data.hasFirstBath;
        this.data.hasFirstBath = true;
        this.updateStat('cleanliness', 100, true);
        this.updateStat('happiness', 20);
        this.addBond(5);
        if (wasFirst) {
            this.addPaws(10);
            this.showMessage("¡Primer baño completado! Se siente limpia y segura en casa ✨");
        }
        this.save();
        this.emit('firstBathCompleted', { wasFirst });
        this.checkChapterTransition();
    }

    /**
     * Ciclo de Sueño realista: el Día avanza SOLO 1 vez por ciclo real
     */
    startSleepCycle() {
        const validation = this.canSleep();
        if (!validation.allowed) {
            this.showMessage(validation.message);
            return { success: false, message: validation.message };
        }

        this.isSleeping = true;
        this.data.lastSleepTime = Date.now();
        this.save();
        this.emit('sleepStarted');
        return { success: true };
    }

    /**
     * Ciclo de Sueño realista:
     * - Si la energía durmiendo llega al 100%, completa la noche, avanza de día y entrega bonificaciones.
     * - Si se despierta antes de tiempo (ej. al 45%), la energía se mantiene en ese valor (NO salta al 100%) y NO avanza de día.
     */
    completeSleepCycle() {
        const energy = this.data.energy || 0;
        this.isSleeping = false;

        const isFullNight = energy >= 100;

        if (isFullNight) {
            // Solo avanza el día si llegó al 100% de energía durmiendo y no había dormido en este ciclo
            if (!this.data.hasSleptCurrentDay) {
                this.data.days = (this.data.days || 1) + 1;
                this.data.hasSleptCurrentDay = true;
            }

            // Bono de Pijama Acogedora y Huellitas
            const hasPajama = this.hasPajamaEquipped();
            if (hasPajama) {
                this.addBond(6); // +20% bono
            } else {
                this.addBond(3);
            }

            this.addPaws(2);

            // Al despertar con noche completa, permitir nuevo ciclo tras cooldown
            setTimeout(() => {
                this.data.hasSleptCurrentDay = false;
                this.save();
            }, 15000);

            this.save();
            this.updateBarsDOM();
            this.emit('sleepCompleted', { day: this.data.days, hasPajama, isFullNight: true, energy: 100 });
            return { success: true, isFullNight: true, day: this.data.days, hasPajama, energy: 100 };
        } else {
            // Se despertó antes de tiempo: la energía se mantiene intacta en lo que acumuló (sin saltos ficticios)
            this.save();
            this.updateBarsDOM();
            this.emit('sleepInterrupted', { energy, isFullNight: false });
            return { success: true, isFullNight: false, day: this.data.days, energy };
        }
    }

    // Caricias táctiles continuas
    petContinuous() {
        this.updateStat('happiness', 1);
        this.addBond(0.35);
        if (Math.random() < 0.20) {
            this.addPaws(1);
        }
        this.emit('puppyPetted', { happiness: this.data.happiness, bond: this.data.bondLevel });
    }

    // Carnet de vacunas
    applyVaccine(type) {
        const costs = {
            deworming: 5,
            coreVaccine: 10,
            healthCheck: 15
        };

        const cost = costs[type] || 5;
        if ((this.data.paws || 0) < cost) {
            return { success: false, reason: 'huellitas_insuficientes', needed: cost };
        }

        if (this.data.vaccines && this.data.vaccines[type]) {
            return { success: false, reason: 'ya_aplicada' };
        }

        if (!this.data.vaccines) {
            this.data.vaccines = { deworming: false, coreVaccine: false, healthCheck: false };
        }

        this.data.vaccines[type] = true;
        this.data.paws -= cost;
        this.updateStat('happiness', 15);
        this.addBond(8);

        const fullyDone = this.isFullyVaccinated();
        this.save();
        this.emit('vaccineApplied', { type, fullyDone });
        this.updateBarsDOM();
        this.checkChapterTransition();
        return { success: true, fullyDone };
    }

    isFullyVaccinated() {
        const v = this.data.vaccines || {};
        return Boolean(v.deworming && v.coreVaccine && v.healthCheck);
    }

    isEvolved() {
        return Boolean(this.data.hasFirstBath && (this.data.chapter || 1) >= 2);
    }

    // Ropita, Pijamas y Accesorios
    equipAccessory(slot, id) {
        if (!this.data.accessories) {
            this.data.accessories = { head: null, face: null, neck: null, body: null };
        }

        if (this.data.accessories[slot] === id) {
            this.data.accessories[slot] = null;
        } else {
            this.data.accessories[slot] = id;
        }

        this.save();
        this.emit('accessoriesChange', this.data.accessories);
    }

    clearAccessories() {
        this.data.accessories = { head: null, face: null, neck: null, body: null };
        this.save();
        this.emit('accessoriesChange', this.data.accessories);
    }

    unlockWardrobeItem(id, cost = 10) {
        if (!this.data.unlockedWardrobe) {
            this.data.unlockedWardrobe = ['ribbon_pink', 'neck_bowtie', 'hat_cap', 'sweater_stripes'];
        }

        if (this.data.unlockedWardrobe.includes(id)) {
            return { success: true, alreadyUnlocked: true };
        }

        if ((this.data.paws || 0) < cost) {
            return { success: false, reason: 'insufficient_paws', needed: cost };
        }

        this.data.paws -= cost;
        this.data.unlockedWardrobe.push(id);
        this.save();
        this.updateBarsDOM();
        this.emit('wardrobeUnlocked', { id });
        return { success: true, alreadyUnlocked: false };
    }

    isItemUnlocked(id) {
        const unlocked = this.data.unlockedWardrobe || ['ribbon_pink', 'neck_bowtie', 'hat_cap', 'sweater_stripes'];
        return unlocked.includes(id);
    }

    hasPajamaEquipped() {
        const bodyItem = this.data.accessories?.body;
        return bodyItem === 'pajama_stars' || bodyItem === 'pajama_bear';
    }

    setPrologueSeen(seen = true) {
        this.data.hasSeenPrologue = seen;
        this.save();
    }

    // Minijuegos
    recordMinigameResult(gameId, score) {
        if (!this.data.highScores) {
            this.data.highScores = { catchBall: 0, memoryPaws: 0, parkRunner: 0 };
        }

        if (!this.data.playedGames) {
            this.data.playedGames = [];
        }

        // Registrar juego distinto jugado para progresión de Cap. 2
        if (!this.data.playedGames.includes(gameId)) {
            this.data.playedGames.push(gameId);
        }

        const prevRecord = this.data.highScores[gameId] || 0;
        const isNewRecord = score > prevRecord && score > 0;

        if (isNewRecord) {
            this.data.highScores[gameId] = score;
        }

        // Recompensas proporcionales
        const pawsGain = Math.max(3, Math.min(25, Math.floor(score / 15)));
        const bondGain = Math.max(2, Math.min(8, Math.floor(score / 25)));
        const energyCost = Math.max(8, Math.min(18, Math.floor(score / 20)));
        const hungerCost = Math.max(5, Math.min(15, Math.floor(score / 25)));
        // Jugar y correr en el parque ensucia progresivamente a la perrita
        const dirtCost = Math.max(10, Math.min(22, 10 + Math.floor(score / 25)));

        this.addPaws(pawsGain);
        this.addBond(bondGain);
        this.updateStat('energy', -energyCost);
        this.updateStat('hunger', -hungerCost);
        this.updateStat('cleanliness', -dirtCost);
        this.updateStat('happiness', 12);

        this.save();
        const result = {
            gameId,
            score,
            isNewRecord,
            pawsGain,
            bondGain,
            energyCost
        };

        this.emit('minigameCompleted', result);
        this.checkChapterTransition();
        return result;
    }

    resetGame() {
        storage.clear();
        this.data = storage.load();
        this.save();
        window.location.reload();
    }

    save() {
        storage.save(this.data);
        window.gameState = this.data;
    }

    // =========================================================================
    // 5. ACTUALIZACIÓN VISUAL DEL HUD (4 BARRAS GRUESAS CON ÍCONOS Y PORCENTAJE)
    // =========================================================================
    updateBarsDOM() {
        const valH = Math.round(this.data.hunger ?? 65);
        const valC = Math.round(this.data.cleanliness ?? 65);
        const valE = Math.round(this.data.energy ?? 70);
        const valA = Math.round(this.data.happiness ?? 60);

        // 1. Barra de Hambre
        const barHunger = document.getElementById('bar-hunger');
        const numHunger = document.getElementById('val-hunger');
        if (barHunger) {
            barHunger.style.width = `${valH}%`;
            barHunger.classList.toggle('stat-warning', valH <= 25);
        }
        if (numHunger) numHunger.textContent = `${valH}%`;

        // 2. Barra de Higiene
        const barClean = document.getElementById('bar-cleanliness');
        const numClean = document.getElementById('val-cleanliness');
        if (barClean) {
            barClean.style.width = `${valC}%`;
            barClean.classList.toggle('stat-warning', valC <= 25);
        }
        if (numClean) numClean.textContent = `${valC}%`;

        // 3. Barra de Energía
        const barEnergy = document.getElementById('bar-energy');
        const numEnergy = document.getElementById('val-energy');
        if (barEnergy) {
            barEnergy.style.width = `${valE}%`;
            barEnergy.classList.toggle('stat-warning', valE <= 25);
        }
        if (numEnergy) numEnergy.textContent = `${valE}%`;

        // 4. Barra de Amor / Felicidad
        const barHappy = document.getElementById('bar-happiness');
        const numHappy = document.getElementById('val-happiness');
        if (barHappy) {
            barHappy.style.width = `${valA}%`;
            barHappy.classList.toggle('stat-warning', valA <= 25);
        }
        if (numHappy) numHappy.textContent = `${valA}%`;

        // Barra de Vínculo y Capítulo Activo (Redondeo entero limpio, sin decimales flotantes)
        const bond = Math.round(this.data.bondLevel || 0);
        const bondBar = document.getElementById('bar-bond');
        const bondNum = document.getElementById('val-bond');
        const chapterTag = document.getElementById('chapter-tag');

        if (bondBar) bondBar.style.width = `${Math.min(100, Math.max(0, bond))}%`;
        if (bondNum) bondNum.textContent = `${bond}%`;
        if (chapterTag) {
            const chap = this.getChapter();
            chapterTag.textContent = chap.title;
            chapterTag.setAttribute('title', `${chap.title}: ${chap.desc}`);
        }

        const dayNum = document.getElementById('day-num');
        if (dayNum) dayNum.textContent = this.data.days || 1;

        const pawsEl = document.getElementById('paws-count');
        if (pawsEl) pawsEl.textContent = this.data.paws || 0;

        const vBadge = document.getElementById('vaccine-badge');
        if (vBadge) {
            const v = this.data.vaccines || {};
            const count = (v.deworming ? 1 : 0) + (v.coreVaccine ? 1 : 0) + (v.healthCheck ? 1 : 0);
            vBadge.textContent = `${count}/3`;
            if (count === 3) {
                vBadge.classList.add('badge-complete');
            } else {
                vBadge.classList.remove('badge-complete');
            }
        }
    }

    showMessage(text, duration = 3000) {
        const bubble = document.getElementById('puppy-message');
        if (!bubble) return;

        // Si hay un modal abierto o estamos en minijuego, no mostrar mensaje molesto
        if (modalQueue.isAnyModalOpen()) {
            bubble.classList.add('hidden');
            return;
        }

        bubble.textContent = text;
        bubble.classList.remove('hidden');

        if (this.messageTimeout) clearTimeout(this.messageTimeout);
        this.messageTimeout = setTimeout(() => {
            bubble.classList.add('hidden');
        }, duration);
    }

    // =========================================================================
    // 6. TIME MANAGER (DEGRADACIÓN NATURAL BALANCEADA)
    // =========================================================================
    startTimeManager() {
        if (this.naturalDecayInterval) clearInterval(this.naturalDecayInterval);

        this.naturalDecayInterval = setInterval(() => {
            if (!this.isSleeping && !this.isDefeatActive) {
                // Si la perrita ya tiene vacunas, su metabolismo es más resistente
                const factor = this.isFullyVaccinated() ? 0.7 : 1.0;

                // Hambre baja suavemente cada ciclo
                this.updateStat('hunger', -0.8 * factor);
                // Higiene baja lentamente
                this.updateStat('cleanliness', -0.5 * factor);
                // Energía baja con el tiempo activo
                this.updateStat('energy', -0.6 * factor);

                // Si tiene mucha hambre o está sucia, su felicidad decae un poco
                if ((this.data.hunger || 0) < 30 || (this.data.cleanliness || 0) < 30) {
                    this.updateStat('happiness', -0.4 * factor);
                }
            }
        }, 12000); // Cada 12 segundos
    }
}

export const gameState = new GameStateManager();
window.updateStat = (stat, amount, setExact) => gameState.updateStat(stat, amount, setExact);
window.showPuppyMessage = (msg, dur) => gameState.showMessage(msg, dur);
