import * as Phaser from 'phaser';
import { gameState } from '../core/GameState.js';
import { audio } from '../core/AudioManager.js';

/**
 * Puppy - Personaje Principal Cozy Illustrated 2.5D (Estilo Pou / Tamagotchi)
 * Integra:
 * - Sistema de Puntos de Anclaje Precisos (Anchor Points):
 *     * Cabeza y coronilla para sombreros/lazos (se mueven sincronizados con el balanceo craneal)
 *     * Ojos para gafas y lentes
 *     * Cuello para corbatines y bufandas
 *     * Torso anatómico para pijamas, suéteres y capas
 * - Estados físicos visibles en tiempo real:
 *     * Suciedad real con manchas de lodo y polvo si Higiene < 60%
 *     * Globo de pensamiento de comida si Hambre < 40%
 *     * Bostezos y ojos caídos si Energía < 35%
 *     * Postura tímida y alerta en Capítulo 1 hasta completar el Carnet
 *     * Pelaje limpio y destellos radiantes con felicidad alta
 * - Animación interactiva de masticado con migajas ("nom nom") y rechazo tierno de cabeza
 */
export class Puppy extends Phaser.GameObjects.Container {
    constructor(scene, x, y, isSleeping = false) {
        super(scene, x, y);
        this.scene = scene;
        this.isSleepingState = isSleeping;
        this.originalY = y;
        this.originalX = x;
        this.isBusy = false;

        // Escala aumentada (1.30x) para ser la protagonista central indiscutible
        this.setScale(1.30);

        // Variables de estado procedural a 60 FPS
        this.breathTimer = 0;
        this.blinkTimer = Phaser.Math.Between(150, 260);
        this.isBlinking = false;
        this.currentExpression = isSleeping ? 'sleepy' : 'happy';
        this.visualState = isSleeping ? 'sleeping' : 'idle';
        this.sparkleTimer = 0;
        this.zzzTimer = 0;

        // Física secundaria de orejitas (resorte con inercia elástica)
        this.earAngleLeft = -8;
        this.earAngleRight = 8;
        this.earVelocityLeft = 0;
        this.earVelocityRight = 0;

        // Caricias continuas
        this.isPetting = false;
        this.petCooldown = 0;

        // Construir capas anatómicas y puntos de anclaje
        this.buildAnatomy();

        // Configuración de interacción táctil
        this.setSize(135, 135);
        this.setInteractive({ useHandCursor: true });
        this.setupTouchInteractions();

        scene.add.existing(this);
        this.updatePhysicalStates();
        this.updateAccessories();

        // Enlazar al loop a 60 FPS de Phaser
        this.updateBinding = (time, delta) => this.onSceneUpdate(time, delta);
        this.scene.events.on('update', this.updateBinding);

        // Reactividad con GameState
        this.onAccessoriesChanged = () => this.updateAccessories();
        this.onStatsChanged = () => this.updatePhysicalStates();
        this.onVaccineChanged = () => this.updatePhysicalStates();
        this.onBathChanged = () => this.updatePhysicalStates();

        gameState.on('accessoriesChange', this.onAccessoriesChanged);
        gameState.on('statChange', this.onStatsChanged);
        gameState.on('vaccineApplied', this.onVaccineChanged);
        gameState.on('firstBathCompleted', this.onBathChanged);
    }

