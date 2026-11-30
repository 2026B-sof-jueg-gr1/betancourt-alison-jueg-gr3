import * as Phaser from 'phaser';
import { gameState } from '../core/GameState.js';
import { audio } from '../core/AudioManager.js';

/**
 * Puppy - Personaje Cozy Illustrated 2.5D con animaciones procedurales a 60 FPS
 * Integra:
 * - Oclusión ambiental y sombreado suave
 * - Física secundaria elástica en orejitas
 * - Oscilación de colita dependiente del Vínculo
 * - Expresiones faciales dinámicas (tímida, feliz, sucia, dormilona, caricia)
 * - Parpadeo natural aleatorio
 * - Caricias continuas por arrastre
 * - Animación de masticado y sacudida divertida tras el baño
 */
export class Puppy extends Phaser.GameObjects.Container {
    constructor(scene, x, y, isSleeping = false) {
        super(scene, x, y);
        this.scene = scene;
        this.isSleepingState = isSleeping;
        this.originalY = y;
        this.originalX = x;
        this.isBusy = false;

        // Variables de estado procedural
        this.breathTimer = 0;
        this.blinkTimer = Phaser.Math.Between(150, 260);
        this.isBlinking = false;
        this.currentExpression = isSleeping ? 'sleepy' : 'happy';

        // Física secundaria de orejas (resorte con inercia)
        this.earAngleLeft = -8;
        this.earAngleRight = 8;
        this.earVelocityLeft = 0;
        this.earVelocityRight = 0;

        // Caricias continuas
        this.isPetting = false;
        this.petCooldown = 0;

        // Construir capas anatómicas 2.5D
        this.buildAnatomy();

        // Configuración de interacción táctil
        this.setSize(130, 130);
        this.setInteractive({ useHandCursor: true });
        this.setupTouchInteractions();

        scene.add.existing(this);
        this.updateEvolutionAndCleanliness();
        this.updateAccessories();

        // Enlazar al loop a 60 FPS de Phaser
        this.updateBinding = (time, delta) => this.onSceneUpdate(time, delta);
        this.scene.events.on('update', this.updateBinding);

        // Reactividad con GameState
        this.onAccessoriesChanged = () => this.updateAccessories();
        this.onVaccineChanged = () => this.updateEvolutionAndCleanliness();
        gameState.on('accessoriesChange', this.onAccessoriesChanged);
        gameState.on('vaccineApplied', this.onVaccineChanged);
        gameState.on('firstBathCompleted', this.onVaccineChanged);
    }

    buildAnatomy() {
        // 1. Sombra de oclusión ambiental proyectada en el suelo
        this.shadow = this.scene.add.image(0, 52, 'puppy_ao_shadow');
        this.shadow.setDisplaySize(125, 42);
        this.add(this.shadow);

        // 2. Colita articulada (detrás del cuerpo)
        this.tail = this.scene.add.image(-22, 18, 'puppy_tail');
        this.tail.setOrigin(0.85, 0.85);
        this.tail.setDisplaySize(38, 42);
        this.add(this.tail);

        // 3. Cuerpo principal 2.5D
        const bodyTexture = (this.isSleepingState) ? 'puppy_body_clean' :
                           (!gameState.state.hasFirstBath ? 'puppy_body_dirty' : 'puppy_body_clean');
        this.bodySprite = this.scene.add.image(0, 12, bodyTexture);
        this.bodySprite.setDisplaySize(110, 100);
        this.add(this.bodySprite);

        // 3.1 Ropita / Pijamas / Capas (sobre el cuerpo y bajo la cabeza/cuello)
        this.bodyAcc = this.scene.add.image(0, 12, 'pajama_stars');
        this.bodyAcc.setDisplaySize(110, 100);
        this.bodyAcc.setVisible(false);
        this.add(this.bodyAcc);

        // 4. Contenedor de la cabeza (para articulación y respiración coordinada)
        this.headContainer = this.scene.add.container(0, -18);

        // 4.1 Orejas con física secundaria
        this.earLeft = this.scene.add.image(-28, -8, 'puppy_ear_left');
        this.earLeft.setOrigin(0.8, 0.15);
        this.earLeft.setDisplaySize(36, 58);
        this.headContainer.add(this.earLeft);

        this.earRight = this.scene.add.image(28, -8, 'puppy_ear_right');
        this.earRight.setOrigin(0.2, 0.15);
        this.earRight.setDisplaySize(36, 58);
        this.headContainer.add(this.earRight);

        // 4.2 Cabeza ilustrada con volumen esférico y rubor
        this.headSprite = this.scene.add.image(0, 0, 'puppy_head_base');
        this.headSprite.setDisplaySize(108, 90);
        this.headContainer.add(this.headSprite);

        // 4.3 Ojos dinámicos
        const eyeTex = this.isSleepingState ? 'eyes_sleepy' :
                       (!gameState.isEvolved() ? 'eyes_shy' : 'eyes_happy');
        this.eyes = this.scene.add.image(0, -6, eyeTex);
        this.eyes.setDisplaySize(72, 27);
        this.headContainer.add(this.eyes);

        // 4.4 Boquita dinámica
        this.mouth = this.scene.add.image(0, 15, 'mouth_smile');
        this.mouth.setDisplaySize(36, 22);
        this.headContainer.add(this.mouth);

        this.add(this.headContainer);

        // 5. Capas de accesorios (Cuello -> Cara -> Cabeza)
        this.neckAcc = this.scene.add.image(0, 8, 'neck_bowtie').setDisplaySize(120, 120).setVisible(false);
        this.faceAcc = this.scene.add.image(0, -22, 'glasses_sun').setDisplaySize(120, 120).setVisible(false);
        this.headAcc = this.scene.add.image(0, -42, 'hat_cap').setDisplaySize(120, 120).setVisible(false);

        this.add(this.neckAcc);
        this.add(this.faceAcc);
        this.add(this.headAcc);
    }

