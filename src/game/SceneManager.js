import * as Phaser from 'phaser';
import { BootScene } from './scenes/BootScene.js';
import { RoomScene } from './scenes/RoomScene.js';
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
        this.allScenes = [
            'RoomScene',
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
        return this.game;
    }

    switchTo(sceneName) {
        if (!this.game) return;
        const sm = this.game.scene;

        this.allScenes.forEach(s => {
            if (s !== sceneName && sm.isActive(s)) {
                sm.stop(s);
            }
        });

        this.currentScene = sceneName;
        sm.start(sceneName);
    }
}

export const sceneManager = new SceneManager();
window.initPhaserGame = () => sceneManager.init();
window.switchPhaserScene = (name) => sceneManager.switchTo(name);
