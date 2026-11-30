import * as Phaser from 'phaser';
import { Puppy } from '../Puppy.js';
import { audio } from '../../core/AudioManager.js';

/**
 * ParkRunnerScene - Minijuego 3: "Paseo en el Parque"
 * Runner 2D con efecto de paralaje, saltos, charcos de lodo, galletitas y 3 corazones
 */
export class ParkRunnerScene extends Phaser.Scene {
    constructor() {
        super({ key: 'ParkRunnerScene' });
    }

    create() {
        const { width, height } = this.scale;

        this.score = 0;
        this.lives = 3;
        this.speed = 220;
        this.isGameOver = false;
        this.isInvulnerable = false;
        this.canDoubleJump = true;

        // 1. Fondo de cielo y colinas con paralaje
        this.sky = this.add.graphics();
        this.sky.fillGradientStyle(0x74b9ff, 0x74b9ff, 0x81ecec, 0x81ecec, 1);
        this.sky.fillRect(0, 0, width, height);

        // Nubes para scroll
        this.clouds = [
            this.add.image(100, 60, 'cloud').setScale(0.85),
            this.add.image(340, 45, 'cloud').setScale(1.1),
            this.add.image(520, 80, 'cloud').setScale(0.7)
        ];

        // Colinas de fondo (paralaje lento)
        this.hills = this.add.graphics();
        this.hills.fillStyle(0x55efc4, 0.7);
        this.hills.fillCircle(140, height - 60, 200);
        this.hills.fillCircle(420, height - 70, 180);

        // Suelo verde con césped
        this.groundY = height - 90;
        this.ground = this.add.graphics();
        this.ground.fillStyle(0x00b894, 1);
        this.ground.fillRect(0, this.groundY, width, height - this.groundY);
        this.ground.fillStyle(0x00a884, 1);
        this.ground.fillRect(0, this.groundY + 35, width, 55);

        // Plataforma física del suelo
        this.groundPlatform = this.add.rectangle(width / 2, this.groundY + 10, width, 20);
        this.physics.add.existing(this.groundPlatform, true);

        // 2. Perrita corredora
        this.puppy = new Puppy(this, 100, this.groundY - 45);
        this.puppy.setSize(80, 75);
        this.physics.add.existing(this.puppy);
        this.puppy.body.setGravityY(950);
        this.puppy.body.setCollideWorldBounds(true);
        this.physics.add.collider(this.puppy, this.groundPlatform, () => {
            this.canDoubleJump = true;
        });

        // 3. Grupos de obstáculos (charcos de lodo) y premios (galletitas)
        this.obstacles = this.physics.add.group();
        this.cookies = this.physics.add.group();

        // Colisiones
        this.physics.add.overlap(this.puppy, this.obstacles, (puppy, puddle) => {
            this.hitPuddle(puddle);
        });

        this.physics.add.overlap(this.puppy, this.cookies, (puppy, cookie) => {
            this.collectCookie(cookie);
        });

        // 4. HUD
        this.hudScore = this.add.text(20, 16, 'Puntos: 0', {
            fontSize: '18px',
            fontFamily: 'Comic Sans MS, sans-serif',
            color: '#2d3436',
            backgroundColor: '#ffffffcc',
            padding: { x: 10, y: 5 }
        });

        this.hudLives = this.add.text(width / 2, 16, '❤️❤️❤️', {
            fontSize: '20px',
            fontFamily: 'sans-serif'
        }).setOrigin(0.5, 0);

        // Botón Salir
        const btnExit = this.add.text(width - 20, 16, '⬅ Biblioteca', {
            fontSize: '14px',
            fontFamily: 'sans-serif',
            color: '#ffffff',
            backgroundColor: '#ff7675',
            padding: { x: 8, y: 4 }
        }).setOrigin(1, 0).setInteractive({ useHandCursor: true });

        btnExit.on('pointerdown', () => {
            audio.playClick();
            if (window.exitMinigameToLibrary) window.exitMinigameToLibrary();
        });

        // 5. Salto con espacio, flecha arriba o clic/tap en pantalla
        if (this.input.keyboard) {
            this.cursors = this.input.keyboard.createCursorKeys();
        }

        this.input.on('pointerdown', (pointer) => {
            // Ignorar clic si pulsa el botón de salir
            if (pointer.y > 60) {
                this.jump();
            }
        });

        // 6. Generación de elementos en el camino
        this.spawner = this.time.addEvent({
            delay: 1800,
            callback: () => this.spawnObstacleOrCookie(),
            loop: true
        });

        // Incremento de puntos y dificultad con la distancia
        this.scoreTimer = this.time.addEvent({
            delay: 150,
            callback: () => {
                if (!this.isGameOver) {
                    this.score += 2;
                    this.hudScore.setText(`Puntos: ${this.score}`);
                    this.speed += 0.4; // Aceleración progresiva sutil
                }
            },
            loop: true
        });

        window.activePhaserScene = this;

        // Limpieza de ciclo de vida al salir del minijuego
        this.events.once('shutdown', () => {
            if (this.obstacleTimer) this.obstacleTimer.remove();
            if (this.distanceTimer) this.distanceTimer.remove();
            if (this.puppy) {
                this.puppy.destroy();
                this.puppy = null;
            }
            if (window.activePhaserScene === this) {
                window.activePhaserScene = null;
            }
        });
    }