    setupTouchInteractions() {
        this.on('pointerdown', (pointer) => {
            this.isPetting = true;
            this.handlePetFeedback();
        });

        this.scene.input.on('pointermove', (pointer) => {
            if (this.isPetting && pointer.isDown) {
                // Verificar proximidad al perrito
                const dist = Phaser.Math.Distance.Between(pointer.x, pointer.y, this.x, this.y);
                if (dist < 100) {
                    this.handleContinuousPet();
                }
            }
        });

        this.scene.input.on('pointerup', () => {
            if (this.isPetting) {
                this.isPetting = false;
                this.restoreExpression();
            }
        });
    }

    handlePetFeedback() {
        if (this.isBusy) return;
        audio.playPet();
        this.setExpression('bliss');
        this.emitHearts(1);
        gameState.petContinuous();

        // Pequeño impulso de alegría en las orejitas
        this.earVelocityLeft -= 14;
        this.earVelocityRight += 14;
    }

    handleContinuousPet() {
        const now = this.scene.time.now;
        if (now - this.petCooldown > 180) {
            this.petCooldown = now;
            audio.playPet();
            this.setExpression('bliss');
            this.emitHearts(1);
            gameState.petContinuous();

            // Ondulaciones alegres en la cola y orejas
            this.earVelocityLeft += Phaser.Math.FloatBetween(-6, 6);
            this.earVelocityRight += Phaser.Math.FloatBetween(-6, 6);
        }
    }

    onSceneUpdate(time, delta) {
        if (!this.active) return;
        const dt = Math.min(delta / 1000, 0.1); // Clamp delta time

        // 1. Respiración procedural suave a 60 FPS
        this.breathTimer += dt * 3.2;
        const breathScaleY = 1 + Math.sin(this.breathTimer) * 0.024;
        const breathScaleX = 1 - Math.sin(this.breathTimer) * 0.014;

        if (!this.isBusy) {
            this.bodySprite.setScale(breathScaleX, breathScaleY);
            if (this.bodyAcc) this.bodyAcc.setScale(breathScaleX, breathScaleY);
            this.headContainer.y = -18 + Math.sin(this.breathTimer + 0.4) * 2.2;
            this.shadow.setScale(1 + Math.sin(this.breathTimer) * 0.04, 1);
        }

        // 2. Parpadeo natural aleatorio
        if (!this.isSleepingState && this.currentExpression !== 'bliss') {
            this.blinkTimer--;
            if (this.blinkTimer <= 0) {
                if (!this.isBlinking) {
                    this.isBlinking = true;
                    this.eyes.setTexture('eyes_blink');
                    this.scene.time.delayedCall(110, () => {
                        this.isBlinking = false;
                        this.restoreExpression();
                        this.blinkTimer = Phaser.Math.Between(160, 290);
                    });
                }
            }
        }

        // 3. Oscilación de la colita proporcional al Vínculo y Caricias
        const bond = gameState.state.bondLevel || 30;
        const happiness = gameState.state.happiness || 80;
        const isHappy = happiness > 60;

        let wagSpeed = 6 + (bond * 0.14);
        let wagAmplitude = 12 + (bond * 0.22);

        if (this.isPetting) {
            wagSpeed = 22; // Cola súper rápida con caricias
            wagAmplitude = 34;
        } else if (this.isSleepingState) {
            wagSpeed = 1.5;
            wagAmplitude = 5;
        }

        const baseAngle = -15;
        this.tail.angle = baseAngle + Math.sin(time * 0.001 * wagSpeed) * wagAmplitude;

        // 4. Física secundaria de las orejas (resorte amortiguado)
        const targetAngleLeft = (this.currentExpression === 'shy') ? -18 : (isHappy ? -6 : -14);
        const targetAngleRight = (this.currentExpression === 'shy') ? 18 : (isHappy ? 6 : 14);

        // Fuerza del resorte
        const springK = 85;
        const damping = 8.5;

        const forceL = (targetAngleLeft - this.earAngleLeft) * springK - this.earVelocityLeft * damping;
        this.earVelocityLeft += forceL * dt;
        this.earAngleLeft += this.earVelocityLeft * dt;
        this.earLeft.angle = this.earAngleLeft;

        const forceR = (targetAngleRight - this.earAngleRight) * springK - this.earVelocityRight * damping;
        this.earVelocityRight += forceR * dt;
        this.earAngleRight += this.earVelocityRight * dt;
        this.earRight.angle = this.earAngleRight;
    }

