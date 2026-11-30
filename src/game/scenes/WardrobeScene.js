import * as Phaser from 'phaser';
import { Puppy } from '../Puppy.js';
import { audio } from '../../core/AudioManager.js';

export class WardrobeScene extends Phaser.Scene {
    constructor() {
        super({ key: 'WardrobeScene' });
    }

    create() {
        const { width, height } = this.scale;

        // Fondo del probador pastel
        const bg = this.add.graphics();
        bg.fillGradientStyle(0xf8c8dc, 0xf8c8dc, 0xddd2f5, 0xddd2f5, 1);
        bg.fillRect(0, 0, width, height);

        // Cortinas laterales suaves
        const curtains = this.add.graphics();
        curtains.fillStyle(0xff85a2, 0.35);
        curtains.fillRect(0, 0, 45, height);
        curtains.fillRect(width - 45, 0, 45, height);

        // Luces de camerino en la parte superior
        for (let x = 60; x <= width - 60; x += 45) {
            this.add.circle(x, 24, 9, 0xffffff, 0.95);
            this.add.circle(x, 24, 14, 0xffe7a3, 0.35);
        }

        // Tarima redonda elevada para que la perrita luzca 100% visible sobre el cajón de vestuario
        const stage = this.add.graphics();
        stage.fillStyle(0xffffff, 0.7);
        stage.fillEllipse(width / 2, 210, 250, 60);
        stage.lineStyle(3, 0xffd125, 0.85);
        stage.strokeEllipse(width / 2, 210, 250, 60);

        // Perrita en el centro del espejo probador
        this.puppy = new Puppy(this, width / 2, 160);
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
        const { width } = this.scale;
        window.activePhaserScene = this;
        if (this.puppy && this.puppy.active) {
            this.puppy.setPosition(width / 2, 160);
            this.puppy.setVisible(true);
            this.puppy.setAlpha(1);
            this.puppy.angle = 0;
            this.puppy.isBusy = false;
            this.puppy.updatePhysicalStates();
            this.puppy.updateAccessories();
        }
    }

    onAccessoryEquipped() {
        if (this.puppy) {
            this.puppy.updateAccessories();
            this.puppy.playSparkles();
            audio.playSparkle();

            this.tweens.add({
                targets: this.puppy,
                scaleX: 1.42,
                duration: 150,
                yoyo: true
            });
        }
    }

    updateAccessories() {
        if (this.puppy) this.puppy.updateAccessories();
    }
}
