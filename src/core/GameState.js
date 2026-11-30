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
        this.messageTimeout = null;

        // Exponer en window para compatibilidad directa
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

    updateStat(stat, amount, setExact = false) {
        if (setExact) {
            this.data[stat] = amount;
        } else {
            this.data[stat] = (this.data[stat] || 0) + amount;
        }

        // Clamp entre 0 y 100
        this.data[stat] = Math.max(0, Math.min(100, Math.round(this.data[stat])));

        this.save();
        this.emit('statChange', { stat, value: this.data[stat], all: this.data });
        this.updateBarsDOM();
    }

    equipAccessory(slot, id) {
        if (!this.data.accessories) {
            this.data.accessories = { head: null, face: null, neck: null };
        }
        
        // Alternar: si ya está puesto, se quita
        if (this.data.accessories[slot] === id) {
            this.data.accessories[slot] = null;
        } else {
            this.data.accessories[slot] = id;
        }

        this.save();
        this.emit('accessoriesChange', this.data.accessories);
    }

    clearAccessories() {
        this.data.accessories = { head: null, face: null, neck: null };
        this.save();
        this.emit('accessoriesChange', this.data.accessories);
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

    save() {
        storage.save(this.data);
        window.gameState = this.data;
    }

    updateBarsDOM() {
        const barH = document.getElementById('bar-happiness');
        const barC = document.getElementById('bar-cleanliness');
        const barE = document.getElementById('bar-energy');

        if (barH) barH.style.width = `${this.data.happiness}%`;
        if (barC) barC.style.width = `${this.data.cleanliness}%`;
        if (barE) barE.style.width = `${this.data.energy}%`;

        const dayNum = document.getElementById('day-num');
        if (dayNum) dayNum.textContent = this.data.days;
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
            if (!this.isSleeping) {
                this.updateStat('energy', -1);
                this.updateStat('happiness', -1);
                this.updateStat('cleanliness', -0.5);
            }
        }, 15000);
    }
}

export const gameState = new GameStateManager();
window.updateStat = (stat, amount, setExact) => gameState.updateStat(stat, amount, setExact);
window.showPuppyMessage = (msg, dur) => gameState.showMessage(msg, dur);
