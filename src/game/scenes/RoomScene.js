import * as Phaser from 'phaser';
import { Puppy } from '../Puppy.js';
import { gameState } from '../../core/GameState.js';

export class RoomScene extends Phaser.Scene {
    constructor() {
        super({ key: 'RoomScene' });
        this.dustMotes = [];
    }

    create() {
        const { width, height } = this.scale;

        // 1. Pared de fondo pastel con degradado suave
        const bg = this.add.graphics();
        bg.fillGradientStyle(0xfff3dc, 0xfff3dc, 0xfce8d5, 0xfce8d5, 1);
        bg.fillRect(0, 0, width, height);

        // Patrón sutil de papel tapiz
        bg.lineStyle(1, 0xc69c78, 0.12);
        for (let x = 20; x < width; x += 40) {
            bg.lineBetween(x, 0, x, height - 120);
        }

        // Zócalo de madera cálida
        bg.fillStyle(0xc69c78, 1);
        bg.fillRect(0, height - 128, width, 14);

        // Suelo de madera cálida con listones sombreados
        bg.fillStyle(0xe2be9b, 1);
        bg.fillRect(0, height - 114, width, 114);
        bg.lineStyle(2, 0xb88863, 0.35);
        for (let y = height - 114; y < height; y += 28) {
            bg.lineBetween(0, y, width, y);
        }

        // Alfombra ovalada suave con textura esponjosa
        const rug = this.add.ellipse(width / 2, height - 65, 300, 85, 0xf8c8dc, 0.9);
        rug.setStrokeStyle(3.5, 0xf3a8c4, 0.85);

        // 2. Ventana con haz de luz solar cálida (Cozy 2.5D Sunbeam)
        const win = this.add.graphics();
        win.fillStyle(0xffffff, 0.92);
        win.fillRoundedRect(50, 36, 110, 118, 14);
        win.fillStyle(0xc8e7f5, 1);
        win.fillRoundedRect(56, 42, 98, 106, 10);
        win.lineStyle(3, 0xffffff, 1);
        win.lineBetween(105, 42, 105, 148);
        win.lineBetween(56, 95, 154, 95);

        // Haz de luz diagonal proyectado por la ventana
        const sunbeam = this.add.graphics();
        sunbeam.fillGradientStyle(0xfffae6, 0xffeaa7, 0xfff0b3, 0xffeaa7, 0.22);
        sunbeam.beginPath();
        sunbeam.moveTo(56, 42);
        sunbeam.lineTo(154, 42);
        sunbeam.lineTo(340, height - 40);
        sunbeam.lineTo(120, height - 40);
        sunbeam.closePath();
        sunbeam.fill();

        // 3. Maceta con planta kawaii sombreada
        const plant = this.add.graphics();
        plant.fillStyle(0xd63031, 0.2); // Sombra de maceta
        plant.fillEllipse(370, 152, 38, 12);
        plant.fillStyle(0xe17055, 1);
        plant.fillRoundedRect(352, 120, 36, 32, 5);
        plant.fillStyle(0x00b894, 1);
        plant.fillCircle(360, 112, 13);
        plant.fillCircle(378, 112, 13);
        plant.fillCircle(369, 100, 15);

        // 4. Platito de comida / galletas interactivo
        const bowlX = 90;
        const bowlY = height - 55;
        this.bowl = this.add.graphics();
        this.bowl.fillStyle(0x000000, 0.15); // Sombra del plato
        this.bowl.fillEllipse(bowlX, bowlY + 12, 52, 16);
        this.bowl.fillStyle(0x74b9ff, 1);
        this.bowl.fillRoundedRect(bowlX - 25, bowlY - 10, 50, 22, 10);
        this.bowl.fillStyle(0xffffff, 0.85);
        this.bowl.fillCircle(bowlX - 6, bowlY, 3);
        this.bowl.fillCircle(bowlX + 6, bowlY, 3);

        // Galletita visible en el plato
        this.treatInBowl = this.add.image(bowlX, bowlY - 6, 'cookie_treat').setScale(0.65);
        this.treatInBowl.setInteractive({ useHandCursor: true });
        this.treatInBowl.on('pointerdown', () => this.feedTreat());

        // 5. Partículas ambientales de polvo dorado flotante (dust motes)
        this.dustMotes = [];
        for (let i = 0; i < 16; i++) {
            const mote = this.add.circle(
                Phaser.Math.Between(60, width - 60),
                Phaser.Math.Between(60, height - 120),
                Phaser.Math.FloatBetween(1.2, 2.8),
                0xfff3a3,
                Phaser.Math.FloatBetween(0.3, 0.75)
            );
            mote.baseX = mote.x;
            mote.baseY = mote.y;
            mote.speedY = Phaser.Math.FloatBetween(0.15, 0.45);
            mote.driftX = Phaser.Math.FloatBetween(0.5, 1.5);
            this.dustMotes.push(mote);
        }

        // 6. Instanciar la Perrita 2.5D
        this.puppy = new Puppy(this, width / 2, height - 90);

        // Controles de teclado
        if (this.input.keyboard) {
            this.cursors = this.input.keyboard.createCursorKeys();
        }
        this.cameras.main.startFollow(this.puppy, true, 0.05, 0.05);

        window.activePhaserScene = this;
    }

    feedTreat() {
        if (!this.puppy || this.puppy.isBusy) return;

        // Animar galleta saliendo del plato
        this.tweens.add({
            targets: this.treatInBowl,
            scale: 0.9,
            y: this.treatInBowl.y - 12,
            duration: 150,
            yoyo: true
        });

        gameState.feedTreat();
        this.puppy.eatTreat();
        gameState.showMessage("¡Ñam ñam! ¡Qué galletita tan deliciosa! 🍪✨");
    }

    update(time, delta) {
        // Movimiento flotante de motas de polvo dorado en el rayo solar
        const dt = delta / 1000;
        this.dustMotes.forEach((mote, i) => {
            mote.y -= mote.speedY;
            mote.x = mote.baseX + Math.sin(time * 0.001 * mote.driftX + i) * 12;
            if (mote.y < 30) {
                mote.y = this.scale.height - 130;
                mote.baseX = Phaser.Math.Between(60, this.scale.width - 60);
            }
        });

        // Controles de teclado
        if (this.cursors && this.puppy && !this.puppy.isBusy) {
            if (this.cursors.left.isDown) {
                this.puppy.x = Phaser.Math.Clamp(this.puppy.x - 3.5, 75, this.scale.width - 75);
                this.puppy.scaleX = -1;
            } else if (this.cursors.right.isDown) {
                this.puppy.x = Phaser.Math.Clamp(this.puppy.x + 3.5, 75, this.scale.width - 75);
                this.puppy.scaleX = 1;
            }
            if (Phaser.Input.Keyboard.JustDown(this.cursors.up) || Phaser.Input.Keyboard.JustDown(this.cursors.space)) {
                this.puppy.pet();
            }
        }
    }

    updateAccessories() {
        if (this.puppy) this.puppy.updateAccessories();
    }
}
