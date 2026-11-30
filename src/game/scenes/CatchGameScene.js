import * as Phaser from 'phaser';
import { Puppy } from '../Puppy.js';
import { audio } from '../../core/AudioManager.js';

/**
 * CatchGameScene - Minijuego 1: "Atrapa la Pelota"
 * Física realista, combos progresivos, control táctil y teclado
 */
export class CatchGameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'CatchGameScene' });
    }

    create() {
        const { width, height } = this.scale;

        this.score = 0;
        this.combo = 0;
        this.timeLeft = 40;
        this.isGameOver = false;

        // 1. Fondo de parque soleado con nubes y colinas
        const sky = this.add.graphics();
        sky.fillGradientStyle(0x74b9ff, 0x74b9ff, 0x81ecec, 0x81ecec, 1);
        sky.fillRect(0, 0, width, height);

        // Nubes suaves
        this.clouds = [
            this.add.image(80, 50, 'cloud').setScale(0.8),
            this.add.image(320, 65, 'cloud').setScale(1.1)
        ];

        // Colinas verdes
        const hills = this.add.graphics();
        hills.fillStyle(0x55efc4, 0.65);
        hills.fillCircle(120, height - 30, 180);
        hills.fillCircle(380, height - 40, 160);

        // Pradera y flores
        const grass = this.add.graphics();
        grass.fillStyle(0x00b894, 1);
        grass.fillRect(0, height - 90, width, 90);
        grass.fillStyle(0x00a884, 1);
        grass.fillRect(0, height - 35, width, 35);

        for (let i = 25; i < width; i += 45) {
            this.add.circle(i, height - 70 + Phaser.Math.Between(-6, 8), 4, 0xffffff);
            this.add.circle(i, height - 70 + Phaser.Math.Between(-6, 8), 2, 0xffd125);
        }

        // 2. Perrita controlable con física activa
        this.puppy = new Puppy(this, width / 2, height - 75);
        this.puppy.setSize(95, 85);
        this.physics.add.existing(this.puppy);
        this.puppy.body.setImmovable(true);
        this.puppy.body.setAllowGravity(false);
        this.puppy.body.setSize(95, 85);
        this.puppy.body.setOffset(-48, -42);

        // 3. Grupo de objetos que caen (pelotas, premios)
        this.itemsGroup = this.physics.add.group();

        // Colisión entre perrita e items
        this.physics.add.overlap(this.puppy, this.itemsGroup, (puppy, item) => {
            this.catchItem(item);
        });

        // 4. Suelo de detección de fallos
        this.ground = this.add.rectangle(width / 2, height - 15, width, 30);
        this.physics.add.existing(this.ground, true);
        this.physics.add.overlap(this.ground, this.itemsGroup, (ground, item) => {
            this.missItem(item);
        });

        // 5. HUD del minijuego
        this.hudScore = this.add.text(20, 16, 'Puntos: 0', {
            fontSize: '18px',
            fontFamily: 'Comic Sans MS, sans-serif',
            color: '#2d3436',
            backgroundColor: '#ffffffcc',
            padding: { x: 10, y: 5 }
        });

        this.hudTimer = this.add.text(width / 2, 16, '⏱️ 40s', {
            fontSize: '18px',
            fontFamily: 'Comic Sans MS, sans-serif',
            color: '#d63031',
            backgroundColor: '#ffffffcc',
            padding: { x: 10, y: 5 }
        }).setOrigin(0.5, 0);

        this.hudCombo = this.add.text(width - 20, 16, 'Combo: x1', {
            fontSize: '18px',
            fontFamily: 'Comic Sans MS, sans-serif',
            color: '#0984e3',
            backgroundColor: '#ffffffcc',
            padding: { x: 10, y: 5 }
        }).setOrigin(1, 0);

        // Botón Salir a la Biblioteca
        const btnExit = this.add.text(20, 56, '⬅ Biblioteca', {
            fontSize: '14px',
            fontFamily: 'sans-serif',
            color: '#ffffff',
            backgroundColor: '#ff7675',
            padding: { x: 8, y: 4 }
        }).setInteractive({ useHandCursor: true });

        btnExit.on('pointerdown', () => {
            audio.playClick();
            if (window.exitMinigameToLibrary) window.exitMinigameToLibrary();
        });

        // 6. Temporizador del juego (40 segundos)
        this.gameTimer = this.time.addEvent({
            delay: 1000,
            callback: () => {
                this.timeLeft--;
                this.hudTimer.setText(`⏱️ ${this.timeLeft}s`);
                if (this.timeLeft <= 0) {
                    this.endGame();
                }
            },
            loop: true
        });

        // 7. Generador de objetos con frecuencia progresiva
        this.spawnTimer = this.time.addEvent({
            delay: 1400,
            callback: () => this.spawnFallingItem(),
            loop: true
        });

        // 8. Controles de Teclado y Mouse
        if (this.input.keyboard) {
            this.cursors = this.input.keyboard.createCursorKeys();
            this.keyA = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
            this.keyD = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
        }

        // Control por movimiento táctil y mouse fluido
        const movePuppyToPointer = (pointer) => {
            if (!this.isGameOver && this.puppy) {
                const prevX = this.puppy.x;
                this.puppy.x = Phaser.Math.Clamp(pointer.x, 60, width - 60);
                if (this.puppy.x > prevX + 1) {
                    this.puppy.scaleX = 1.30;
                } else if (this.puppy.x < prevX - 1) {
                    this.puppy.scaleX = -1.30;
                }
            }
        };

        this.input.on('pointermove', movePuppyToPointer);
        this.input.on('pointerdown', movePuppyToPointer);

        window.activePhaserScene = this;

        // Limpieza de ciclo de vida al salir del minijuego
        this.events.once('shutdown', () => {
            if (this.gameTimer) this.gameTimer.remove();
            if (this.spawnTimer) this.spawnTimer.remove();
            if (this.puppy) {
                this.puppy.destroy();
                this.puppy = null;
            }
            if (window.activePhaserScene === this) {
                window.activePhaserScene = null;
            }
        });
    }

    spawnFallingItem() {
        if (this.isGameOver) return;
        const width = this.scale.width;
        const x = Phaser.Math.Between(50, width - 50);

        // Probabilidades: 65% Pelota normal, 20% Galleta premio, 15% Pelota dorada
        const rand = Math.random();
        let texture = 'ball';
        let itemType = 'ball';

        if (rand > 0.85) {
            texture = 'ball_golden';
            itemType = 'golden';
        } else if (rand > 0.65) {
            texture = 'cookie_treat';
            itemType = 'cookie';
        }

        const item = this.itemsGroup.create(x, -20, texture);
        item.itemType = itemType;
        item.setDisplaySize(36, 36);
        item.setCircle(16);

        // Velocidad progresiva según el puntaje
        const baseSpeed = 160 + Math.min(180, this.score * 1.5);
        item.setVelocityY(baseSpeed + Phaser.Math.Between(-20, 40));
        item.setVelocityX(Phaser.Math.Between(-35, 35));
        item.setAngularVelocity(Phaser.Math.Between(-150, 150));
    }

    catchItem(item) {
        if (this.isGameOver) return;

        // Subir combo
        this.combo++;
        const multiplier = Math.min(5, 1 + Math.floor(this.combo / 3));

        let points = 10;
        if (item.itemType === 'cookie') {
            points = 25;
            audio.playCollectCookie();
        } else if (item.itemType === 'golden') {
            points = 50;
            audio.playSparkle();
        } else {
            audio.playBallBounce();
        }

        const earned = points * multiplier;
        this.score += earned;
        this.hudScore.setText(`Puntos: ${this.score}`);
        this.hudCombo.setText(`Combo: x${multiplier}`);

        if (this.combo > 1 && this.combo % 3 === 0) {
            audio.playCombo();
        }

        // Animación de captura
        this.puppy.scaleY = 1.15;
        this.time.delayedCall(100, () => this.puppy.scaleY = 1.30);

        // Efecto visual flotante con el puntaje
        const popText = this.add.text(item.x, item.y, `+${earned}`, {
            fontSize: '18px',
            fontFamily: 'Comic Sans MS, sans-serif',
            color: '#ffd125',
            stroke: '#2d3436',
            strokeThickness: 3
        }).setOrigin(0.5);

        this.tweens.add({
            targets: popText,
            y: popText.y - 35,
            alpha: 0,
            duration: 650,
            onComplete: () => popText.destroy()
        });

        item.destroy();
    }

    missItem(item) {
        if (this.isGameOver) return;
        // Reiniciar combo al caer al suelo
        this.combo = 0;
        this.hudCombo.setText('Combo: x1');

        this.tweens.add({
            targets: item,
            alpha: 0,
            scale: 0.5,
            duration: 250,
            onComplete: () => item.destroy()
        });
    }

    update(time, delta) {
        if (this.isGameOver) return;

        // Mover nubes suavemente
        this.clouds.forEach(c => {
            c.x += 0.2;
            if (c.x > this.scale.width + 80) c.x = -80;
        });

        // Controles de teclado
        if (this.cursors && this.puppy) {
            if (this.cursors.left.isDown || (this.keyA && this.keyA.isDown)) {
                this.puppy.x = Phaser.Math.Clamp(this.puppy.x - 5.5, 60, this.scale.width - 60);
                this.puppy.scaleX = -1.30;
            } else if (this.cursors.right.isDown || (this.keyD && this.keyD.isDown)) {
                this.puppy.x = Phaser.Math.Clamp(this.puppy.x + 5.5, 60, this.scale.width - 60);
                this.puppy.scaleX = 1.30;
            }
        }
    }

    endGame() {
        if (this.isGameOver) return;
        this.isGameOver = true;

        if (this.gameTimer) this.gameTimer.remove();
        if (this.spawnTimer) this.spawnTimer.remove();

        audio.playFanfare();
        this.puppy.playSparkles();

        // Disparar pantalla de resultados en la UI
        if (window.showMinigameResults) {
            window.showMinigameResults('catchBall', this.score);
        }
    }
}
