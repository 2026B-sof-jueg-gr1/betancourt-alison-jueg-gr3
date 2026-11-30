/**
 * StorageManager - Capa de persistencia segura con localStorage
 */
const STORAGE_KEY = 'miPerritoState_v5';

export const DEFAULT_STATE = {
    name: "",
    happiness: 80,
    cleanliness: 70,
    energy: 85,
    bondLevel: 30, // Nivel de Vínculo afectivo (0 a 100)
    paws: 15,      // Huellitas ganadas
    hasFirstBath: false,
    vaccines: {
        deworming: false,   // Desparasitación
        coreVaccine: false, // Vacuna Principal Séxtuple
        healthCheck: false  // Chequeo General Completo
    },
    treats: 5,     // Premios / galletitas disponibles
    highScores: {
        catchBall: 0,
        memoryPaws: 0,
        parkRunner: 0
    },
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
    days: 1,
    hasSeenPrologue: false,
    hasCompletedBirthday: false,
    lastLogin: Date.now()
};

class StorageManager {
    load() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY) ||
                        localStorage.getItem('miPerritoState_v4') ||
                        localStorage.getItem('miPerritoState_v3') ||
                        localStorage.getItem('miPerritoState');
            if (raw) {
                const state = JSON.parse(raw);
                const now = Date.now();
                const hoursPassed = (now - (state.lastLogin || now)) / (1000 * 60 * 60);

                if (hoursPassed > 24) {
                    state.days = (state.days || 1) + Math.floor(hoursPassed / 24);
                }

                // Desglose suave por inactividad
                if (hoursPassed > 1) {
                    state.happiness = Math.max(15, (state.happiness ?? 80) - Math.floor(hoursPassed * 1.5));
                    state.cleanliness = Math.max(15, (state.cleanliness ?? 70) - Math.floor(hoursPassed * 1.5));
                    state.energy = Math.max(15, (state.energy ?? 85) - Math.floor(hoursPassed * 1.2));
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
            localStorage.setItem('miPerritoState_v4', JSON.stringify(dataToSave));
            localStorage.setItem('miPerritoState', JSON.stringify(dataToSave));
        } catch (e) {
            console.error("StorageManager: Error al guardar estado en localStorage", e);
        }
    }

    clear() {
        try {
            localStorage.removeItem(STORAGE_KEY);
            localStorage.removeItem('miPerritoState_v4');
            localStorage.removeItem('miPerritoState_v3');
            localStorage.removeItem('miPerritoState');
        } catch (e) {}
    }
}

export const storage = new StorageManager();