    setExpression(expr) {
        this.currentExpression = expr;
        if (expr === 'bliss') {
            this.eyes.setTexture('eyes_bliss');
            this.mouth.setTexture('mouth_open');
        } else if (expr === 'happy') {
            this.eyes.setTexture('eyes_happy');
            this.mouth.setTexture('mouth_smile');
        } else if (expr === 'shy') {
            this.eyes.setTexture('eyes_shy');
            this.mouth.setTexture('mouth_smile');
        } else if (expr === 'sleepy') {
            this.eyes.setTexture('eyes_sleepy');
            this.mouth.setTexture('mouth_smile');
        }
    }

    restoreExpression() {
        if (this.isSleepingState) {
            this.setExpression('sleepy');
        } else if (!gameState.isEvolved()) {
            this.setExpression('shy');
        } else {
            this.setExpression('happy');
        }
    }

    updateEvolutionAndCleanliness() {
        const isClean = gameState.state.cleanliness > 50 || gameState.state.hasFirstBath;
        const isEvolved = gameState.isEvolved();

        if (this.isSleepingState) {
            this.setExpression('sleepy');
            this.bodySprite.setTexture('puppy_body_clean');
            return;
        }

        if (!isClean) {
            this.bodySprite.setTexture('puppy_body_dirty');
            this.setExpression('shy');
        } else {
            this.bodySprite.setTexture('puppy_body_clean');
            if (isEvolved) {
                this.setExpression('happy');
            } else {
                this.setExpression('shy');
            }
        }
    }

