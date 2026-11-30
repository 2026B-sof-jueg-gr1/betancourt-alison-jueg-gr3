/**
 * StorageManager - Capa de persistencia segura con localStorage
 */
const STORAGE_KEY = 'miPerritoState_v3';

export const DEFAULT_STATE = {
    name: "",
    happiness: 80,
    cleanliness: 80,
    energy: 80,
    accessories: {
        head: null,
        face: null,
        neck: null
    },
    days: 1,
    hasSeenPrologue: false,
    lastLogin: Date.now()
};

class StorageManager {
    load() {
        try {
            // Intentar cargar v3 o migrar v1 / v2 previa
            const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('miPerritoState');
            if (raw) {
                const state = JSON.parse(raw);
                const now = Date.now();
                const hoursPassed = (now - (state.lastLogin || now)) / (1000 * 60 * 60);

                // Incremento de días si han pasado más de 24 horas
                if (hoursPassed > 24) {
                    state.days = (state.days || 1) + Math.floor(hoursPassed / 24);
                }

                // Disminución suave y natural de necesidades basada en tiempo ausente
                if (hoursPassed > 1) {
                    state.happiness = Math.max(10, (state.happiness ?? 80) - Math.floor(hoursPassed * 2));
                    state.cleanliness = Math.max(10, (state.cleanliness ?? 80) - Math.floor(hoursPassed * 2));
                    state.energy = Math.max(10, (state.energy ?? 80) - Math.floor(hoursPassed * 1.5));
                }

                state.lastLogin = now;
                return { ...DEFAULT_STATE, ...state };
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
            // Sincronizar clave heredada para máxima compatibilidad
            localStorage.setItem('miPerritoState', JSON.stringify(dataToSave));
        } catch (e) {
            console.error("StorageManager: Error al guardar estado en localStorage", e);
        }
    }

    clear() {
        try {
            localStorage.removeItem(STORAGE_KEY);
            localStorage.removeItem('miPerritoState');
        } catch (e) {}
    }
}

export const storage = new StorageManager();
