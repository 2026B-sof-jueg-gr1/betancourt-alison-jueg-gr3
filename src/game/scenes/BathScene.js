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

        // Fondo azulejos celestes
        const bg = this.add.graphics();
        bg.fillStyle(0xc8e7f5, 1);
        bg.fillRect(0, 0, width, height);

        bg.lineStyle(1, 0xffffff, 0.45);
        for (let x = 0; x < width; x += 40) bg.lineBetween(x, 0, x, height);
        for (let y = 0; y < height; y += 40) bg.lineBetween(0, y, width, y);

        // Suelo
        bg.fillStyle(0xaad8ee, 1);
        bg.fillRect(0, height - 80, width, 80);

        const tubX = width / 2;
        const tubY = height - 120;

        // Borde posterior de la bañera
        const tubBack = this.add.graphics();
        tubBack.fillStyle(0xdff2fb, 1);
        tubBack.fillEllipse(tubX, tubY - 20, 300, 70);

        // Perrita dentro de la bañera
        this.puppy = new Puppy(this, tubX, tubY - 35);
        this.puppy.on('pointerdown', () => this.scrubAt(tubX, tubY - 40));

        // Agua de la bañera
        const water = this.add.graphics();
        water.fillStyle(0x74b9ff, 0.65);
        water.fillEllipse(tubX, tubY - 10, 270, 50);

        // Porcelana frontal
        const tubFront = this.add.graphics();
        tubFront.fillStyle(0xffffff, 1);
        tubFront.fillRoundedRect(tubX - 160, tubY - 15, 320, 80, { tl: 10, tr: 10, bl: 35, br: 35 });
        tubFront.lineStyle(3, 0xb2bec3, 0.6);
        tubFront.strokeRoundedRect(tubX - 160, tubY - 15, 320, 80, { tl: 10, tr: 10, bl: 35, br: 35 });

        // Patas
        tubFront.fillStyle(0xdfe6e9, 1);
        tubFront.fillCircle(tubX - 120, tubY + 68, 10);
        tubFront.fillCircle(tubX + 120, tubY + 68, 10);

        // Espuma de borde
        for (let i = -110; i <= 110; i += 22) {
            const b = this.add.image(tubX + i, tubY - 15 + Phaser.Math.Between(-6, 6), 'bubble');
            b.setScale(Phaser.Math.FloatBetween(0.3, 0.55)).setAlpha(0.85);
        }

        // Esponja interactiva
        this.sponge = this.add.image(tubX + 120, tubY - 70, 'sponge');
        this.sponge.setInteractive({ draggable: true, useHandCursor: true });
        this.input.setDraggable(this.sponge);

        this.sponge.on('drag', (pointer, dragX, dragY) => {
            this.sponge.x = dragX;
            this.sponge.y = dragY;

            const dist = Phaser.Math.Distance.Between(dragX, dragY, this.puppy.x, this.puppy.y);
            if (dist < 80) {
                this.scrubAt(dragX, dragY);
            }
        });

        // Burbujas periódicas
        this.bubbleTimer = this.time.addEvent({
            delay: 1400,
            callback: () => this.spawnFloatingBubble(),
            loop: true
        });

        window.activePhaserScene = this;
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

    scrubAt(x, y) {
        audio.playBubblePop();
        for (let i = 0; i < 3; i++) {
            const foam = this.add.image(x + Phaser.Math.Between(-15, 15), y + Phaser.Math.Between(-15, 15), 'bubble');
            foam.setScale(Phaser.Math.FloatBetween(0.25, 0.45));
            this.tweens.add({
                targets: foam,
                y: foam.y - Phaser.Math.Between(20, 50),
                alpha: 0,
                duration: 600,
                onComplete: () => foam.destroy()
            });
        }

        this.puppy.angle = (this.puppy.angle === 0 || this.puppy.angle < 0) ? 5 : -5;

        // Disparar lógica de botón esponja si está activo
        const btnSponge = document.getElementById('btn-sponge');
        if (btnSponge && !btnSponge.classList.contains('hidden')) {
            btnSponge.click();
        }
    }

    washActionFromButton() {
        this.scrubAt(this.puppy.x, this.puppy.y - 20);
        this.tweens.add({
            targets: this.sponge,
            x: this.puppy.x + 30,
            y: this.puppy.y - 15,
            duration: 150,
            yoyo: true,
            repeat: 1
        });
    }

    dryCelebration() {
        audio.playSparkle();
        this.puppy.angle = 0;
        this.puppy.playSparkles();
        for (let i = 0; i < 15; i++) {
            const s = this.add.image(
                this.puppy.x + Phaser.Math.Between(-80, 80),
                this.puppy.y + Phaser.Math.Between(-60, 40),
                'star'
            );
            s.setScale(Phaser.Math.FloatBetween(0.4, 0.9));
            this.tweens.add({
                targets: s,
                scale: 0,
                alpha: 0,
                duration: 1000,
                ease: 'Quad.easeOut',
                onComplete: () => s.destroy()
            });
        }
    }

    updateAccessories() {
        if (this.puppy) this.puppy.updateAccessories();
    }
}
