import * as Phaser from 'phaser';
import { Puppy } from '../Puppy.js';
import { gameState } from '../../core/GameState.js';
import { audio } from '../../core/AudioManager.js';

export class SleepScene extends Phaser.Scene {
    constructor() {
        super({ key: 'SleepScene' });
        this.isNight = false;
    }

    create() {
        const { width, height } = this.scale;
        this.isNight = false;

        // Fondo habitación nocturna
        const bg = this.add.graphics();
        bg.fillGradientStyle(0x1e272e, 0x1e272e, 0x2d3436, 0x2d3436, 1);
        bg.fillRect(0, 0, width, height);

        const winX = width / 2;
        const winY = 120;
        const winRadius = 75;

        const winBg = this.add.graphics();
        winBg.fillStyle(0x0a1128, 1);
        winBg.fillCircle(winX, winY, winRadius);

        // Luna creciente brillante
        const moon = this.add.graphics();
        moon.fillStyle(0xf5cd79, 1);
        moon.fillCircle(winX + 25, winY - 20, 24);
        moon.fillStyle(0x0a1128, 1);
        moon.fillCircle(winX + 16, winY - 24, 22);

        winBg.lineStyle(4, 0xced6e0, 0.85);
        winBg.strokeCircle(winX, winY, winRadius);

        // Estrellas parpadeantes
        for (let i = 0; i < 12; i++) {
            const angle = Phaser.Math.FloatBetween(0, Math.PI * 2);
            const dist = Phaser.Math.Between(10, winRadius - 15);
            const sx = winX + Math.cos(angle) * dist;
            const sy = winY + Math.sin(angle) * dist;
            const star = this.add.circle(sx, sy, Phaser.Math.FloatBetween(1, 2.5), 0xffffff, 0.9);

            this.tweens.add({
                targets: star,
                alpha: 0.2,
                duration: Phaser.Math.Between(800, 1600),
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut'
            });
        }

        // Cama / Cojín suave
        const bed = this.add.graphics();
        bed.fillStyle(0x57606f, 1);
        bed.fillRoundedRect(winX - 110, height - 115, 220, 55, 25);
        bed.fillStyle(0xffa801, 0.85);
        bed.fillRoundedRect(winX - 95, height - 105, 190, 35, 16);

        // Perrita durmiendo
        this.puppy = new Puppy(this, winX, height - 95, true);

        // Overlay de penumbra
        this.nightOverlay = this.add.graphics();
        this.nightOverlay.fillStyle(0x000000, 0.45);
        this.nightOverlay.fillRect(0, 0, width, height);
        this.nightOverlay.setAlpha(0);

        window.activePhaserScene = this;
    }

    startSleep() {
        this.isNight = true;
        gameState.isSleeping = true;
        audio.playChime();

        this.tweens.add({
            targets: this.nightOverlay,
            alpha: 0.55,
            duration: 800
        });

        this.puppy.setPoseSleeping(true);

        this.zzzTimer = this.time.addEvent({
            delay: 1100,
            callback: () => this.spawnZzz(),
            loop: true
        });
    }

    wakeUp() {
        this.isNight = false;
        gameState.isSleeping = false;
        audio.playChime();

        if (this.zzzTimer) {
            this.zzzTimer.remove();
            this.zzzTimer = null;
        }

        this.tweens.add({
            targets: this.nightOverlay,
            alpha: 0,
            duration: 600
        });

        this.puppy.setPoseSleeping(false);
        this.puppy.pet();
    }

    spawnZzz() {
        if (!this.isNight) return;
        const z = this.add.image(this.puppy.x + 25, this.puppy.y - 25, 'zzz');
        z.setScale(0.5);
        z.setAlpha(0.85);

        this.tweens.add({
            targets: z,
            y: z.y - Phaser.Math.Between(60, 110),
            x: z.x + Phaser.Math.Between(20, 50),
            scale: 1,
            alpha: 0,
            duration: 2200,
            ease: 'Sine.easeOut',
            onComplete: () => z.destroy()
        });
    }

    updateAccessories() {
        if (this.puppy) this.puppy.updateAccessories();
    }
}