    jump() {
        if (this.isGameOver) return;

        const onFloor = this.puppy.body.touching.down || this.puppy.body.blocked.down;

        if (onFloor) {
            audio.playJump();
            this.puppy.body.setVelocityY(-440);
            this.canDoubleJump = true;
        } else if (this.canDoubleJump) {
            // Doble salto divertido
            audio.playJump();
            this.puppy.body.setVelocityY(-380);
            this.canDoubleJump = false;
            this.puppy.earVelocityLeft -= 20;
            this.puppy.earVelocityRight += 20;
        }
    }

    spawnObstacleOrCookie() {
        if (this.isGameOver) return;
        const width = this.scale.width;

        // Alternar entre charco de lodo o galletas flotantes
        if (Math.random() > 0.4) {
            // Charco de lodo en el suelo
            const puddle = this.obstacles.create(width + 40, this.groundY + 12, 'mud_puddle');
            puddle.setDisplaySize(70, 28);
            puddle.setVelocityX(-this.speed);
            puddle.body.setAllowGravity(false);
            puddle.body.setImmovable(true);
        } else {
            // Galleta dorada en el aire para saltar y atrapar
            const cookieY = this.groundY - Phaser.Math.Between(40, 95);
            const cookie = this.cookies.create(width + 30, cookieY, 'cookie_treat');
            cookie.setDisplaySize(36, 26);
            cookie.setVelocityX(-this.speed);
            cookie.body.setAllowGravity(false);
        }
    }

    hitPuddle(puddle) {
        if (this.isInvulnerable || this.isGameOver) return;

        this.lives--;
        audio.playHurt();
        this.cameras.main.shake(200, 0.015);
        this.updateLivesHUD();

        puddle.destroy();

        if (this.lives <= 0) {
            this.endGame();
            return;
        }

        // Periodo de invulnerabilidad parpadeante
        this.isInvulnerable = true;
        this.tweens.add({
            targets: this.puppy,
            alpha: 0.35,
            duration: 100,
            yoyo: true,
            repeat: 5,
            onComplete: () => {
                this.puppy.alpha = 1;
                this.isInvulnerable = false;
            }
        });
    }

    collectCookie(cookie) {
        if (this.isGameOver) return;

        audio.playCollectCookie();
        this.score += 25;
        this.hudScore.setText(`Puntos: ${this.score}`);

        // Destello visual
        this.puppy.playSparkles();

        const floatText = this.add.text(cookie.x, cookie.y, '+25', {
            fontSize: '18px',
            fontFamily: 'Comic Sans MS, sans-serif',
            color: '#ffd125',
            stroke: '#2d3436',
            strokeThickness: 3
        }).setOrigin(0.5);

        this.tweens.add({
            targets: floatText,
            y: floatText.y - 30,
            alpha: 0,
            duration: 600,
            onComplete: () => floatText.destroy()
        });

        cookie.destroy();
    }

    updateLivesHUD() {
        const hearts = '❤️'.repeat(Math.max(0, this.lives)) + '🖤'.repeat(Math.max(0, 3 - this.lives));
        this.hudLives.setText(hearts);
    }

    update(time, delta) {
        if (this.isGameOver) return;

        // Desplazamiento de nubes en paralaje
        this.clouds.forEach(c => {
            c.x -= (this.speed * 0.001);
            if (c.x < -80) c.x = this.scale.width + 80;
        });

        // Limpieza de obstáculos fuera de pantalla
        this.obstacles.getChildren().forEach(p => {
            if (p.x < -100) p.destroy();
        });

        this.cookies.getChildren().forEach(c => {
            if (c.x < -100) c.destroy();
        });

        // Salto con teclado
        if (this.cursors && (Phaser.Input.Keyboard.JustDown(this.cursors.up) || Phaser.Input.Keyboard.JustDown(this.cursors.space))) {
            this.jump();
        }
    }

    endGame() {
        if (this.isGameOver) return;
        this.isGameOver = true;

        if (this.spawner) this.spawner.remove();
        if (this.scoreTimer) this.scoreTimer.remove();

        this.obstacles.setVelocityX(0);
        this.cookies.setVelocityX(0);

        audio.playFanfare();

        this.time.delayedCall(800, () => {
            if (window.showMinigameResults) {
                window.showMinigameResults('parkRunner', this.score);
            }
        });
    }
}
