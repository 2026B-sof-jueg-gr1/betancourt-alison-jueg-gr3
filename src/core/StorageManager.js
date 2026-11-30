/**
 * StorageManager - Capa de persistencia segura con localStorage
 * Esquema v6 con 4 barras Pou (Hambre, Higiene, Energía, Amor) y control de hitos narrativos
 */
const STORAGE_KEY = 'miPerritoState_v6';

export const DEFAULT_STATE = {
    name: "",
    // 4 Barras de Cuidado Realista Estilo Pou (Capítulo 1 inicia rescatada: sucia, tímida y con hambre)
    hunger: 35,        // Hambre (baja al llegar, necesita alimentarse)
    cleanliness: 35,   // Higiene (sucia al llegar, necesita su primer baño)
    energy: 65,        // Energía
    happiness: 45,     // Amor / Felicidad (tímida al inicio)
    bondLevel: 15,     // Vínculo afectivo con el jugador (0 a 100)
    paws: 15,          // Huellitas canjeables

    // Hitos narrativos y progresión por Capítulos
    chapter: 1,         // 1: Sanar y Confiar, 2: Volviendo a Jugar, 3: Inseparables
    chapter1Completed: false,
    chapter2Completed: false,

    // Hitos narrativos del Capítulo 1
    hasFirstBath: false,
    hasFedFirstTime: false,
    vaccines: {
        deworming: false,   // Desparasitación oficial
        coreVaccine: false, // Vacuna Principal Séxtuple
        healthCheck: false  // Chequeo General Completo
    },

    // Hitos narrativos del Capítulo 2 (Minijuegos distintos jugados)
    playedGames: [], // e.g. ['catchBall', 'memoryPaws']
    highScores: {
        catchBall: 0,
        memoryPaws: 0,
        parkRunner: 0
    },

    // Alimentos desbloqueados para la Cocina Pou
    unlockedFoods: [
        'kibble',    // Croquetas balanceadas (Gratis siempre)
        'warm_milk'  // Leche tibia con miel (Básica)
    ],

    // Vestuario desbloqueado
    unlockedWardrobe: [
        'ribbon_pink',
        'neck_bowtie',
        'hat_cap',
        'sweater_stripes' // Gratis al inicio
    ],
    accessories: {
        head: null,
        face: null,
        neck: null,
        body: null // Pijamas y Ropita
    },

    // Ciclo de sueño (el Día solo avanza 1 vez por ciclo real)
    days: 1,
    hasSleptCurrentDay: false,
    lastSleepTime: 0,

    // Banderas de historia y epílogo
    hasSeenPrologue: false,
    hasCompletedBirthday: false,
    lastLogin: Date.now()
};

class StorageManager {
    load() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY) ||
                        localStorage.getItem('miPerritoState_v5') ||
                        localStorage.getItem('miPerritoState_v4') ||
                        localStorage.getItem('miPerritoState');
            if (raw) {
                const state = JSON.parse(raw);
                const now = Date.now();
                const hoursPassed = (now - (state.lastLogin || now)) / (1000 * 60 * 60);

                // Tope de inactividad seguro (máximo 4 horas simuladas para no matar a la perrita de golpe)
                const safeHours = Math.min(hoursPassed, 4);

                if (safeHours > 0.5) {
                    state.hunger = Math.max(18, (state.hunger ?? 65) - Math.floor(safeHours * 4.5));
                    state.cleanliness = Math.max(18, (state.cleanliness ?? 65) - Math.floor(safeHours * 3.5));
                    state.energy = Math.max(20, (state.energy ?? 75) - Math.floor(safeHours * 3.0));
                    state.happiness = Math.max(20, (state.happiness ?? 60) - Math.floor(safeHours * 2.5));
                }

                state.lastLogin = now;
                return {
                    ...DEFAULT_STATE,
                    ...state,
                    vaccines: {
                        ...DEFAULT_STATE.vaccines,
                        ...(state.vaccines || {})
                    },
                    highScores: {
                        ...DEFAULT_STATE.highScores,
                        ...(state.highScores || {})
                    },
                    playedGames: Array.isArray(state.playedGames) ? state.playedGames : [],
                    unlockedFoods: Array.isArray(state.unlockedFoods) && state.unlockedFoods.length > 0
                        ? Array.from(new Set([...DEFAULT_STATE.unlockedFoods, ...state.unlockedFoods]))
                        : DEFAULT_STATE.unlockedFoods,
                    unlockedWardrobe: Array.isArray(state.unlockedWardrobe) && state.unlockedWardrobe.length > 0
                        ? Array.from(new Set([...DEFAULT_STATE.unlockedWardrobe, ...state.unlockedWardrobe]))
                        : DEFAULT_STATE.unlockedWardrobe,
                    accessories: {
                        ...DEFAULT_STATE.accessories,
                        ...(state.accessories || {})
                    }
                };
            }
        } catch (e) {
            console.warn("StorageManager: Error al leer datos locales, iniciando con estado base.", e);
        }
        return JSON.parse(JSON.stringify(DEFAULT_STATE));
    }

    save(state) {
        try {
            const dataToSave = { ...state, lastLogin: Date.now() };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
            localStorage.setItem('miPerritoState_v5', JSON.stringify(dataToSave));
            localStorage.setItem('miPerritoState', JSON.stringify(dataToSave));
        } catch (e) {
            console.error("StorageManager: Error al guardar estado en localStorage", e);
        }
    }

    clear() {
        try {
            localStorage.removeItem(STORAGE_KEY);
            localStorage.removeItem('miPerritoState_v5');
            localStorage.removeItem('miPerritoState_v4');
            localStorage.removeItem('miPerritoState');
        } catch (e) {
            console.error("StorageManager: Error al limpiar localStorage", e);
        }
    }
}

export const storage = new StorageManager();
