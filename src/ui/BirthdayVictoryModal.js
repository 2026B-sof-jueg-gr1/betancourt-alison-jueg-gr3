import { audio } from '../core/AudioManager.js';
import { gameState } from '../core/GameState.js';
import { modalQueue } from './ModalQueue.js';

/**
 * BirthdayVictoryModal - Gran Final de Cumpleaños y Promesa Cumplida a Pochis
 * Se activa al completar los 3 sellos del carnet veterinario y alcanzar el 100% de Vínculo.
 * Se procesa a través de ModalQueue para nunca solaparse con ResultsModal ni con otros diálogos.
 */
export class BirthdayVictoryModal {
    constructor() {
        this.container = null;
        this.confettiInterval = null;
    }

    init() {
        this.container = document.getElementById('birthday-modal');
        this.btnFreeplay = document.getElementById('birthday-btn-freeplay');

        if (this.btnFreeplay) {
            this.btnFreeplay.addEventListener('click', () => {
                this.finishAndFreeplay();
            });
        }

        gameState.on('birthdayVictoryReady', () => {
            this.open();
        });
    }

    open() {
        modalQueue.enqueue(this, []);
    }

    openDirect() {
        if (!this.container) return;
        this.container.classList.remove('hidden');
        audio.playFanfare();
        this.startConfetti();
    }

    close() {
        if (!this.container) return;
        this.container.classList.add('hidden');
        this.stopConfetti();
        modalQueue.notifyClosed(this);
    }

    finishAndFreeplay() {
        audio.playClick();
        audio.playSparkle();
        gameState.markBirthdayCompleted();
        this.close();
        gameState.showMessage('🌟 ¡Modo Libre Activado! Disfruta cada día junto a tu compañera inseparable.', 4000);
    }

    startConfetti() {
        const confettiContainer = document.getElementById('birthday-confetti-layer');
        if (!confettiContainer) return;

        confettiContainer.innerHTML = '';
        const colors = ['#ffccd5', '#d8bbff', '#bbf2f6', '#fff1c5', '#c8e6c9', '#ffd1dc'];

        for (let i = 0; i < 40; i++) {
            const piece = document.createElement('div');
            piece.className = 'confetti-piece';
            piece.style.left = `${Math.random() * 100}%`;
            piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            piece.style.animationDelay = `${Math.random() * 2.5}s`;
            piece.style.animationDuration = `${2 + Math.random() * 2}s`;
            confettiContainer.appendChild(piece);
        }
    }

    stopConfetti() {
        const confettiContainer = document.getElementById('birthday-confetti-layer');
        if (confettiContainer) {
            confettiContainer.innerHTML = '';
        }
    }
}
