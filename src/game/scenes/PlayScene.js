import * as Phaser from 'phaser';
import { Puppy } from '../Puppy.js';
import { gameState } from '../../core/GameState.js';
import { audio } from '../../core/AudioManager.js';

/**
 * PlayScene - Escenario de la Biblioteca de Juegos
 * Fondo de parque ilustrado acogedor que acompaña al Hub de 3 Minijuegos
 */
export class PlayScene extends Phaser.Scene {
    constructor() {
        super({ key: 'PlayScene' });
    }

    create() {
        const { width, height } = this.scale;

        // Cielo azul soleado con degradado
        const sky = this.add.graphics();
        sky.fillGradientStyle(0x74b9ff, 0x74b9ff, 0x81ecec, 0x81ecec, 1);
        sky.fillRect(0, 0, width, height);

        // Nubes suaves flotantes
        this.clouds = [
            this.add.image(80, 60, 'cloud').setScale(0.85),
            this.add.image(280, 45, 'cloud').setScale(1.15),
            this.add.image(440, 80, 'cloud').setScale(0.75)
        ];

        // Colinas de fondo con degradado suave
        const hills = this.add.graphics();
        hills.fillStyle(0x55efc4, 0.65);
        hills.fillCircle(120, height - 40, 180);
        hills.fillCircle(380, height - 50, 160);

        // Pradera frontal con césped
        const grass = this.add.graphics();
        grass.fillStyle(0x00b894, 1);
        grass.fillRect(0, height - 110, width, 110);
        grass.fillStyle(0x00a884, 1);
        grass.fillRect(0, height - 40, width, 40);

        // Flores de colores
        for (let i = 25; i < width; i += 45) {
            this.add.circle(i, height - 85 + Phaser.Math.Between(-8, 12), 4.5, 0xffffff);
            this.add.circle(i, height - 85 + Phaser.Math.Between(-8, 12), 2, 0xffd125);
        }

        // Perrita centrada y alegre
        this.puppy = new Puppy(this, width / 2, height - 85);
        this.puppy.on('pointerdown', () => this.puppy.pet());

        window.activePhaserScene = this;

        // Limpieza de ciclo de vida al salir de la escena
        this.events.once('shutdown', () => {
            if (this.puppy) {
                this.puppy.destroy();
                this.puppy = null;
            }
            if (window.activePhaserScene === this) {
                window.activePhaserScene = null;
            }
        });

        this.onEnter();
    }

    onEnter() {
        const { width, height } = this.scale;
        window.activePhaserScene = this;
        if (this.puppy && this.puppy.active) {
            this.puppy.setPosition(width / 2, height - 85);
            this.puppy.setVisible(true);
            this.puppy.setAlpha(1);
            this.puppy.angle = 0;
            this.puppy.isBusy = false;
            this.puppy.updatePhysicalStates();
            this.puppy.updateAccessories();
        }
    }

    update() {
        if (this.clouds) {
            this.clouds.forEach(c => {
                c.x += 0.25;
                if (c.x > this.scale.width + 80) c.x = -80;
            });
        }
    }

    updateAccessories() {
        if (this.puppy) this.puppy.updateAccessories();
    }
}
