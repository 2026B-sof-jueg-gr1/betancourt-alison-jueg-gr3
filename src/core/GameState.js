/**
 * GameState - Administrador reactivo de estado y eventos del juego
 */
import { storage } from './StorageManager.js';

class GameStateManager {
    constructor() {
        this.data = storage.load();
        this.listeners = new Map();
        this.naturalDecayInterval = null;
        this.isSleeping = false;
        this.isDefeatActive = false;
        this.messageTimeout = null;

        // Exponer en window para retrocompatibilidad
        window.gameState = this.data;
    }

    on(event, callback) {
        if (!this.listeners.has(event)) {
            this.listeners.set(event, []);
        }
        this.listeners.get(event).push(callback);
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

    getChapter() {
        const bond = this.data.bondLevel || 0;
        if (bond < 40) {
            return {
                num: 1,
                title: 'Cap. 1: Sanar y Confiar',
                desc: 'Tu perrita aprende que ahora está a salvo y llena de amor.'
            };
        } else if (bond < 80) {
            return {
                num: 2,
                title: 'Cap. 2: Volviendo a Jugar',
                desc: 'Recupera su alegría, curiosidad y ganas de explorar el mundo.'
            };
        } else {
            return {
                num: 3,
                title: 'Cap. 3: Inseparables',
                desc: 'Un lazo eterno de confianza y lealtad incondicional.'
            };
        }
    }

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
    }

    checkCriticalDefeat() {
        if (this.isDefeatActive) return;

        let criticalCount = 0;
        if ((this.data.happiness || 0) <= 0) criticalCount++;
        if ((this.data.cleanliness || 0) <= 0) criticalCount++;
        if ((this.data.energy || 0) <= 0) criticalCount++;

        if (criticalCount >= 2) {
            this.isDefeatActive = true;
            this.emit('criticalDefeatReached');
        }
    }

    recoverFromCritical() {
        this.isDefeatActive = false;
        this.data.happiness = 45;
        this.data.cleanliness = 45;
        this.data.energy = 45;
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
        this.data.bondLevel = Math.max(0, Math.min(100, (this.data.bondLevel || 0) + amount));
        this.save();
        this.emit('bondChange', this.data.bondLevel);
        this.updateBarsDOM();
        this.checkBirthdayVictory();
    }

    checkBirthdayVictory() {
        if (this.data.hasCompletedBirthday) return;

        // Condición: 3 sellos de vacunas completados Y 100% de Vínculo (Cap. 3)
        if (this.isFullyVaccinated() && (this.data.bondLevel || 0) >= 100) {
            this.emit('birthdayVictoryReady');
        }
    }

    markBirthdayCompleted() {
        this.data.hasCompletedBirthday = true;
        this.save();
    }

    // Caricias táctiles
    petContinuous() {
        this.updateStat('happiness', 1);
        this.addBond(0.4);
        if (Math.random() < 0.25) {
            this.addPaws(1);
        }
        this.emit('puppyPetted', { happiness: this.data.happiness, bond: this.data.bondLevel });
    }

    // Alimentar / Dar premio
    feedTreat() {
        this.updateStat('happiness', 15);
        this.updateStat('energy', 10);
        this.addBond(3);
        this.addPaws(2);
        this.save();
        this.emit('puppyFed', { happiness: this.data.happiness, energy: this.data.energy });
    }

    // Baño completado
    recordFirstBath() {
        const wasFirst = !this.data.hasFirstBath;
        this.data.hasFirstBath = true;
        this.updateStat('cleanliness', 100, true);
        this.updateStat('happiness', 20);
        this.addBond(5);
        if (wasFirst) {
            this.addPaws(10);
        }
        this.save();
        this.emit('firstBathCompleted', { wasFirst });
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
        this.addBond(8);
        this.updateStat('happiness', 15);

        const fullyDone = this.isFullyVaccinated();
        this.save();
        this.emit('vaccineApplied', { type, fullyDone });
        this.updateBarsDOM();
        this.checkBirthdayVictory();
        return { success: true, fullyDone };
    }

