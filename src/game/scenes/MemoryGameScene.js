import * as Phaser from 'phaser';
import { Puppy } from '../Puppy.js';
import { audio } from '../../core/AudioManager.js';

/**
 * MemoryGameScene - Minijuego 2: "Huellitas de Memoria"
 * Simon Says musical con 4 huellitas pastel y Web Audio API
 */
export class MemoryGameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MemoryGameScene' });
    }

    create() {
        const { width, height } = this.scale;

        this.sequence = [];
        this.playerStep = 0;
        this.round = 0;
        this.score = 0;
        this.isInputBlocked = true;
        this.isGameOver = false;

        // 1. Fondo suave lila y crema pastel
        const bg = this.add.graphics();
        bg.fillGradientStyle(0xddd2f5, 0xddd2f5, 0xfff3dc, 0xfff3dc, 1);
        bg.fillRect(0, 0, width, height);

        // Patrón de estrellitas de fondo
        for (let i = 0; i < 20; i++) {
            this.add.circle(
                Phaser.Math.Between(20, width - 20),
                Phaser.Math.Between(20, height - 20),
                Phaser.Math.FloatBetween(1.5, 3),
                0xffffff,
                0.6
            );
        }

        // 2. Perrita observadora y cantante en la parte superior
        this.puppy = new Puppy(this, width / 2, 115);

        // 3. Tablero de 4 Huellitas Pastel (Cuadrícula 2x2)
        this.paws = [];
        const pawData = [
            { key: 'paw_pink', x: width / 2 - 75, y: height / 2 + 35, noteIdx: 0, color: 0xff85a2 },
            { key: 'paw_mint', x: width / 2 + 75, y: height / 2 + 35, noteIdx: 1, color: 0x55efc4 },
            { key: 'paw_lavender', x: width / 2 - 75, y: height / 2 + 160, noteIdx: 2, color: 0xa29bfe },
            { key: 'paw_yellow', x: width / 2 + 75, y: height / 2 + 160, noteIdx: 3, color: 0xfdcb6e }
        ];

        pawData.forEach((data, index) => {
            const paw = this.add.image(data.x, data.y, data.key);
            paw.setDisplaySize(110, 110);
            paw.setInteractive({ useHandCursor: true });
            paw.noteIdx = data.noteIdx;
            paw.color = data.color;

            // Halo de luz para cuando se activa
            const glow = this.add.circle(data.x, data.y, 62, data.color, 0.45).setVisible(false);
            paw.glow = glow;

            paw.on('pointerdown', () => {
                if (this.isInputBlocked || this.isGameOver) return;
                this.handlePlayerInput(index);
            });

            this.paws.push(paw);
        });

        // 4. HUD
        this.hudRound = this.add.text(20, 16, 'Ronda: 1', {
            fontSize: '18px',
            fontFamily: 'Comic Sans MS, sans-serif',
            color: '#2d3436',
            backgroundColor: '#ffffffcc',
            padding: { x: 10, y: 5 }
        });

        this.hudStatus = this.add.text(width / 2, 16, '🎶 Atenta...', {
            fontSize: '18px',
            fontFamily: 'Comic Sans MS, sans-serif',
            color: '#6c5ce7',
            backgroundColor: '#ffffffcc',
            padding: { x: 10, y: 5 }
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

        window.activePhaserScene = this;

        // Limpieza de ciclo de vida al salir del minijuego
        this.events.once('shutdown', () => {
            if (this.puppy) {
                this.puppy.destroy();
                this.puppy = null;
            }
            if (window.activePhaserScene === this) {
                window.activePhaserScene = null;
            }
        });

        // Comenzar primera ronda
        this.time.delayedCall(1000, () => this.nextRound());
    }

    nextRound() {
        if (this.isGameOver) return;
        this.round++;
        this.score = this.round - 1;
        this.hudRound.setText(`Ronda: ${this.round}`);
        this.hudStatus.setText('🎶 Escucha y observa...');
        this.isInputBlocked = true;
        this.playerStep = 0;

        // Agregar una nueva nota aleatoria a la secuencia
        const nextPaw = Phaser.Math.Between(0, 3);
        this.sequence.push(nextPaw);

        // Reproducir la secuencia con ritmo agradable
        this.time.delayedCall(500, () => {
            this.playSequence(0);
        });
    }

    playSequence(index) {
        if (this.isGameOver) return;

        if (index >= this.sequence.length) {
            // Fin de la secuencia -> Turno del jugador
            this.time.delayedCall(300, () => {
                this.isInputBlocked = false;
                this.hudStatus.setText('🐾 ¡Tu turno!');
                audio.playClick();
            });
            return;
        }

        const pawIndex = this.sequence[index];
        this.highlightPaw(pawIndex, () => {
            this.time.delayedCall(220, () => {
                this.playSequence(index + 1);
            });
        });
    }

    highlightPaw(index, onComplete) {
        const paw = this.paws[index];
        if (!paw) return;

        audio.playMemoryNote(paw.noteIdx);
        paw.glow.setVisible(true);

        this.tweens.add({
            targets: paw,
            scale: 1.18,
            duration: 160,
            yoyo: true,
            ease: 'Quad.easeOut',
            onComplete: () => {
                paw.glow.setVisible(false);
                if (typeof onComplete === 'function') onComplete();
            }
        });

        // La perrita ladra o salta sutilmente al ritmo
        if (this.puppy) {
            this.puppy.earVelocityLeft += 10;
            this.puppy.earVelocityRight -= 10;
        }
    }

    handlePlayerInput(pawIndex) {
        const expectedPaw = this.sequence[this.playerStep];

        // Animar la huellita pulsada
        this.highlightPaw(pawIndex);

        if (pawIndex === expectedPaw) {
            this.playerStep++;

            // ¿Completó toda la secuencia de la ronda?
            if (this.playerStep >= this.sequence.length) {
                this.isInputBlocked = true;
                this.hudStatus.setText('✨ ¡Excelente!');
                audio.playCombo();
                this.puppy.playSparkles();

                this.time.delayedCall(800, () => {
                    this.nextRound();
                });
            }
        } else {
            // Error en la secuencia
            this.handleFail();
        }
    }

    handleFail() {
        this.isGameOver = true;
        this.isInputBlocked = true;
        this.hudStatus.setText('❌ ¡Oh no!');
        audio.playMemoryFail();

        // Animación de fallo en el tablero
        this.cameras.main.shake(300, 0.015);
        this.puppy.setExpression('shy');

        this.time.delayedCall(1200, () => {
            if (window.showMinigameResults) {
                window.showMinigameResults('memoryPaws', this.score);
            }
        });
    }
}