    updateAccessories() {
        const acc = gameState.state.accessories || {};

        if (acc.body && this.scene.textures.exists(acc.body)) {
            this.bodyAcc.setTexture(acc.body).setVisible(true);
        } else {
            this.bodyAcc.setVisible(false);
        }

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

    // Acariciar puntual (clic simple o tecla)
    pet() {
        if (this.isBusy) return;
        this.isBusy = true;

        audio.playBark();
        audio.playHeart();
        this.setExpression('bliss');
        this.emitHearts(5);

        // Impulso en las orejas
        this.earVelocityLeft -= 25;
        this.earVelocityRight += 25;

        // Squash & Stretch elástico
        this.scene.tweens.add({
            targets: this,
            scaleX: 1.12,
            scaleY: 0.88,
            duration: 90,
            yoyo: true,
            onComplete: () => {
                this.scene.tweens.add({
                    targets: this,
                    y: this.originalY - 38,
                    duration: 220,
                    ease: 'Quad.easeOut',
                    yoyo: true,
                    onComplete: () => {
                        this.isBusy = false;
                        this.restoreExpression();
                    }
                });
            }
        });
    }

    // Dar premio / Comida: animación de masticado "nom nom"
    eatTreat() {
        if (this.isBusy) return;
        this.isBusy = true;

        audio.playTreat();
        this.setExpression('bliss');

        // Mostrador de galleta volando a la boquita
        const cookie = this.scene.add.image(this.x, this.y - 70, 'cookie_treat').setScale(0.8);
        this.scene.tweens.add({
            targets: cookie,
            y: this.y - 12,
            scale: 0.3,
            alpha: 0,
            duration: 350,
            ease: 'Quad.easeIn',
            onComplete: () => {
                cookie.destroy();

                // Animación de masticado (3 ciclos rápidos de cabeza y boquita)
                let chews = 0;
                const chewInterval = this.scene.time.addEvent({
                    delay: 110,
                    repeat: 5,
                    callback: () => {
                        chews++;
                        this.mouth.setTexture(chews % 2 === 0 ? 'mouth_smile' : 'mouth_open');
                        this.headContainer.y = -18 + (chews % 2 === 0 ? 3 : -2);
                        this.earVelocityLeft += (chews % 2 === 0 ? 8 : -8);

                        // Migajas doradas
                        const crumb = this.scene.add.circle(this.x + Phaser.Math.Between(-12, 12), this.y - 10, 2, 0xfdcb6e);
                        this.scene.tweens.add({
                            targets: crumb,
                            y: crumb.y + 20,
                            alpha: 0,
                            duration: 300,
                            onComplete: () => crumb.destroy()
                        });
                    }
                });

                // Al terminar de comer: saltito alegre y celebración
                this.scene.time.delayedCall(700, () => {
                    audio.playBark();
                    this.emitHearts(4);
                    this.playSparkles();
                    this.isBusy = false;
                    this.restoreExpression();
                });
            }
        });
    }

    // Sacudida divertida tras el baño con expulsión de gotitas de agua
    shakeDry(onComplete) {
        this.isBusy = true;
        audio.playShake();
        this.setExpression('bliss');

        // Sacudida rápida de lado a lado
        this.scene.tweens.add({
            targets: this,
            angle: 14,
            duration: 60,
            yoyo: true,
            repeat: 8,
            ease: 'Sine.easeInOut',
            onUpdate: () => {
                // Expulsar gotitas de agua
                const drop = this.scene.add.image(
                    this.x + Phaser.Math.Between(-35, 35),
                    this.y + Phaser.Math.Between(-25, 25),
                    'water_drop'
                ).setScale(Phaser.Math.FloatBetween(0.5, 0.9));

                this.scene.tweens.add({
                    targets: drop,
                    x: drop.x + Phaser.Math.Between(-80, 80),
                    y: drop.y + Phaser.Math.Between(-40, 50),
                    alpha: 0,
                    scale: 0.2,
                    duration: 400,
                    onComplete: () => drop.destroy()
                });
            },
            onComplete: () => {
                this.angle = 0;
                this.bodySprite.setTexture('puppy_body_clean');
                this.playSparkles();
                this.isBusy = false;
                this.restoreExpression();
                if (typeof onComplete === 'function') onComplete();
            }
        });
    }

    emitHearts(count = 4) {
        for (let i = 0; i < count; i++) {
            const h = this.scene.add.image(
                this.x + Phaser.Math.Between(-30, 30),
                this.y - 15,
                'heart'
            );
            h.setScale(Phaser.Math.FloatBetween(0.5, 0.9));

            this.scene.tweens.add({
                targets: h,
                y: h.y - Phaser.Math.Between(60, 110),
                x: h.x + Math.sin(i) * 28,
                alpha: 0,
                scale: 0.35,
                duration: Phaser.Math.Between(800, 1200),
                ease: 'Cubic.easeOut',
                onComplete: () => h.destroy()
            });
        }
    }

    playSparkles() {
        audio.playSparkle();
        for (let i = 0; i < 9; i++) {
            const s = this.scene.add.image(
                this.x + Phaser.Math.Between(-45, 45),
                this.y + Phaser.Math.Between(-40, 25),
                'star'
            );
            s.setScale(Phaser.Math.FloatBetween(0.4, 0.85));

            this.scene.tweens.add({
                targets: s,
                scale: 0,
                alpha: 0,
                angle: Phaser.Math.Between(-90, 90),
                duration: Phaser.Math.Between(550, 950),
                ease: 'Quad.easeOut',
                onComplete: () => s.destroy()
            });
        }
    }

    setPoseSleeping(isSleeping) {
        this.isSleepingState = isSleeping;
        if (isSleeping) {
            this.setExpression('sleepy');
            this.bodySprite.setTexture('puppy_body_clean');
        } else {
            this.restoreExpression();
            this.updateEvolutionAndCleanliness();
        }
    }

    destroy(fromScene) {
        if (this.updateBinding && this.scene && this.scene.events) {
            this.scene.events.off('update', this.updateBinding);
        }
        super.destroy(fromScene);
    }
}
