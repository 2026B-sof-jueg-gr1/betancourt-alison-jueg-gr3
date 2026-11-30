import * as Phaser from 'phaser';
import { gameState } from '../core/GameState.js';
import { audio } from '../core/AudioManager.js';

export class Puppy extends Phaser.GameObjects.Container {
    constructor(scene, x, y, isSleeping = false) {
        super(scene, x, y);
        this.scene = scene;
        this.isSleepingState = isSleeping;
        this.originalY = y;
        this.originalX = x;
        this.isBusy = false;

        // 1. Sombra bajo el perrito
        this.shadow = scene.add.ellipse(0, 56, 96, 22, 0x000000, 0.18);
        this.add(this.shadow);

        // 2. Sprite base del cuerpo
        const texture = isSleeping ? 'puppy_sleep' : 'puppy_base';
        this.bodySprite = scene.add.image(0, 0, texture);
        this.bodySprite.setDisplaySize(150, 150);
        this.add(this.bodySprite);

        // 3. Capas de accesorios (Orden: Cuello -> Cara -> Cabeza)
        this.neckAcc = scene.add.image(0, 0, 'neck_bowtie').setDisplaySize(150, 150).setVisible(false);
        this.faceAcc = scene.add.image(0, 0, 'glasses_sun').setDisplaySize(150, 150).setVisible(false);
        this.headAcc = scene.add.image(0, 0, 'hat_cap').setDisplaySize(150, 150).setVisible(false);

        this.add(this.neckAcc);
        this.add(this.faceAcc);
        this.add(this.headAcc);

        // Configurar dimensiones interactivas
        this.setSize(140, 140);
        this.setInteractive({ useHandCursor: true });

        scene.add.existing(this);
        this.updateAccessories();

        if (isSleeping) {
            this.startSleepAnimation();
        } else {
            this.startIdleAnimation();
        }

        // Suscribirse a cambios de accesorios de GameState
        this.onAccessoriesChanged = () => this.updateAccessories();
        gameState.on('accessoriesChange', this.onAccessoriesChanged);
    }

    updateAccessories() {
        const acc = gameState.state.accessories || {};
        
        if (acc.neck && this.scene.textures.exists(acc.neck)) {
            this.neckAcc.setTexture(acc.neck).setVisible(true);
        } else {
            this.neckAcc.setVisible(false);
        }

        if (acc.face && this.scene.textures.exists(acc.face)) {
            this.faceAcc.setTexture(acc.face).setVisible(true);
        } else {
            this.faceAcc.setVisible(false);
        }

        if (acc.head && this.scene.textures.exists(acc.head)) {
            this.headAcc.setTexture(acc.head).setVisible(true);
        } else {
            this.headAcc.setVisible(false);
        }
    }

    startIdleAnimation() {
        if (this.idleTween) this.idleTween.stop();
        this.idleTween = this.scene.tweens.add({
            targets: this,
            scaleY: 1.03,
            scaleX: 0.98,
            duration: 1200,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
    }

    startSleepAnimation() {
        if (this.idleTween) this.idleTween.stop();
        this.idleTween = this.scene.tweens.add({
            targets: this,
            scaleY: 1.05,
            scaleX: 0.96,
            duration: 1800,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
    }

    pet() {
        if (this.isBusy) return;
        this.isBusy = true;

        audio.playBark();
        audio.playHeart();

        if (this.idleTween) this.idleTween.pause();

        // Squash & Jump elástico
        this.scene.tweens.add({
            targets: this,
            scaleX: 1.15,
            scaleY: 0.85,
            duration: 100,
            ease: 'Quad.easeOut',
            onComplete: () => {
                this.scene.tweens.add({
                    targets: this.shadow,
                    scaleX: 0.65,
                    alpha: 0.08,
                    duration: 250,
                    yoyo: true
                });

                this.scene.tweens.add({
                    targets: this,
                    y: this.originalY - 45,
                    scaleX: 0.92,
                    scaleY: 1.15,
                    duration: 250,
                    ease: 'Quad.easeOut',
                    yoyo: true,
                    onComplete: () => {
                        this.scene.tweens.add({
                            targets: this,
                            y: this.originalY,
                            scaleX: 1,
                            scaleY: 1,
                            duration: 150,
                            ease: 'Back.easeOut',
                            onComplete: () => {
                                this.isBusy = false;
                                if (this.idleTween) this.idleTween.resume();
                            }
                        });
                    }
                });
            }
        });

        this.emitHearts();
    }

    emitHearts() {
        for (let i = 0; i < 6; i++) {
            const h = this.scene.add.image(
                this.x + Phaser.Math.Between(-35, 35),
                this.y - 20,
                'heart'
            );
            h.setScale(Phaser.Math.FloatBetween(0.5, 0.9));
            h.setAlpha(1);

            this.scene.tweens.add({
                targets: h,
                y: h.y - Phaser.Math.Between(70, 130),
                x: h.x + Phaser.Math.Between(-30, 30),
                alpha: 0,
                scale: 0.3,
                duration: Phaser.Math.Between(900, 1400),
                ease: 'Cubic.easeOut',
                onComplete: () => h.destroy()
            });
        }
    }

    playSparkles() {
        audio.playSparkle();
        for (let i = 0; i < 8; i++) {
            const s = this.scene.add.image(
                this.x + Phaser.Math.Between(-40, 40),
                this.y + Phaser.Math.Between(-40, 20),
                'star'
            );
            s.setScale(Phaser.Math.FloatBetween(0.4, 0.8));
            s.setAlpha(1);

            this.scene.tweens.add({
                targets: s,
                scale: 0,
                alpha: 0,
                angle: Phaser.Math.Between(-90, 90),
                duration: Phaser.Math.Between(500, 900),
                ease: 'Quad.easeOut',
                onComplete: () => s.destroy()
            });
        }
    }

    setPoseSleeping(isSleeping) {
        this.isSleepingState = isSleeping;
        const texture = isSleeping ? 'puppy_sleep' : 'puppy_base';
        this.bodySprite.setTexture(texture);
        if (isSleeping) {
            this.startSleepAnimation();
        } else {
            this.startIdleAnimation();
        }
    }

    destroy(fromScene) {
        super.destroy(fromScene);
    }
}
