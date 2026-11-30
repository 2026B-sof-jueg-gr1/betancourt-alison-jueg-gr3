import { audio } from '../core/AudioManager.js';
import { gameState } from '../core/GameState.js';
import { modalQueue } from './ModalQueue.js';

/**
 * ChapterTransitionModal - Modal de Celebración por Avance de Capítulo
 * Se procesa a través de ModalQueue para garantizar orden estricto FIFO
 * y evitar solapamientos con otros modales.
 */
export class ChapterTransitionModal {
    constructor() {
        this.container = null;
        this.currentData = null;
    }

    init() {
        this.container = document.getElementById('chapter-modal');
        this.btnContinue = document.getElementById('chapter-btn-continue');

        if (this.btnContinue) {
            this.btnContinue.addEventListener('click', () => {
                this.close();
            });
        }

        if (this.container) {
            this.container.addEventListener('click', (e) => {
                if (e.target === this.container) {
                    this.close();
                }
            });
        }

        gameState.on('chapterUnlocked', (data) => {
            this.open(data);
        });
    }

    open(data) {
        modalQueue.enqueue(this, [data]);
    }

    openDirect(data) {
        if (!this.container) return;
        this.currentData = data;

        const info = data?.info || gameState.getChapter();
        const num = data?.chapter || info.num || 2;
        const petName = gameState.data.name || 'Tu perrita';

        const badgeEl = document.getElementById('chapter-modal-badge');
        const titleEl = document.getElementById('chapter-modal-title');
        const descEl = document.getElementById('chapter-modal-desc');

        if (badgeEl) badgeEl.textContent = info.title;
        if (titleEl) titleEl.textContent = `¡Nuevo Capítulo Desbloqueado! ✨`;

        if (descEl) {
            if (num === 2) {
                descEl.innerHTML = `
                    ¡<strong>${petName}</strong> ha superado sus miedos iniciales! Con su baño y su carnet de vacunas al día, ahora confía plenamente en ti y está lista para explorar el mundo.<br><br>
                    <div class="chapter-unlocks-box">
                        <div class="unlock-item">🎮 <strong>Minijuegos Desbloqueados:</strong> Huellitas de Memoria y Paseo en el Parque</div>
                        <div class="unlock-item">🌙 <strong>Pijamas Disponibles:</strong> Pijama Estrellas y Pijama Osito en el Vestuario</div>
                    </div>
                `;
            } else if (num === 3) {
                descEl.innerHTML = `
                    ¡Un lazo inquebrantable de lealtad y amor mutuo! Has completado los dos primeros capítulos y llenado su corazón al 100%.<br><br>
                    <div class="chapter-unlocks-box">
                        <div class="unlock-item">🎂 <strong>¡Es su Fiesta de Cumpleaños!</strong> Prepárate para celebrar un año juntos con pastel, gorrito y confeti, cumpliendo con orgullo la promesa a Pochis. 🎈✨</div>
                    </div>
                `;
            } else {
                descEl.textContent = info.desc;
            }
        }

        this.container.classList.remove('hidden');
        audio.playFanfare();
        setTimeout(() => audio.playBark(), 400);
    }

    close() {
        if (!this.container) return;
        this.container.classList.add('hidden');
        audio.playClick();
        modalQueue.notifyClosed(this);
    }
}

export const chapterTransitionModal = new ChapterTransitionModal();