    buildAnatomy() {
        // 1. Sombra de oclusión ambiental proyectada en el suelo
        this.shadow = this.scene.add.image(0, 52, 'puppy_ao_shadow');
        this.shadow.setDisplaySize(128, 42);
        this.add(this.shadow);

        // 2. Colita articulada (anclada detrás del cuerpo)
        this.tail = this.scene.add.image(-22, 16, 'puppy_tail');
        this.tail.setOrigin(0.85, 0.85);
        this.tail.setDisplaySize(38, 42);
        this.add(this.tail);

        // 3. Cuerpo principal 2.5D
        const bodyTexture = (this.isSleepingState) ? 'puppy_body_clean' :
                           (!gameState.data.hasFirstBath ? 'puppy_body_dirty' : 'puppy_body_clean');
        this.bodySprite = this.scene.add.image(0, 14, bodyTexture);
        this.bodySprite.setDisplaySize(106, 96);
        this.add(this.bodySprite);

        // 3.1 Manchas de lodo dinámicas sobre el cuerpo (visibles si Higiene < 60%)
        this.dirtBody = this.scene.add.image(0, 14, 'dirt_patch_body');
        this.dirtBody.setDisplaySize(106, 96);
        this.dirtBody.setAlpha(0);
        this.add(this.dirtBody);

        // 3.2 ANCLAJE TORSO: Ropita / Pijamas / Capas (hormada exactamente al contorno del cuerpo sentado)
        this.bodyAcc = this.scene.add.image(0, 15, 'sweater_stripes');
        this.bodyAcc.setDisplaySize(102, 92);
        this.bodyAcc.setVisible(false);
        this.add(this.bodyAcc);

        // 3.3 PATITAS DELANTERAS (Nivel superior al torso para que siempre salgan naturalmente de la ropa)
        this.frontPaws = this.scene.add.image(0, 48, 'puppy_front_paws');
        this.frontPaws.setDisplaySize(78, 36);
        this.add(this.frontPaws);

        // 4. ANCLAJE CABEZA: Contenedor craneal articulado (elevado a y = -26 para no aplastar el pecho)
        this.headContainer = this.scene.add.container(0, -26);

        // 4.1 Orejas elásticas caídas y peludas (fotos reales de la perrita)
        this.earLeft = this.scene.add.image(-34, -12, 'puppy_ear_left');
        this.earLeft.setOrigin(0.75, 0.15);
        this.earLeft.setDisplaySize(42, 68);
        this.headContainer.add(this.earLeft);

        this.earRight = this.scene.add.image(34, -12, 'puppy_ear_right');
        this.earRight.setOrigin(0.25, 0.15);
        this.earRight.setDisplaySize(42, 68);
        this.headContainer.add(this.earRight);

        // 4.2 Cabeza ilustrada con volumen esférico, rubor y patillas scruffy
        this.headSprite = this.scene.add.image(0, 0, 'puppy_head_base');
        this.headSprite.setDisplaySize(96, 80);
        this.headContainer.add(this.headSprite);

        // 4.2.1 Corazón tierno en la frente (Marca real de la foto 3 de la perrita, visible al evolucionar)
        this.foreheadHeart = this.scene.add.image(0, -18, 'puppy_forehead_heart');
        this.foreheadHeart.setDisplaySize(17, 17);
        this.foreheadHeart.setVisible(gameState.isEvolved());
        this.headContainer.add(this.foreheadHeart);

        // 4.3 Manchas de tierra en la carita
        this.dirtFace = this.scene.add.image(0, 0, 'dirt_patch_face');
        this.dirtFace.setDisplaySize(96, 80);
        this.dirtFace.setAlpha(0);
        this.headContainer.add(this.dirtFace);

        // 4.4 Ojos dinámicos
        const eyeTex = this.isSleepingState ? 'eyes_sleepy' :
                       (!gameState.isEvolved() ? 'eyes_shy' : 'eyes_happy');
        this.eyes = this.scene.add.image(0, -6, eyeTex);
        this.eyes.setDisplaySize(68, 26);
        this.headContainer.add(this.eyes);

        // 4.5 Boquita dinámica
        this.mouth = this.scene.add.image(0, 13, 'mouth_smile');
        this.mouth.setDisplaySize(32, 20);
        this.headContainer.add(this.mouth);

        // 4.6 ANCLAJE OJOS: Gafas y lentes (centradas exactamente en los ojos de la perrita)
        this.faceAcc = this.scene.add.image(0, -6, 'glasses_sun');
        this.faceAcc.setDisplaySize(68, 26);
        this.faceAcc.setVisible(false);
        this.headContainer.add(this.faceAcc);

        // 4.7 ANCLAJE CORONILLA: Sombreros, Gorros y Lazos (hormados a la cabeza entre las orejas)
        this.headAcc = this.scene.add.image(0, -32, 'hat_cap');
        this.headAcc.setDisplaySize(62, 46);
        this.headAcc.setVisible(false);
        this.headContainer.add(this.headAcc);

        this.add(this.headContainer);

        // 4.8 ANCLAJE CUELLO: Pañoletas y Corbatines (hormados y ceñidos al cuello bajo la barbilla)
        this.neckAcc = this.scene.add.image(0, 19, 'neck_scarf');
        this.neckAcc.setDisplaySize(66, 52);
        this.neckAcc.setVisible(false);
        this.add(this.neckAcc);

        // 5. Globo de pensamiento de hambre (flotante)
        this.hungerThought = this.scene.add.image(55, -75, 'thought_bubble_food');
        this.hungerThought.setDisplaySize(58, 48);
        this.hungerThought.setVisible(false);
        this.add(this.hungerThought);
    }

