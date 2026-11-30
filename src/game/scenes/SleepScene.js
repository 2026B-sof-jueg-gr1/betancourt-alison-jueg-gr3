import * as Phaser from 'phaser';
import { Puppy } from '../Puppy.js';
import { gameState } from '../../core/GameState.js';
import { audio } from '../../core/AudioManager.js';

export class SleepScene extends Phaser.Scene {
    constructor() {
        super({ key: 'SleepScene' });
        this.isNight = false;
        this.fireflies = [];
    }

    create() {
        const { width, height } = this.scale;
        this.isNight = false;

        // 1. Fondo de habitación nocturna en penumbra cálida
        const bg = this.add.graphics();
        bg.fillGradientStyle(0x1e272e, 0x1e272e, 0x2d3436, 0x2d3436, 1);
        bg.fillRect(0, 0, width, height);

        const winX = width / 2;
        const winY = 120;
        const winRadius = 78;

        const winBg = this.add.graphics();
        winBg.fillStyle(0x0a1128, 1);
        winBg.fillCircle(winX, winY, winRadius);

        // Luna creciente brillante con halo dorado suave
        const moonHalo = this.add.circle(winX + 22, winY - 20, 32, 0xffe7a3, 0.18);
        this.tweens.add({
            targets: moonHalo,
            scale: 1.15,
            alpha: 0.28,
            duration: 2000,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        const moon = this.add.graphics();
        moon.fillStyle(0xf5cd79, 1);
        moon.fillCircle(winX + 25, winY - 20, 24);
        moon.fillStyle(0x0a1128, 1);
        moon.fillCircle(winX + 16, winY - 24, 22);

        winBg.lineStyle(4, 0xced6e0, 0.85);
        winBg.strokeCircle(winX, winY, winRadius);

        // Estrellas titilantes en la ventana
        for (let i = 0; i < 14; i++) {
            const angle = Phaser.Math.FloatBetween(0, Math.PI * 2);
            const dist = Phaser.Math.Between(10, winRadius - 15);
            const sx = winX + Math.cos(angle) * dist;
            const sy = winY + Math.sin(angle) * dist;
            const star = this.add.circle(sx, sy, Phaser.Math.FloatBetween(1, 2.5), 0xffffff, 0.9);

            this.tweens.add({
                targets: star,
                alpha: 0.15,
                duration: Phaser.Math.Between(800, 1600),
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut'
            });
        }

        // 2. Luciérnagas ambientales titilantes en la habitación
        this.fireflies = [];
        for (let i = 0; i < 10; i++) {
            const fly = this.add.circle(
                Phaser.Math.Between(40, width - 40),
                Phaser.Math.Between(180, height - 100),
                2,
                0xa8ff78,
                0.8
            );
            fly.baseX = fly.x;
            fly.baseY = fly.y;
            this.fireflies.push(fly);

            this.tweens.add({
                targets: fly,
                alpha: 0.1,
                duration: Phaser.Math.Between(900, 1800),
                yoyo: true,
                repeat: -1
            });
        }

        // 3. Cama / Cojín suave y cobijita
        const bed = this.add.graphics();
        bed.fillStyle(0x57606f, 1);
        bed.fillRoundedRect(winX - 110, height - 115, 220, 55, 25);
        bed.fillStyle(0xffa801, 0.85);
        bed.fillRoundedRect(winX - 95, height - 105, 190, 35, 16);

        // Perrita durmiendo
        this.puppy = new Puppy(this, winX, height - 95, true);

        // Cobijita acogedora cubriéndola suavemente
        this.blanket = this.add.graphics();
        this.blanket.fillStyle(0xf8c8dc, 0.92);
        this.blanket.fillRoundedRect(winX - 55, height - 85, 110, 38, 14);
        this.blanket.lineStyle(2, 0xffb6c1, 0.8);
        this.blanket.strokeRoundedRect(winX - 55, height - 85, 110, 38, 14);

        // Overlay de penumbra
        this.nightOverlay = this.add.graphics();
        this.nightOverlay.fillStyle(0x000000, 0.5);
        this.nightOverlay.fillRect(0, 0, width, height);
        this.nightOverlay.setAlpha(0);

        window.activePhaserScene = this;
    }

    update(time, delta) {
        // Movimiento flotante de luciérnagas
        this.fireflies.forEach((fly, i) => {
            fly.x = fly.baseX + Math.sin(time * 0.0015 + i) * 15;
            fly.y = fly.baseY + Math.cos(time * 0.0012 + i) * 10;
        });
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
        if (gameState.hasPajamaEquipped()) {
            this.puppy.playSparkles();
        }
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
