import * as Phaser from 'phaser';
import { BootScene } from './scenes/BootScene.js';
import { RoomScene } from './scenes/RoomScene.js';
import { KitchenScene } from './scenes/KitchenScene.js';
import { BathScene } from './scenes/BathScene.js';
import { WardrobeScene } from './scenes/WardrobeScene.js';
import { PlayScene } from './scenes/PlayScene.js';
import { SleepScene } from './scenes/SleepScene.js';
import { CatchGameScene } from './scenes/CatchGameScene.js';
import { MemoryGameScene } from './scenes/MemoryGameScene.js';
import { ParkRunnerScene } from './scenes/ParkRunnerScene.js';

class SceneManager {
    constructor() {
        this.game = null;
        this.currentScene = 'RoomScene';
        this.isSwitching = false;
        this.resizeObserver = null;
        this.allScenes = [
            'RoomScene',
            'KitchenScene',
            'BathScene',
            'WardrobeScene',
            'PlayScene',
            'SleepScene',
            'CatchGameScene',
            'MemoryGameScene',
            'ParkRunnerScene'
        ];
    }

    init() {
        if (this.game) return this.game;

        const parent = document.getElementById('phaser-game-stage');
        if (!parent) {
            console.warn("SceneManager: Contenedor #phaser-game-stage no encontrado.");
            return null;
        }

        // Validación estricta de dimensiones mínimas del contenedor padre
        const rect = parent.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) {
            const container = document.getElementById('game-container');
            if (container && container.classList.contains('hidden')) {
                container.classList.remove('hidden');
            }
        }

        const config = {
            type: Phaser.AUTO,
            parent: 'phaser-game-stage',
            width: 480,
            height: 520,
            scale: {
                mode: Phaser.Scale.FIT,
                autoCenter: Phaser.Scale.CENTER_BOTH
            },
            physics: {
                default: 'arcade',
                arcade: {
                    gravity: { y: 0 },
                    debug: false
                }
            },
            scene: [
                BootScene,
                RoomScene,
                KitchenScene,
                BathScene,
                WardrobeScene,
                PlayScene,
                SleepScene,
                CatchGameScene,
                MemoryGameScene,
                ParkRunnerScene
            ],
            backgroundColor: '#fdf6f0'
        };

        this.game = new Phaser.Game(config);
        window.phaserGame = this.game;

        // ResizeObserver para proteger contra dimensiones 0 en cambios de tamaño o flexbox
        if (typeof window !== 'undefined' && 'ResizeObserver' in window) {
            this.resizeObserver = new ResizeObserver((entries) => {
                for (const entry of entries) {
                    const { width, height } = entry.contentRect;
                    if (width > 0 && height > 0 && this.game && this.game.scale) {
                        this.game.scale.refresh();
                    }
                }
            });
            this.resizeObserver.observe(parent);
            const appEl = document.getElementById('app');
            if (appEl) this.resizeObserver.observe(appEl);
        }

        return this.game;
    }

    switchTo(sceneName) {
        if (!this.game) {
            this.init();
            if (!this.game) return;
        }

        const sm = this.game.scene;

        // Protección contra transiciones redundantes inmediatas
        if (this.isSwitching && this.currentScene === sceneName) {
            return;
        }
        this.isSwitching = true;

        // Validación y refresh de escala antes del render
        if (this.game.scale) {
            this.game.scale.refresh();
        }

        // Detener estrictamente todas las demás escenas para evitar colisiones de render o memoria
        this.allScenes.forEach(s => {
            if (s !== sceneName) {
                if (sm.isActive(s) || sm.isSleeping(s) || sm.isPaused(s)) {
                    sm.stop(s);
                }
            }
        });

        // Si la escena destino ya estaba activa o en cola, detenerla limpiamente para forzar reconstrucción completa
        if (sm.isActive(sceneName)) {
            sm.stop(sceneName);
        }

        this.currentScene = sceneName;
        sm.start(sceneName);

        // Garantizar invocación del hook onEnter() en la escena activa desde el frame 1
        requestAnimationFrame(() => {
            this.isSwitching = false;
            const targetScene = sm.getScene(sceneName);
            if (targetScene && typeof targetScene.onEnter === 'function') {
                targetScene.onEnter();
            }
            if (this.game && this.game.scale) {
                this.game.scale.refresh();
            }
        });
    }

    destroy() {
        if (this.resizeObserver) {
            this.resizeObserver.disconnect();
            this.resizeObserver = null;
        }
        if (this.game) {
            this.game.destroy(true);
            this.game = null;
        }
    }
}

export const sceneManager = new SceneManager();
window.initPhaserGame = () => sceneManager.init();
window.switchPhaserScene = (name) => sceneManager.switchTo(name);
