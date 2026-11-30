import { audio } from '../core/AudioManager.js';
import { gameState } from '../core/GameState.js';
import { sceneManager } from '../game/SceneManager.js';
import { modalQueue } from './ModalQueue.js';

/**
 * ResultsModal - Pantalla de Resultados y Core Loop
 * Presenta el resumen lúdico de cualquier minijuego: puntaje, nuevo récord,
 * Huellitas ganadas, aumento de vínculo y consumo de energía.
 */
export class ResultsModal {
    constructor() {
        this.container = null;
        this.currentGameId = null;
    }

    init() {
        this.container = document.getElementById('results-modal');
        this.btnReplay = document.getElementById('results-btn-replay');
        this.btnLibrary = document.getElementById('results-btn-library');

        if (this.btnReplay) {
            this.btnReplay.addEventListener('click', () => {
                audio.playClick();
                this.close();
                this.replayGame();
            });
        }

        if (this.btnLibrary) {
            this.btnLibrary.addEventListener('click', () => {
                audio.playClick();
                this.close();
                this.returnToLibrary();
            });
        }
    }

    open(gameId, score) {
        modalQueue.enqueue(this, [gameId, score]);
    }

    openDirect(gameId, score) {
        this.currentGameId = gameId;
        const result = gameState.recordMinigameResult(gameId, score);

        const titles = {
            catchBall: '🎾 Atrapa la Pelota',
            memoryPaws: '🎶 Huellitas de Memoria',
            parkRunner: '🏃 Paseo en el Parque'
        };

        const titleEl = document.getElementById('results-game-title');
        const scoreEl = document.getElementById('results-score-value');
        const recordBadge = document.getElementById('results-record-badge');
        const pawsEl = document.getElementById('results-paws-value');
        const bondEl = document.getElementById('results-bond-value');

        if (titleEl) titleEl.textContent = titles[gameId] || '¡Minijuego Terminado!';
        if (scoreEl) scoreEl.textContent = `${result.score} pts`;

        if (recordBadge) {
            if (result.isNewRecord) {
                recordBadge.textContent = '🌟 ¡NUEVO RÉCORD PERSONAL! 🌟';
                recordBadge.className = 'record-badge new-record';
                audio.playFanfare();
            } else {
                recordBadge.textContent = `Récord Actual: ${gameState.data.highScores[gameId] || 0} pts`;
                recordBadge.className = 'record-badge current-record';
            }
        }

        if (pawsEl) pawsEl.textContent = `+${result.pawsGain} 🐾`;
        if (bondEl) bondEl.textContent = `+${result.bondGain} ❤️`;

        if (this.container) {
            this.container.classList.remove('hidden');
        }

        audio.playChime();
    }

    close() {
        if (this.container) {
            this.container.classList.add('hidden');
        }
        modalQueue.notifyClosed(this);
    }

    replayGame() {
        const scenes = {
            catchBall: 'CatchGameScene',
            memoryPaws: 'MemoryGameScene',
            parkRunner: 'ParkRunnerScene'
        };

        const targetScene = scenes[this.currentGameId];
        if (targetScene) {
            sceneManager.switchTo(targetScene);
        }
    }

    returnToLibrary() {
        if (window.exitMinigameToLibrary) {
            window.exitMinigameToLibrary();
        } else {
            sceneManager.switchTo('PlayScene');
        }
    }
}

export const resultsModal = new ResultsModal();
window.showMinigameResults = (gameId, score) => resultsModal.open(gameId, score);
