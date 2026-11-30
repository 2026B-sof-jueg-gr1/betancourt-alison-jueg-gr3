import * as Phaser from 'phaser';
import { Puppy } from '../Puppy.js';
import { gameState } from '../../core/GameState.js';

export class RoomScene extends Phaser.Scene {
    constructor() {
        super({ key: 'RoomScene' });
    }

    create() {
        const { width, height } = this.scale;

        // Pared de fondo pastel
        const bg = this.add.graphics();
        bg.fillGradientStyle(0xfff3dc, 0xfff3dc, 0xfce8d5, 0xfce8d5, 1);
        bg.fillRect(0, 0, width, height);

        // Patrón sutil
        bg.lineStyle(1, 0xc69c78, 0.15);
        for (let x = 20; x < width; x += 40) {
            bg.lineBetween(x, 0, x, height - 120);
        }

        // Zócalo de madera
        bg.fillStyle(0xc69c78, 1);
        bg.fillRect(0, height - 128, width, 14);

        // Suelo de madera cálida
        bg.fillStyle(0xe2be9b, 1);
        bg.fillRect(0, height - 114, width, 114);
        bg.lineStyle(2, 0xb88863, 0.4);
        for (let y = height - 114; y < height; y += 28) {
            bg.lineBetween(0, y, width, y);
        }

        // Alfombra ovalada suave
        const rug = this.add.ellipse(width / 2, height - 65, 280, 80, 0xf8c8dc, 0.85);
        rug.setStrokeStyle(3, 0xf3a8c4, 0.8);

        // Ventana con luz solar
        const win = this.add.graphics();
        win.fillStyle(0xffffff, 0.9);
        win.fillRoundedRect(60, 40, 100, 110, 12);
        win.fillStyle(0xc8e7f5, 1);
        win.fillRoundedRect(66, 46, 88, 98, 8);
        win.lineStyle(3, 0xffffff, 1);
        win.lineBetween(110, 46, 110, 144);
        win.lineBetween(66, 95, 154, 95);

        // Maceta con planta kawaii
        const plant = this.add.graphics();
        plant.fillStyle(0xe17055, 1);
        plant.fillRoundedRect(350, 120, 36, 32, 4);
        plant.fillStyle(0x00b894, 1);
        plant.fillCircle(360, 110, 12);
        plant.fillCircle(376, 110, 12);
        plant.fillCircle(368, 98, 14);

        // Instanciar Perrito
        this.puppy = new Puppy(this, width / 2, height - 90);
        this.puppy.on('pointerdown', () => this.handlePet());

        // Controles de teclado y seguimiento de cámara suave
        if (this.input.keyboard) {
            this.cursors = this.input.keyboard.createCursorKeys();
        }
        this.cameras.main.startFollow(this.puppy, true, 0.05, 0.05);

        window.activePhaserScene = this;
    }

    handlePet() {
        if (gameState.state.energy < 20) {
            gameState.showMessage("Estoy muy cansadita... zZz");
            return;
        }

        this.puppy.pet();
        gameState.updateStat('happiness', 5);

        const MESSAGES = [
            "¡Guau, guau! Te quiero mucho",
            "¡Me encanta que me acaricies!",
            "¿Jugamos en el parque?",
            "¡Estoy muy feliz contigo!",
            "¡Eres mi humano favorito!",
            "¡Gracias por cuidarme tanto!"
        ];
        const msg = MESSAGES[Math.floor(Math.random() * MESSAGES.length)];
        const name = gameState.state.name;
        gameState.showMessage(name ? `${msg} (soy ${name})` : msg);
    }

    update() {
        if (this.cursors && this.puppy && !this.puppy.isBusy) {
            if (this.cursors.left.isDown) {
                this.puppy.x = Phaser.Math.Clamp(this.puppy.x - 3.5, 75, this.scale.width - 75);
                this.puppy.scaleX = -1;
            } else if (this.cursors.right.isDown) {
                this.puppy.x = Phaser.Math.Clamp(this.puppy.x + 3.5, 75, this.scale.width - 75);
                this.puppy.scaleX = 1;
            }
            if (Phaser.Input.Keyboard.JustDown(this.cursors.up) || Phaser.Input.Keyboard.JustDown(this.cursors.space)) {
                this.handlePet();
            }
        }
    }

    updateAccessories() {
        if (this.puppy) this.puppy.updateAccessories();
    }
}
