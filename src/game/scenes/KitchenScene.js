import * as Phaser from 'phaser';
import { Puppy } from '../Puppy.js';
import { gameState } from '../../core/GameState.js';
import { audio } from '../../core/AudioManager.js';

/**
 * KitchenScene - Pestaña y Escenario "Comida" estilo Pou
 * Presenta un entorno cálido de cocina, platito cerámico y bandeja interactiva de alimentos
 */
export class KitchenScene extends Phaser.Scene {
    constructor() {
        super({ key: 'KitchenScene' });
        this.puppy = null;
        this.foodDish = null;
    }

    create() {
        const { width, height } = this.scale;

        // 1. Fondo de cocina acogedora con azulejos pastel y luz cálida
        const bg = this.add.graphics();
        // Pared crema cálido
        bg.fillStyle(0xFFF8EE, 1);
        bg.fillRect(0, 0, width, 270);

        // Suelo de cocina con tablones o losetas menta pastel
        bg.fillStyle(0xE0F2E9, 1);
        bg.fillRect(0, 270, width, height - 270);

        // Zócalo decorativo
        bg.fillStyle(0xC8E6C9, 1);
        bg.fillRect(0, 262, width, 8);

        // Ventanita redonda de cocina con cortinilla suave
        const winX = width * 0.22;
        const winY = 90;
        const winBg = this.add.circle(winX, winY, 45, 0xC8E7F5, 0.9);
        const winBorder = this.add.circle(winX, winY, 45);
        winBorder.setStrokeStyle(4, 0xffffff, 0.95);

        // Motas de luz solar dorada
        for (let i = 0; i < 7; i++) {
            const p = this.add.circle(
                Phaser.Math.Between(20, width - 20),
                Phaser.Math.Between(40, 260),
                Phaser.Math.FloatBetween(1.5, 3),
                0xFFEAA7,
                Phaser.Math.FloatBetween(0.3, 0.65)
            );
            this.tweens.add({
                targets: p,
                y: p.y - Phaser.Math.Between(15, 35),
                alpha: 0.1,
                duration: Phaser.Math.Between(1800, 3200),
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut'
            });
        }

        // 2. Platito de comida elevado sobre la bandeja de alimentos
        const dishX = width / 2;
        const dishY = 325;
        this.foodDish = this.add.image(dishX, dishY, 'food_dish');
        this.foodDish.setDisplaySize(115, 58);

        // 3. Perrita centrada y protagonista (100% visible por encima de la bandeja)
        this.puppy = new Puppy(this, dishX, 235);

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
            this.puppy.setPosition(width / 2, 235);
            this.puppy.setVisible(true);
            this.puppy.setAlpha(1);
            this.puppy.angle = 0;
            this.puppy.isBusy = false;
            this.puppy.updatePhysicalStates();
            this.puppy.updateAccessories();
        }
    }

    /**
     * Alimenta a la perrita con el alimento seleccionado
     * @param {string} foodId 
     */
    feedItem(foodId) {
        if (!this.puppy) return;

        // Validar si la perrita tiene hambre o ya está llena
        const validation = gameState.canEat();
        if (!validation.allowed) {
            this.puppy.refuseFood();
            gameState.showMessage(validation.message);
            return;
        }

        const res = gameState.feedFood(foodId);
        if (!res.success) {
            this.puppy.refuseFood();
            gameState.showMessage(res.message);
            return;
        }

        // Animación de platito temblando de alegría
        this.tweens.add({
            targets: this.foodDish,
            scaleX: 1.06,
            scaleY: 0.94,
            duration: 90,
            yoyo: true
        });

        // Animación de masticado interactivo con migajas
        this.puppy.chewFood(res.food.name, () => {
            gameState.showMessage(`¡${res.food.name}! ¡Estaba riquísimo, gracias! ❤️`);
        });
    }

    updateAccessories() {
        if (this.puppy) this.puppy.updateAccessories();
    }
}
