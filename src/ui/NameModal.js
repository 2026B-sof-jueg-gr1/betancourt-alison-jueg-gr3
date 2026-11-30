import { audio } from '../core/AudioManager.js';
import { gameState } from '../core/GameState.js';
import { modalQueue } from './ModalQueue.js';

/**
 * NameModal - Modal interactivo de adopción y nombramiento
 * Heurísticas de Nielsen aplicadas:
 * - Prevención de errores con validación y límites de caracteres en tiempo real.
 * - Reconocimiento antes que recuerdo con sugerencias interactivas (chips de nombres).
 * - Feedback inmediato visual y sonoro al elegir nombre o cometer un error.
 * - Celebración visual al confirmar la adopción.
 */
export class NameModal {
    constructor() {
        this.container = null;
        this.input = null;
        this.errorEl = null;
        this.onConfirmCallback = null;
        this.suggestedNames = [
            'Pecas', 'Canela', 'Miel', 'Lulú', 'Chiqui', 'Estrella', 'Pelusa', 'Galleta'
        ];
    }

    init(onConfirm) {
        this.onConfirmCallback = onConfirm;
        this.container = document.getElementById('name-modal');
        this.input = document.getElementById('pet-name-input');
        this.btnSave = document.getElementById('btn-save-name');
        this.errorEl = document.getElementById('name-error-msg');
        this.chipsContainer = document.getElementById('name-suggestions');

        if (this.chipsContainer) {
            this.renderSuggestions();
        }

        if (this.btnSave) {
            this.btnSave.addEventListener('click', () => this.handleConfirm());
        }

        if (this.input) {
            this.input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    this.handleConfirm();
                } else {
                    this.clearError();
                }
            });

            this.input.addEventListener('input', () => {
                this.clearError();
            });
        }
    }

    renderSuggestions() {
        if (!this.chipsContainer) return;
        this.chipsContainer.innerHTML = '';

        this.suggestedNames.forEach(name => {
            const chip = document.createElement('button');
            chip.type = 'button';
            chip.className = 'name-chip';
            chip.textContent = `🐾 ${name}`;
            chip.addEventListener('click', () => {
                if (this.input) {
                    this.input.value = name;
                    this.clearError();
                    audio.playClick();
                    this.input.focus();
                }
            });
            this.chipsContainer.appendChild(chip);
        });
    }

    clearError() {
        if (this.errorEl) {
            this.errorEl.textContent = '';
            this.errorEl.classList.add('hidden');
        }
        if (this.input) {
            this.input.classList.remove('input-error');
        }
    }

    showError(msg) {
        if (this.errorEl) {
            this.errorEl.textContent = msg;
            this.errorEl.classList.remove('hidden');
        }
        if (this.input) {
            this.input.classList.add('input-error');
            this.input.focus();
        }
        audio.playClick();
    }

    handleConfirm() {
        const rawName = this.input ? this.input.value.trim() : '';

        // Validación: entre 2 y 12 caracteres alfanuméricos / acentuados
        if (rawName.length < 2) {
            this.showError('¡Por favor dale un nombre con al menos 2 letras!');
            return;
        }

        if (rawName.length > 12) {
            this.showError('El nombre debe tener máximo 12 letras.');
            return;
        }

        // Validación de caracteres válidos (letras, espacios suaves)
        const validNameRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]+$/;
        if (!validNameRegex.test(rawName)) {
            this.showError('Por favor usa únicamente letras para su nombre.');
            return;
        }

        // Todo válido -> Guardar en el estado reactivo
        gameState.setName(rawName);

        // Feedback audiovisual de celebración
        audio.playHeart();
        setTimeout(() => audio.playBark(), 250);

        // Animación de bienvenida en el modal antes de cerrar
        this.showCelebration(rawName);
    }

    showCelebration(name) {
        if (!this.container) return;

        const content = this.container.querySelector('.modal-content');
        if (content) {
            content.classList.add('celebrating');
            const celebrationNotice = document.createElement('div');
            celebrationNotice.className = 'celebration-banner';
            celebrationNotice.innerHTML = `
                <div class="banner-hearts">💖 ✨ 🐾 ✨ 💖</div>
                <h3>¡Bienvenida a tu nuevo hogar, ${name}!</h3>
                <p>Tu amor y paciencia empezarán a sanar su corazoncito.</p>
            `;
            content.appendChild(celebrationNotice);
        }

        setTimeout(() => {
            this.close();
            if (typeof this.onConfirmCallback === 'function') {
                this.onConfirmCallback(name);
            }
        }, 1500);
    }

    open() {
        modalQueue.enqueue(this, []);
    }

    openDirect() {
        if (!this.container) return;
        this.container.classList.remove('hidden');
        this.clearError();
        audio.playChime();
        if (this.input) {
            this.input.value = '';
            setTimeout(() => this.input.focus(), 100);
        }
    }

    close() {
        if (!this.container) return;
        this.container.classList.add('hidden');
        const banner = this.container.querySelector('.celebration-banner');
        if (banner) banner.remove();
        const content = this.container.querySelector('.modal-content');
        if (content) content.classList.remove('celebrating');
        modalQueue.notifyClosed(this);
    }
}

export const nameModal = new NameModal();
