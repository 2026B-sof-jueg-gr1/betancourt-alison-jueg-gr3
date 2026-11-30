import { audio } from '../core/AudioManager.js';
import { gameState } from '../core/GameState.js';
import { modalQueue } from './ModalQueue.js';

/**
 * CriticalDefeatModal - Derrota empática sin castigo destructivo
 * Se activa si 2 o más necesidades llegan al 0% simultáneamente.
 * Se encola con prioridad a través de ModalQueue.
 */
export class CriticalDefeatModal {
    constructor() {
        this.container = null;
    }

    init() {
        this.container = document.getElementById('defeat-modal');
        this.btnRecover = document.getElementById('defeat-btn-recover');

        if (this.btnRecover) {
            this.btnRecover.addEventListener('click', () => {
                this.recover();
            });
        }

        gameState.on('criticalDefeatReached', () => {
            this.open();
        });
    }

    open() {
        modalQueue.enqueue(this, [], true);
    }

    openDirect() {
        if (!this.container) return;
        this.container.classList.remove('hidden');
        audio.playWhine();
    }

    close() {
        if (!this.container) return;
        this.container.classList.add('hidden');
        modalQueue.notifyClosed(this);
    }

    recover() {
        audio.playClick();
        audio.playHeart();
        this.close();
        gameState.recoverFromCritical();
        gameState.showMessage('¡Gracias por tenerme paciencia! Me siento con más fuerzas para jugar ❤️', 3500);
    }
}
