import { audio } from '../core/AudioManager.js';
import { gameState } from '../core/GameState.js';
import { modalQueue } from './ModalQueue.js';

/**
 * MorningSummaryModal - Modal de resumen matutino tras despertar
 */
export class MorningSummaryModal {
    constructor() {
        this.container = null;
    }

    init() {
        this.container = document.getElementById('morning-modal');
        this.btnContinue = document.getElementById('morning-btn-continue');

        if (this.btnContinue) {
            this.btnContinue.addEventListener('click', () => this.close());
        }

        if (this.container) {
            this.container.addEventListener('click', (e) => {
                if (e.target === this.container) {
                    this.close();
                }
            });
        }
    }

    open() {
        modalQueue.enqueue(this, []);
    }

    openDirect() {
        if (!this.container) return;
        const name = gameState.state.name || 'Tu perrita';
        const day = gameState.state.days || 1;
        const hasPajama = gameState.hasPajamaEquipped();

        const titleEl = document.getElementById('morning-title');
        const descEl = document.getElementById('morning-desc');
        const dayEl = document.getElementById('morning-day-badge');

        if (titleEl) titleEl.textContent = `¡Buenos días con ${name}! ☀️`;

        if (hasPajama) {
            if (descEl) {
                descEl.innerHTML = `${name} durmió calientita con su pijama favorita y descansó de maravilla.<br><br><span class="pajama-bonus-badge">✨ ¡Bono Pijama Acogedora: +20% Vínculo y descanso pleno! ✨</span>`;
            }
        } else {
            if (descEl) {
                descEl.textContent = `${name} descansó bajo las estrellas y ha recuperado toda su energía al 100%. ¡Está lista y emocionada para compartir un nuevo día contigo!`;
            }
        }

        if (dayEl) dayEl.textContent = `🐾 Día ${day} Juntos`;

        this.container.classList.remove('hidden');
        audio.playChime();
        if (hasPajama) audio.playSparkle();
        setTimeout(() => audio.playBark(), 350);
    }

    close() {
        if (!this.container) return;
        this.container.classList.add('hidden');
        audio.playClick();
        modalQueue.notifyClosed(this);
    }
}

export const morningSummaryModal = new MorningSummaryModal();