    setupTouchInteractions() {
        this.on('pointerdown', (pointer) => {
            this.isPetting = true;
            this.handlePetFeedback();
        });

        this.scene.input.on('pointermove', (pointer) => {
            if (this.isPetting && pointer.isDown) {
                const dist = Phaser.Math.Distance.Between(pointer.x, pointer.y, this.x, this.y);
                if (dist < 110) {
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

        this.earVelocityLeft -= 6;
        this.earVelocityRight += 6;
    }

    handleContinuousPet() {
        const now = this.scene.time.now;
        if (now - this.petCooldown > 180) {
            this.petCooldown = now;
            audio.playPet();
            this.setExpression('bliss');
            this.emitHearts(1);
            gameState.petContinuous();

            this.earVelocityLeft += Phaser.Math.FloatBetween(-3, 3);
            this.earVelocityRight += Phaser.Math.FloatBetween(-3, 3);
        }
    }

    onSceneUpdate(time, delta) {
        if (!this.active) return;
        const dt = Math.min(delta / 1000, 0.1);

        // 1. Respiración procedural suave a 60 FPS según la Máquina de Estados
        let breathSpeed = 3.0;
        if (this.isSleepingState) {
            breathSpeed = 1.2;
        } else if (this.visualState === 'tired') {
            breathSpeed = 1.8;
        } else if (this.visualState === 'dirty_shy') {
            breathSpeed = 2.4;
        } else if (this.visualState === 'happy') {
            breathSpeed = 3.6;
        }
        this.breathTimer += dt * breathSpeed;

        const breathScaleY = 1 + Math.sin(this.breathTimer) * 0.024;
        const breathScaleX = 1 - Math.sin(this.breathTimer) * 0.014;

        if (!this.isBusy) {
            this.bodySprite.setScale(breathScaleX, breathScaleY);
            if (this.dirtBody) this.dirtBody.setScale(breathScaleX, breathScaleY);
            if (this.bodyAcc) {
                this.bodyAcc.y = 15;
                this.bodyAcc.setScale(breathScaleX, breathScaleY);
            }
            if (this.frontPaws) this.frontPaws.setScale(breathScaleX, breathScaleY);
            if (this.neckAcc && this.neckAcc.visible) {
                const acc = gameState.data.accessories || {};
                const baseNeckY = (acc.neck === 'neck_scarf') ? 19 : (acc.neck === 'neck_bowtie' ? 14 : 16);
                this.neckAcc.y = baseNeckY + Math.sin(this.breathTimer + 0.3) * 1.5;
                this.neckAcc.setScale(breathScaleX, breathScaleY);
            }

            // Cabeza se mece y boba con la respiración (elevada a -26 para preservar cuello)
            this.headContainer.y = -26 + Math.sin(this.breathTimer + 0.4) * 2.0;
            this.shadow.setScale(1 + Math.sin(this.breathTimer) * 0.04, 1);
        }

        // Globo de hambre flotando suavemente
        if (this.hungerThought && this.hungerThought.visible) {
            this.hungerThought.y = -75 + Math.sin(time * 0.003) * 5;
        }

        // 2. Parpadeo natural aleatorio
        if (!this.isSleepingState && this.currentExpression !== 'bliss' && this.currentExpression !== 'bath') {
            this.blinkTimer--;
            if (this.blinkTimer <= 0) {
                if (!this.isBlinking) {
                    this.isBlinking = true;
                    this.eyes.setTexture('eyes_blink');
                    this.scene.time.delayedCall(110, () => {
                        this.isBlinking = false;
                        this.restoreExpression();
                        this.blinkTimer = Phaser.Math.Between(160, 300);
                    });
                }
            }
        }

        // 3. Oscilación de la colita proporcional al Estado Visual y Vínculo (fotos reales)
        const bond = gameState.data.bondLevel || 15;
        let wagSpeed = 5.2 + bond * 0.12;
        let wagAmplitude = 14 + bond * 0.12;

        if (this.isPetting) {
            wagSpeed = 26;
            wagAmplitude = 34;
        } else if (this.isSleepingState) {
            wagSpeed = 1.0;
            wagAmplitude = 3;
        } else if (this.visualState === 'happy') {
            wagSpeed = 8.5 + bond * 0.22;
            wagAmplitude = 22 + bond * 0.22;
        } else if (this.visualState === 'tired') {
            wagSpeed = 2.0;
            wagAmplitude = 5;
        } else if (this.visualState === 'dirty_shy') {
            wagSpeed = 2.8;
            wagAmplitude = 6;
        } else if (this.visualState === 'hungry') {
            wagSpeed = 3.2;
            wagAmplitude = 8;
        }

        const baseAngle = -15;
        this.tail.angle = baseAngle + Math.sin(time * 0.001 * wagSpeed) * wagAmplitude;

        // 4. Física secundaria de orejas con amortiguación suave (caídas y peluditas como en las fotos reales)
        let targetAngleLeft = -2;
        let targetAngleRight = 2;

        if (this.visualState === 'dirty_shy' || this.currentExpression === 'shy') {
            targetAngleLeft = 4;
            targetAngleRight = -4; // Tímidas recogidas hacia adentro
        } else if (this.visualState === 'tired') {
            targetAngleLeft = 3;
            targetAngleRight = -3; // Pesadas y caídas
        } else if (this.visualState === 'happy' || this.currentExpression === 'bliss') {
            targetAngleLeft = -4;
            targetAngleRight = 4; // Alertas y radiantes
        }

        const springK = 85;
        const damping = 8.5;

        const forceL = (targetAngleLeft - this.earAngleLeft) * springK - this.earVelocityLeft * damping;
        this.earVelocityLeft += forceL * dt;
        this.earAngleLeft += this.earVelocityLeft * dt;
        this.earAngleLeft = Phaser.Math.Clamp(this.earAngleLeft, -6, 6);
        this.earLeft.angle = this.earAngleLeft;

        const forceR = (targetAngleRight - this.earAngleRight) * springK - this.earVelocityRight * damping;
        this.earVelocityRight += forceR * dt;
        this.earAngleRight += this.earVelocityRight * dt;
        this.earAngleRight = Phaser.Math.Clamp(this.earAngleRight, -6, 6);
        this.earRight.angle = this.earAngleRight;

        // 5. Partículas ambientales procedurales según estado
        if (!this.isSleepingState && !this.isBusy) {
            if (this.visualState === 'happy') {
                this.sparkleTimer += dt;
                if (this.sparkleTimer >= 3.5) {
                    this.sparkleTimer = 0;
                    this.spawnHappySparkles();
                }
            } else {
                this.sparkleTimer = 0;
            }

            const energy = gameState.data.energy ?? 70;
            if (this.visualState === 'tired' && energy < 20) {
                this.zzzTimer += dt;
                if (this.zzzTimer >= 2.5) {
                    this.zzzTimer = 0;
                    this.spawnDrowsyZzz();
                }
            } else {
                this.zzzTimer = 0;
            }
        }
    }

    spawnHappySparkles() {
        if (!this.active || !this.scene) return;
        for (let i = 0; i < 3; i++) {
            const star = this.scene.add.image(
                this.x + Phaser.Math.Between(-28, 28),
                this.y - 45 + Phaser.Math.Between(-10, 10),
                'star'
            ).setScale(Phaser.Math.FloatBetween(0.35, 0.65));
            star.setAlpha(0.85);

            this.scene.tweens.add({
                targets: star,
                y: star.y - Phaser.Math.Between(25, 50),
                x: star.x + Phaser.Math.Between(-12, 12),
                alpha: 0,
                scale: 0.1,
                duration: Phaser.Math.Between(900, 1400),
                ease: 'Sine.easeOut',
                onComplete: () => star.destroy()
            });
        }
    }

    spawnDrowsyZzz() {
        if (!this.active || !this.scene) return;
        const z = this.scene.add.image(
            this.x + 22,
            this.y - 35,
            'zzz'
        ).setScale(0.5);
        z.setAlpha(0.8);

        this.scene.tweens.add({
            targets: z,
            y: z.y - 45,
            x: z.x + 18,
            alpha: 0,
            scale: 0.75,
            duration: 1800,
            ease: 'Cubic.easeOut',
            onComplete: () => z.destroy()
        });
    }

    setExpression(expr) {
        this.currentExpression = expr;
        if (expr === 'bliss') {
            this.eyes.setTexture('eyes_bliss');
            this.mouth.setTexture('mouth_open');
        } else if (expr === 'happy_radiant') {
            this.eyes.setTexture('eyes_happy');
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
        } else if (expr === 'tired') {
            this.eyes.setTexture('eyes_tired');
            this.mouth.setTexture('mouth_smile');
        } else if (expr === 'bath') {
            this.eyes.setTexture('eyes_bath');
            this.mouth.setTexture('mouth_open');
        }
    }

    /**
     * Máquina de Estados Visuales (GDD Prioritario):
     * 1) Cansada (Energía < 35%)
     * 2) Hambrienta (Hambre < 40%)
     * 3) Tímida / Sucia (Higiene < 60% o sin primer baño)
     * 4) Feliz (Todas las necesidades >= 75%)
     * 5) Perrita Base (Idle)
     */
    updateVisualStateMachine() {
        if (this.isSleepingState) {
            this.visualState = 'sleeping';
            this.setExpression('sleepy');
            if (this.hungerThought) this.hungerThought.setVisible(false);
            return;
        }

        if (this.isBusy) return;

        const energy = Math.round(gameState.data.energy ?? 70);
        const hunger = Math.round(gameState.data.hunger ?? 65);
        const cleanliness = Math.round(gameState.data.cleanliness ?? 65);
        const happiness = Math.round(gameState.data.happiness ?? 60);
        const hasBath = Boolean(gameState.data.hasFirstBath);

        let nextState = 'idle';

        if (energy < 35) {
            nextState = 'tired';
        } else if (hunger < 40) {
            nextState = 'hungry';
        } else if (cleanliness < 60 || !hasBath) {
            nextState = 'dirty_shy';
        } else if (energy >= 75 && hunger >= 75 && cleanliness >= 75 && happiness >= 75) {
            nextState = 'happy';
        } else {
            nextState = 'idle';
        }

        this.visualState = nextState;

        switch (nextState) {
            case 'tired':
                this.setExpression('tired');
                if (this.hungerThought) this.hungerThought.setVisible(false);
                break;
            case 'hungry':
                this.eyes.setTexture('eyes_shy');
                this.mouth.setTexture('mouth_smile');
                this.currentExpression = 'hungry';
                if (this.hungerThought) this.hungerThought.setVisible(true);
                break;
            case 'dirty_shy':
                this.setExpression('shy');
                if (this.hungerThought) this.hungerThought.setVisible(false);
                break;
            case 'happy':
                this.setExpression('happy_radiant');
                if (this.hungerThought) this.hungerThought.setVisible(false);
                break;
            case 'idle':
            default:
                this.setExpression('happy');
                if (this.hungerThought) this.hungerThought.setVisible(false);
                break;
        }
    }

    restoreExpression() {
        if (this.isSleepingState) {
            this.setExpression('sleepy');
            return;
        }
        this.updateVisualStateMachine();
    }

    /**
     * Actualiza los estados físicos directamente sobre su cuerpo
     */
    updatePhysicalStates() {
        const cleanliness = gameState.data.cleanliness ?? 65;
        const hunger = gameState.data.hunger ?? 65;
        const isEvolved = gameState.isEvolved();

        // 1. Manchas de suciedad sobre pelaje y rostro (desvanecimiento gradual en tiempo real)
        if (cleanliness < 95) {
            // Factor suave de 0 a 1 que reacciona de inmediato con cada pasada de esponja
            const dirtFactor = Phaser.Math.Clamp((95 - cleanliness) / 70, 0, 1);
            this.dirtBody.setAlpha(0.92 * dirtFactor);
            this.dirtFace.setAlpha(0.88 * dirtFactor);
            if (dirtFactor > 0.40) {
                this.bodySprite.setTexture('puppy_body_dirty');
            } else {
                this.bodySprite.setTexture('puppy_body_clean');
            }
        } else {
            this.dirtBody.setAlpha(0);
            this.dirtFace.setAlpha(0);
            this.bodySprite.setTexture('puppy_body_clean');
        }

        // 2. Corazoncito en la frente (Marca real de foto 3: visible en estado evolucionado/sanado)
        if (this.foreheadHeart) {
            this.foreheadHeart.setVisible(isEvolved);
        }

        // 3. Globo de hambre si Hambre < 40%
        if (this.hungerThought) {
            this.hungerThought.setVisible(hunger < 40 && !this.isSleepingState);
        }

        this.restoreExpression();
    }

    updateAccessories() {
        const acc = gameState.data.accessories || {};

        // 1. Torso: Ropita / Pijamas / Capas (hormada exactamente al contorno del cuerpo sentado con ancho completo)
        if (acc.body && this.scene.textures.exists(acc.body)) {
            this.bodyAcc.setTexture(acc.body).setVisible(true);
            this.bodyAcc.setPosition(0, 15);
            this.bodyAcc.setDisplaySize(102, 92);
        } else {
            this.bodyAcc.setVisible(false);
        }

        // 2. Cuello: Corbatines y Pañoletas (ceñidos al cuello bajo la barbilla, jamás cubren la boca)
        if (acc.neck && this.scene.textures.exists(acc.neck)) {
            this.neckAcc.setTexture(acc.neck).setVisible(true);
            if (acc.neck === 'neck_scarf') {
                this.neckAcc.setPosition(0, 19);
                this.neckAcc.setDisplaySize(66, 52);
            } else if (acc.neck === 'neck_bowtie') {
                this.neckAcc.setPosition(0, 14);
                this.neckAcc.setDisplaySize(56, 32);
            } else {
                this.neckAcc.setPosition(0, 16);
                this.neckAcc.setDisplaySize(58, 34);
            }
        } else {
            this.neckAcc.setVisible(false);
        }

        // 3. Ojos: Lentes y Gafas (centradas exactamente sobre la mirada y pupilas)
        if (acc.face && this.scene.textures.exists(acc.face)) {
            this.faceAcc.setTexture(acc.face).setVisible(true);
            this.faceAcc.setPosition(0, -6);
            this.faceAcc.setDisplaySize(68, 26);
        } else {
            this.faceAcc.setVisible(false);
        }

        // 4. Coronilla: Gorro de fiesta, Sport y Lazos (hormados exactamente a la cabeza entre las orejas)
        if (acc.head && this.scene.textures.exists(acc.head)) {
            this.headAcc.setTexture(acc.head).setVisible(true);
            if (acc.head === 'hat_party') {
                this.headAcc.setPosition(0, -38);
                this.headAcc.setDisplaySize(44, 52);
            } else if (acc.head === 'hat_cap') {
                this.headAcc.setPosition(0, -32);
                this.headAcc.setDisplaySize(62, 46);
            } else if (acc.head === 'ribbon_pink') {
                this.headAcc.setPosition(0, -33);
                this.headAcc.setDisplaySize(42, 28);
            } else {
                this.headAcc.setPosition(0, -34);
                this.headAcc.setDisplaySize(50, 40);
            }
        } else {
            this.headAcc.setVisible(false);
        }
    }

    /**
     * Animación de comer con migajas ("nom nom")
     */
    chewFood(foodName = 'Croqueta', onComplete) {
        if (this.isBusy) return;
        this.isBusy = true;

        audio.playTreat();
        this.mouth.setTexture('mouth_chew');
        this.setExpression('bliss');

        // Bote alegre de cabeza y migajas
        this.scene.tweens.add({
            targets: this.headContainer,
            y: -12,
            duration: 100,
            yoyo: true,
            repeat: 4,
            onUpdate: () => {
                // Generar migajas
                const crumb = this.scene.add.image(
                    this.x + Phaser.Math.Between(-15, 15),
                    this.y - 12 + Phaser.Math.Between(-5, 5),
                    'crumb'
                ).setScale(Phaser.Math.FloatBetween(0.5, 0.9));

                this.scene.tweens.add({
                    targets: crumb,
                    y: crumb.y + Phaser.Math.Between(15, 35),
                    x: crumb.x + Phaser.Math.Between(-20, 20),
                    alpha: 0,
                    duration: 350,
                    onComplete: () => crumb.destroy()
                });
            },
            onComplete: () => {
                this.isBusy = false;
                this.mouth.setTexture('mouth_smile');
                this.restoreExpression();
                audio.playBark();
                this.emitHearts(3);
                if (typeof onComplete === 'function') onComplete();
            }
        });
    }

    /**
     * Rechazo tierno de comida (niega con la cabecita cuando está llena)
     */
    refuseFood() {
        if (this.isBusy) return;
        this.isBusy = true;
        audio.playWhine();

        this.setExpression('shy');
        this.scene.tweens.add({
            targets: this.headContainer,
            x: -8,
            duration: 65,
            yoyo: true,
            repeat: 3,
            ease: 'Sine.easeInOut',
            onComplete: () => {
                this.headContainer.x = 0;
                this.isBusy = false;
                this.restoreExpression();
            }
        });
    }

    // Acariciar puntual
    pet() {
        if (this.isBusy) return;
        this.isBusy = true;

        audio.playBark();
        audio.playHeart();
        this.setExpression('bliss');
        this.emitHearts(4);

        this.earVelocityLeft -= 8;
        this.earVelocityRight += 8;

        this.scene.tweens.add({
            targets: this,
            scaleX: 1.40,
            scaleY: 1.15,
            duration: 90,
            yoyo: true,
            onComplete: () => {
                this.scene.tweens.add({
                    targets: this,
                    y: this.originalY - 35,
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

    // Sacudida divertida tras el baño con expulsión de gotitas de agua
    shakeDry(onComplete) {
        this.isBusy = true;
        audio.playShake();
        this.setExpression('bliss');

        this.scene.tweens.add({
            targets: this,
            angle: 14,
            duration: 60,
            yoyo: true,
            repeat: 8,
            ease: 'Sine.easeInOut',
            onUpdate: () => {
                const drop = this.scene.add.image(
                    this.x + Phaser.Math.Between(-40, 40),
                    this.y + Phaser.Math.Between(-30, 30),
                    'water_drop'
                ).setScale(Phaser.Math.FloatBetween(0.5, 0.9));

                this.scene.tweens.add({
                    targets: drop,
                    x: drop.x + Phaser.Math.Between(-90, 90),
                    y: drop.y + Phaser.Math.Between(-50, 60),
                    alpha: 0,
                    scale: 0.2,
                    duration: 400,
                    onComplete: () => drop.destroy()
                });
            },
            onComplete: () => {
                this.angle = 0;
                this.bodySprite.setTexture('puppy_body_clean');
                this.dirtBody.setAlpha(0);
                this.dirtFace.setAlpha(0);
                this.playSparkles();
                this.isBusy = false;
                this.restoreExpression();
                if (typeof onComplete === 'function') onComplete();
            }
        });
    }

    emitHearts(count = 3) {
        for (let i = 0; i < count; i++) {
            const h = this.scene.add.image(
                this.x + Phaser.Math.Between(-35, 35),
                this.y - 20,
                'heart'
            );
            h.setScale(Phaser.Math.FloatBetween(0.5, 0.9));

            this.scene.tweens.add({
                targets: h,
                y: h.y - Phaser.Math.Between(60, 110),
                x: h.x + Math.sin(i) * 30,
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
        for (let i = 0; i < 8; i++) {
            const s = this.scene.add.image(
                this.x + Phaser.Math.Between(-50, 50),
                this.y + Phaser.Math.Between(-45, 30),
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
            if (this.hungerThought) this.hungerThought.setVisible(false);
        } else {
            this.restoreExpression();
            this.updatePhysicalStates();
        }
    }

    destroy(fromScene) {
        if (this.updateBinding && this.scene && this.scene.events) {
            this.scene.events.off('update', this.updateBinding);
        }
        if (this.onAccessoriesChanged) gameState.off('accessoriesChange', this.onAccessoriesChanged);
        if (this.onStatsChanged) gameState.off('statChange', this.onStatsChanged);
        if (this.onVaccineChanged) gameState.off('vaccineApplied', this.onVaccineChanged);
        if (this.onBathChanged) gameState.off('firstBathCompleted', this.onBathChanged);
        super.destroy(fromScene);
    }
}
