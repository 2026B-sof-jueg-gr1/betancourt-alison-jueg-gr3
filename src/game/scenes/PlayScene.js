import * as Phaser from 'phaser';
import { Puppy } from '../Puppy.js';
import { gameState } from '../../core/GameState.js';
import { audio } from '../../core/AudioManager.js';

export class PlayScene extends Phaser.Scene {
    constructor() {
        super({ key: 'PlayScene' });
        this.isFetching = false;
    }

    create() {
        const { width, height } = this.scale;
        this.isFetching = false;

        // Cielo azul soleado
        const sky = this.add.graphics();
        sky.fillGradientStyle(0x74b9ff, 0x74b9ff, 0x81ecec, 0x81ecec, 1);
        sky.fillRect(0, 0, width, height);

        // Nubes suaves
        this.clouds = [
            this.add.image(80, 70, 'cloud').setScale(0.8),
            this.add.image(300, 50, 'cloud').setScale(1.1),
            this.add.image(440, 90, 'cloud').setScale(0.7)
        ];

        // Colinas de fondo
        const hills = this.add.graphics();
        hills.fillStyle(0x55efc4, 0.65);
        hills.fillCircle(120, height - 40, 180);
        hills.fillCircle(380, height - 50, 160);

        // Pradera frontal
        const grass = this.add.graphics();
        grass.fillStyle(0x00b894, 1);
        grass.fillRect(0, height - 110, width, 110);
        grass.fillStyle(0x00a884, 1);
        grass.fillRect(0, height - 40, width, 40);

        // Flores
        for (let i = 30; i < width; i += 50) {
            this.add.circle(i, height - 85 + Phaser.Math.Between(-10, 15), 5, 0xffffff);
            this.add.circle(i, height - 85 + Phaser.Math.Between(-10, 15), 2.5, 0xffd125);
        }

        // Perrita
        this.puppy = new Puppy(this, 120, height - 90);
        this.puppy.on('pointerdown', () => this.puppy.pet());

        // Pelota de tenis con Arcade Physics
        this.ball = this.physics.add.image(width - 90, height - 85, 'ball');
        this.ball.setDisplaySize(38, 38);
        this.ball.setCollideWorldBounds(true);
        this.ball.setBounce(0.7);
        this.ball.setDragX(120);

        // Piso invisible de colisión
        this.ground = this.add.rectangle(width / 2, height - 60, width, 10);
        this.physics.add.existing(this.ground, true);
        this.physics.add.collider(this.ball, this.ground, () => {
            if (this.ball.body.speed > 50) {
                audio.playBallBounce();
            }
        });

        // Arrastrar pelota manualmente
        this.ball.setInteractive({ draggable: true, useHandCursor: true });
        this.input.setDraggable(this.ball);

        let dragStartX = 0, dragStartY = 0;
        this.ball.on('dragstart', (pointer) => {
            if (this.isFetching) return;
            this.ball.body.setAllowGravity(false);
            this.ball.body.setVelocity(0, 0);
            dragStartX = pointer.x;
            dragStartY = pointer.y;
        });

        this.ball.on('drag', (pointer, dragX, dragY) => {
            if (this.isFetching) return;
            this.ball.x = dragX;
            this.ball.y = dragY;
        });

        this.ball.on('dragend', (pointer) => {
            if (this.isFetching) return;
            this.ball.body.setAllowGravity(true);
            const vx = (pointer.x - dragStartX) * 8;
            const vy = (pointer.y - dragStartY) * 8;
            this.launchBall(vx, vy);
        });

        // Controles de teclado y seguimiento de cámara (Paso 4 y 5 de la guía)
        if (this.input.keyboard) {
            this.cursors = this.input.keyboard.createCursorKeys();
        }
        this.cameras.main.startFollow(this.puppy, true, 0.05, 0.05);

        window.activePhaserScene = this;
    }

    update() {
        if (this.clouds) {
            this.clouds.forEach(c => {
                c.x += 0.25;
                if (c.x > this.scale.width + 80) c.x = -80;
            });
        }

        // Control manual con flechas del teclado
        if (this.cursors && !this.isFetching && this.puppy && !this.puppy.isBusy) {
            if (this.cursors.left.isDown) {
                this.puppy.x = Phaser.Math.Clamp(this.puppy.x - 4, 75, this.scale.width - 75);
                this.puppy.scaleX = -1;
            } else if (this.cursors.right.isDown) {
                this.puppy.x = Phaser.Math.Clamp(this.puppy.x + 4, 75, this.scale.width - 75);
                this.puppy.scaleX = 1;
            }
            if (Phaser.Input.Keyboard.JustDown(this.cursors.up) || Phaser.Input.Keyboard.JustDown(this.cursors.space)) {
                this.puppy.pet();
            }
        }
    }

    launchBallFromButton() {
        if (this.isFetching) return;
        this.ball.setPosition(130, this.scale.height - 100);
        this.launchBall(Phaser.Math.Between(260, 360), Phaser.Math.Between(-350, -480));
    }

    launchBall(vx, vy) {
        if (this.isFetching) return;
        this.isFetching = true;

        audio.playBallBounce();
        this.ball.body.setAllowGravity(true);
        this.ball.body.setGravityY(800);
        this.ball.body.setVelocity(vx || 280, vy || -380);

        this.time.delayedCall(450, () => {
            this.puppyChaseBall();
        });
    }

    puppyChaseBall() {
        const targetX = Phaser.Math.Clamp(this.ball.x, 70, this.scale.width - 70);
        this.puppy.scaleX = targetX > this.puppy.x ? 1 : -1;

        this.tweens.add({
            targets: this.puppy,
            x: targetX,
            duration: 850,
            ease: 'Quad.easeInOut',
            onComplete: () => {
                this.ball.body.setVelocity(0, 0);
                this.ball.body.setAllowGravity(false);
                this.ball.setPosition(this.puppy.x + (this.puppy.scaleX * 18), this.puppy.y - 10);

                this.puppy.pet();
                audio.playBark();

                this.time.delayedCall(600, () => {
                    this.puppyReturnBall();
                });
            }
        });
    }

    puppyReturnBall() {
        const homeX = 120;
        this.puppy.scaleX = -1;

        this.tweens.add({
            targets: this.puppy,
            x: homeX,
            duration: 900,
            ease: 'Quad.easeInOut',
            onUpdate: () => {
                this.ball.x = this.puppy.x - 18;
                this.ball.y = this.puppy.y - 10;
            },
            onComplete: () => {
                this.puppy.scaleX = 1;
                this.ball.body.setAllowGravity(true);
                this.ball.y = this.scale.height - 85;
                this.ball.body.setVelocity(0, 0);

                this.isFetching = false;
                this.puppy.playSparkles();
                audio.playSparkle();

                gameState.updateStat('happiness', 15);
                gameState.updateStat('energy', -10);
                gameState.updateStat('cleanliness', -5);
                gameState.showMessage('¡Qué divertido! ¡Buen tiro!');

                const btnThrow = document.getElementById('btn-throw-ball');
                if (btnThrow) btnThrow.disabled = false;
            }
        });
    }

    updateAccessories() {
        if (this.puppy) this.puppy.updateAccessories();
    }
}
