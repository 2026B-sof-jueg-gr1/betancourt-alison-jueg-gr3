import * as Phaser from 'phaser';
import { Puppy } from '../Puppy.js';
import { gameState } from '../../core/GameState.js';
import { audio } from '../../core/AudioManager.js';

export class BathScene extends Phaser.Scene {
    constructor() {
        super({ key: 'BathScene' });
        this.bathProgress = 0;
        this.isWashing = false;
    }

    create() {
        const { width, height } = this.scale;
        this.bathProgress = 0;
        this.isWashing = false;

        // 1. Fondo de azulejos celestes con degradado acuático
        const bg = this.add.graphics();
        bg.fillGradientStyle(0xc8e7f5, 0xc8e7f5, 0xb0e0f5, 0xb0e0f5, 1);
        bg.fillRect(0, 0, width, height);

        bg.lineStyle(1.5, 0xffffff, 0.45);
        for (let x = 0; x < width; x += 40) bg.lineBetween(x, 0, x, height);
        for (let y = 0; y < height; y += 40) bg.lineBetween(0, y, width, y);

        // Suelo antideslizante con textura
        bg.fillStyle(0x99d5ee, 1);
        bg.fillRect(0, height - 140, width, 140);
        bg.lineStyle(2, 0x82c4df, 0.5);
        for (let x = 0; x < width; x += 30) {
            bg.lineBetween(x, height - 140, x + 15, height);
        }

        const tubX = width / 2;
        const tubY = height - 185; // Elevada para que la bañera completa y sus patitas se vean 100% sobre los controles

        // Sombra de la bañera
        const tubShadow = this.add.ellipse(tubX, tubY + 70, 310, 30, 0x000000, 0.15);

        // Borde posterior de la bañera
        const tubBack = this.add.graphics();
        tubBack.fillStyle(0xdff2fb, 1);
        tubBack.fillEllipse(tubX, tubY - 20, 300, 70);

        // 2. Perrita dentro de la bañera
        this.puppy = new Puppy(this, tubX, tubY - 35);
        this.puppy.on('pointerdown', () => this.scrubAt(tubX, tubY - 40));

        // Agua de la bañera con transparencia y reflejo
        const water = this.add.graphics();
        water.fillStyle(0x74b9ff, 0.65);
        water.fillEllipse(tubX, tubY - 10, 270, 50);

        // Porcelana frontal con relieve 2.5D
        const tubFront = this.add.graphics();
        tubFront.fillStyle(0xffffff, 1);
        tubFront.fillRoundedRect(tubX - 160, tubY - 15, 320, 80, { tl: 10, tr: 10, bl: 35, br: 35 });
        tubFront.lineStyle(3, 0xb2bec3, 0.6);
        tubFront.strokeRoundedRect(tubX - 160, tubY - 15, 320, 80, { tl: 10, tr: 10, bl: 35, br: 35 });

        // Patitas metálicas de la bañera
        tubFront.fillStyle(0xdfe6e9, 1);
        tubFront.fillCircle(tubX - 120, tubY + 68, 10);
        tubFront.fillCircle(tubX + 120, tubY + 68, 10);

        // Espuma estática en el borde de la tina
        for (let i = -110; i <= 110; i += 20) {
            const b = this.add.image(tubX + i, tubY - 15 + Phaser.Math.Between(-6, 6), 'bubble');
            b.setScale(Phaser.Math.FloatBetween(0.3, 0.55)).setAlpha(0.85);
        }

        // 3. Esponja interactiva que sigue el cursor / dedo
        this.spongeHomeX = tubX + 120;
        this.spongeHomeY = tubY - 70;
        this.sponge = this.add.image(this.spongeHomeX, this.spongeHomeY, 'sponge');
        this.sponge.setInteractive({ draggable: true, useHandCursor: true });
        this.input.setDraggable(this.sponge);

        this.accumulatedScrub = 0;
        this.lastScrubX = this.spongeHomeX;
        this.lastScrubY = this.spongeHomeY;
        this.lastBubbleSound = 0;

        this.sponge.on('drag', (pointer, dragX, dragY) => {
            this.sponge.x = dragX;
            this.sponge.y = dragY;

            const dist = Phaser.Math.Distance.Between(dragX, dragY, this.puppy.x, this.puppy.y);
            if (dist < 95) {
                const moveDist = Phaser.Math.Distance.Between(dragX, dragY, this.lastScrubX, this.lastScrubY);
                this.accumulatedScrub += moveDist;
                this.lastScrubX = dragX;
                this.lastScrubY = dragY;

                // Con cada pequeña frotación continua, progresa la higiene y desvanece la suciedad
                if (this.accumulatedScrub > 18) {
                    this.accumulatedScrub = 0;
                    this.performRealtimeScrub(dragX, dragY);
                }
            } else {
                this.lastScrubX = dragX;
                this.lastScrubY = dragY;
            }
        });

        // Al soltar la esponja, si se deja flotando lejos, regresa a su repisa
        this.sponge.on('dragend', () => {
            const dist = Phaser.Math.Distance.Between(this.sponge.x, this.sponge.y, this.puppy.x, this.puppy.y);
            if (dist > 90) {
                this.returnSpongeToShelf();
            }
        });

        // 4. Temporizador de burbujas flotantes que se pueden reventar
        this.bubbleTimer = this.time.addEvent({
            delay: 1300,
            callback: () => this.spawnFloatingBubble(),
            loop: true
        });

        window.activePhaserScene = this;

        // Limpieza de ciclo de vida al salir de la escena
        this.events.once('shutdown', () => {
            if (this.bubbleTimer) this.bubbleTimer.remove();
            if (this.bathExprTimer) this.bathExprTimer.remove();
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
        const tubX = width / 2;
        const tubY = height - 185;
        if (this.puppy && this.puppy.active) {
            this.puppy.setPosition(tubX, tubY - 35);
            this.puppy.setVisible(true);
            this.puppy.setAlpha(1);
            this.puppy.angle = 0;
            this.puppy.isBusy = false;
            this.puppy.updatePhysicalStates();
            this.puppy.updateAccessories();
        }
        if (this.sponge) {
            this.sponge.setPosition(this.spongeHomeX, this.spongeHomeY);
            this.sponge.setScale(1);
        }
    }

    spawnFloatingBubble() {
        const { width, height } = this.scale;
        const b = this.add.image(Phaser.Math.Between(80, width - 80), height - 140, 'bubble');
        b.setScale(Phaser.Math.FloatBetween(0.4, 0.8));
        b.setInteractive({ useHandCursor: true });

        b.on('pointerdown', () => this.popBubble(b));

        this.tweens.add({
            targets: b,
            y: -50,
            x: b.x + Phaser.Math.Between(-40, 40),
            duration: Phaser.Math.Between(4000, 6000),
            ease: 'Sine.easeOut',
            onComplete: () => b.destroy()
        });
    }

    popBubble(b) {
        audio.playBubblePop();
        for (let i = 0; i < 4; i++) {
            const star = this.add.image(b.x, b.y, 'star').setScale(0.35);
            this.tweens.add({
                targets: star,
                x: b.x + Phaser.Math.Between(-25, 25),
                y: b.y + Phaser.Math.Between(-25, 25),
                alpha: 0,
                duration: 300,
                onComplete: () => star.destroy()
            });
        }
        b.destroy();
    }

    /**
     * Frotación en tiempo real:
     * - Sube Higiene progresivamente (+3% por pasada)
     * - Desvanece manchas de suciedad suavemente
     * - Genera espuma aromática
     */
    performRealtimeScrub(x, y) {
        const now = Date.now();
        if (now - this.lastBubbleSound > 150) {
            audio.playBubblePop();
            this.lastBubbleSound = now;
        }

        // Espuma suave
        for (let i = 0; i < 2; i++) {
            const foam = this.add.image(x + Phaser.Math.Between(-16, 16), y + Phaser.Math.Between(-16, 16), 'bubble');
            foam.setScale(Phaser.Math.FloatBetween(0.25, 0.45));
            this.tweens.add({
                targets: foam,
                y: foam.y - Phaser.Math.Between(15, 40),
                alpha: 0,
                duration: 500,
                onComplete: () => foam.destroy()
            });
        }

        // Reacción elástica y divertida de baño con guiño y espuma
        this.puppy.angle = (this.puppy.angle <= 0) ? 3 : -3;
        this.puppy.setExpression('bath');
        if (this.bathExprTimer) this.bathExprTimer.remove();
        this.bathExprTimer = this.time.delayedCall(800, () => {
            if (this.puppy && this.puppy.active) {
                this.puppy.restoreExpression();
            }
        });

        // Subir Higiene progresivamente
        const currentClean = gameState.data.cleanliness || 0;
        if (currentClean < 100) {
            gameState.updateStat('cleanliness', 3);
        }

        // Actualizar barra de progreso del baño
        const bathBar = document.getElementById('bath-bar');
        if (bathBar) {
            bathBar.style.width = `${Math.min(100, (gameState.data.cleanliness || 0))}%`;
        }

        // Las manchas se desvanecen gradualmente con cada pasada
        this.puppy.updatePhysicalStates();
    }

    returnSpongeToShelf(onComplete) {
        if (!this.sponge) return;
        this.tweens.add({
            targets: this.sponge,
            x: this.spongeHomeX,
            y: this.spongeHomeY,
            scale: 1,
            duration: 400,
            ease: 'Back.easeOut',
            onComplete: () => {
                if (typeof onComplete === 'function') onComplete();
            }
        });
    }

    washActionFromButton() {
        this.performRealtimeScrub(this.puppy.x, this.puppy.y - 20);
        this.tweens.add({
            targets: this.sponge,
            x: this.puppy.x + 25,
            y: this.puppy.y - 15,
            duration: 150,
            yoyo: true,
            repeat: 1,
            onComplete: () => {
                this.returnSpongeToShelf();
            }
        });
    }

    // Al secar: La esponja regresa a su repisa y la perrita se sacude feliz
    dryCelebration() {
        if (!this.puppy) return;

        // Regresar la esponja limpiamente a su lugar en la repisa (NUNCA queda flotando)
        this.returnSpongeToShelf(() => {
            this.puppy.shakeDry(() => {
                gameState.recordFirstBath();
                gameState.showMessage("¡Seca, esponjosa y con aroma a flores! ✨🐾");
            });
        });
    }

    updateAccessories() {
        if (this.puppy) this.puppy.updateAccessories();
    }
}