    isFullyVaccinated() {
        const v = this.data.vaccines || {};
        return Boolean(v.deworming && v.coreVaccine && v.healthCheck);
    }

    isEvolved() {
        const v = this.data.vaccines || {};
        return Boolean(this.data.hasFirstBath && (v.deworming || v.coreVaccine || v.healthCheck));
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

    advanceDay() {
        this.data.days = (this.data.days || 1) + 1;
        this.save();
        this.updateBarsDOM();
        this.emit('dayChange', this.data.days);
    }

    recordMinigameResult(gameId, score) {
        if (!this.data.highScores) {
            this.data.highScores = { catchBall: 0, memoryPaws: 0, parkRunner: 0 };
        }

        const prevRecord = this.data.highScores[gameId] || 0;
        const isNewRecord = score > prevRecord && score > 0;
        if (isNewRecord) {
            this.data.highScores[gameId] = score;
        }

        let pawsEarned = 3;
        if (gameId === 'catchBall') {
            pawsEarned = Math.max(3, Math.floor(score / 8));
        } else if (gameId === 'memoryPaws') {
            pawsEarned = Math.max(3, score * 3);
        } else if (gameId === 'parkRunner') {
            pawsEarned = Math.max(3, Math.floor(score / 10));
        }

        if (isNewRecord) {
            pawsEarned += 5;
        }

        const bondGain = isNewRecord ? 6 : 3;
        const energyCost = 8;

        this.addPaws(pawsEarned);
        this.addBond(bondGain);
        this.updateStat('energy', -energyCost);
        this.updateStat('happiness', 15);
        this.save();
        this.updateBarsDOM();

        const result = {
            gameId,
            score,
            isNewRecord,
            prevRecord,
            highScore: this.data.highScores[gameId],
            pawsEarned,
            bondGain,
            energyCost
        };

        this.emit('minigameCompleted', result);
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

    updateBarsDOM() {
        const barH = document.getElementById('bar-happiness');
        const barC = document.getElementById('bar-cleanliness');
        const barE = document.getElementById('bar-energy');

        const valH = this.data.happiness ?? 80;
        const valC = this.data.cleanliness ?? 70;
        const valE = this.data.energy ?? 85;

        if (barH) {
            barH.style.width = `${valH}%`;
            barH.classList.toggle('stat-warning', valH <= 25);
        }
        if (barC) {
            barC.style.width = `${valC}%`;
            barC.classList.toggle('stat-warning', valC <= 25);
        }
        if (barE) {
            barE.style.width = `${valE}%`;
            barE.classList.toggle('stat-warning', valE <= 25);
        }

        // Barra de Vínculo y Capítulo Activo
        const bond = this.data.bondLevel || 0;
        const bondBar = document.getElementById('bar-bond');
        const chapterTag = document.getElementById('chapter-tag');
        if (bondBar) bondBar.style.width = `${bond}%`;
        if (chapterTag) {
            const chap = this.getChapter();
            chapterTag.textContent = chap.title;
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

    showMessage(text, duration = 3200) {
        const bubble = document.getElementById('puppy-message');
        if (!bubble) return;

        bubble.textContent = text;
        bubble.classList.remove('hidden');

        if (this.messageTimeout) clearTimeout(this.messageTimeout);
        this.messageTimeout = setTimeout(() => {
            bubble.classList.add('hidden');
        }, duration);
    }

    startNaturalDecay() {
        if (this.naturalDecayInterval) clearInterval(this.naturalDecayInterval);
        this.naturalDecayInterval = setInterval(() => {
            if (!this.isSleeping && !this.isDefeatActive) {
                const rate = this.isFullyVaccinated() ? 0.6 : 1.0;
                this.updateStat('energy', -1 * rate);
                this.updateStat('happiness', -1 * rate);
                this.updateStat('cleanliness', -0.5 * rate);
            }
        }, 16000);
    }
}

export const gameState = new GameStateManager();
window.updateStat = (stat, amount, setExact) => gameState.updateStat(stat, amount, setExact);
window.showPuppyMessage = (msg, dur) => gameState.showMessage(msg, dur);
