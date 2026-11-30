import { audio } from '../core/AudioManager.js';
import { gameState } from '../core/GameState.js';

/**
 * PauseModal - Menú de Pausa accesible por botón o tecla ESC
 * Opciones:
 * - Continuar partida
 * - Ver Carnet de Vacunas
 * - Cómo Jugar (instrucciones)
 * - Alternar Audio / Silencio
 * - Reiniciar Partida (con confirmación de seguridad)
 */
export class PauseModal {
    constructor(vaccinationModal, instructionsModal) {
        this.container = null;
        this.vaccinationModal = vaccinationModal;
        this.instructionsModal = instructionsModal;
        this.isOpen = false;
    }

    init() {
        this.container = document.getElementById('pause-modal');
        this.btnResume = document.getElementById('pause-btn-resume');
        this.btnVaccines = document.getElementById('pause-btn-vaccines');
        this.btnHelp = document.getElementById('pause-btn-help');
        this.btnAudio = document.getElementById('pause-btn-audio');
        this.btnReset = document.getElementById('pause-btn-reset');
        this.btnOpenPause = document.getElementById('btn-pause');

        if (this.btnOpenPause) {
            this.btnOpenPause.addEventListener('click', () => this.toggle());
        }

        if (this.btnResume) {
            this.btnResume.addEventListener('click', () => this.close());
        }

        if (this.btnVaccines) {
            this.btnVaccines.addEventListener('click', () => {
                this.close();
                if (this.vaccinationModal) {
                    this.vaccinationModal.open();
                }
            });
        }

        if (this.btnHelp) {
            this.btnHelp.addEventListener('click', () => {
                this.close();
                if (this.instructionsModal) {
                    this.instructionsModal.open();
                }
            });
        }

        if (this.btnAudio) {
            this.btnAudio.addEventListener('click', () => {
                const isMuted = audio.toggleMute();
                this.updateAudioButtonText(isMuted);
            });
        }

        if (this.btnReset) {
            this.btnReset.addEventListener('click', () => {
                this.confirmReset();
            });
        }

        // Manejo de tecla Escape
        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                // Si hay otro modal abierto, priorizar cerrarlo; si no, abrir/cerrar pausa
                const anyModalOpen = document.querySelector('.modal-overlay:not(.hidden)');
                if (anyModalOpen && anyModalOpen !== this.container) {
                    return; // El otro modal maneja su escape
                }
                this.toggle();
            }
        });
    }

    toggle() {
        if (this.isOpen) {
            this.close();
        } else {
            this.open();
        }
    }

    open() {
        if (!this.container) return;
        this.isOpen = true;
        this.container.classList.remove('hidden');
        audio.playClick();
        this.updateAudioButtonText(audio.isMuted);
    }

    close() {
        if (!this.container) return;
        this.isOpen = false;
        this.container.classList.add('hidden');
        audio.playClick();
    }

    updateAudioButtonText(isMuted) {
        if (!this.btnAudio) return;
        this.btnAudio.innerHTML = isMuted ? '🔇 Activar Audio' : '🔊 Silenciar Audio';
    }

    confirmReset() {
        const confirmed = window.confirm(
            '¿Seguro que deseas reiniciar tu partida?\n\nSe restablecerán el nombre, cuidados, ropa y récords para comenzar una nueva historia.'
        );
        if (confirmed) {
            audio.playClick();
            gameState.resetGame();
        }
    }
}
