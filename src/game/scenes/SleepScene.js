import * as Phaser from 'phaser';
import { Puppy } from '../Puppy.js';
import { gameState } from '../../core/GameState.js';
import { audio } from '../../core/AudioManager.js';

/**
 * SleepScene - Dormitorio con Estados Reales (Despierta -> Dormida)
 * - Al entrar: habitación en luz cálida de atardecer/lámpara encendida y perrita DESPIERTA con ojos abiertos.
 * - Al pulsar "Acurrucar y Dormir": transición suave a noche, ojos cerrados con Zzz y llenado progresivo segundo a segundo.
 * - Al llegar al 100% o despertar: amanecer cálido, ojos abiertos felices y resumen del nuevo día.
 */
export class SleepScene extends Phaser.Scene {
    constructor() {
        super({ key: 'SleepScene' });
        this.isNight = false;
        this.fireflies = [];
        this.energyTimer = null;
        this.zzzTimer = null;
    }

    create() {
        const { width, height } = this.scale;
        this.isNight = false;

        // 1. Fondo de habitación: Luz cálida de atardecer / lámpara encendida
        const bg = this.add.graphics();
        bg.fillGradientStyle(0xfff3dc, 0xfff3dc, 0xfce4d6, 0xfce4d6, 1);
        bg.fillRect(0, 0, width, height);

        // Suelo de madera cálida
        bg.fillStyle(0xd5a176, 1);
        bg.fillRect(0, height - 140, width, 140);
        bg.lineStyle(2, 0xb88863, 0.4);
        for (let y = height - 140; y < height; y += 26) {
            bg.lineBetween(0, y, width, y);
        }

        const winX = width / 2;
        const winY = 120;
        const winRadius = 78;

        // Ventana circular con cielo de atardecer / anochecer suave
        const winBg = this.add.graphics();
        winBg.fillStyle(0x2c3e50, 1);
        winBg.fillCircle(winX, winY, winRadius);

        // Luna creciente suave
        this.moonHalo = this.add.circle(winX + 22, winY - 20, 30, 0xffe7a3, 0.22);
        this.tweens.add({
            targets: this.moonHalo,
            scale: 1.18,
            alpha: 0.32,
            duration: 2200,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        const moon = this.add.graphics();
        moon.fillStyle(0xf5cd79, 1);
        moon.fillCircle(winX + 25, winY - 20, 24);
        moon.fillStyle(0x2c3e50, 1);
        moon.fillCircle(winX + 16, winY - 24, 22);

        winBg.lineStyle(4, 0xffffff, 0.9);
        winBg.strokeCircle(winX, winY, winRadius);

        // Estrellitas titilantes
        for (let i = 0; i < 12; i++) {
            const angle = Phaser.Math.FloatBetween(0, Math.PI * 2);
            const dist = Phaser.Math.Between(10, winRadius - 15);
            const sx = winX + Math.cos(angle) * dist;
            const sy = winY + Math.sin(angle) * dist;
            const star = this.add.circle(sx, sy, Phaser.Math.FloatBetween(1, 2.4), 0xffffff, 0.85);

            this.tweens.add({
                targets: star,
                alpha: 0.2,
                duration: Phaser.Math.Between(900, 1700),
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut'
            });
        }

        // 2. Mesita de noche con lámpara encendida (Luz cálida inicial)
        const lampX = winX + 125;
        const lampY = height - 165;

        // Halo de luz cálida de la lámpara
        this.lampGlow = this.add.circle(lampX, lampY - 10, 85, 0xffeaa7, 0.42);
        this.tweens.add({
            targets: this.lampGlow,
            scale: 1.08,
            alpha: 0.48,
            duration: 2500,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        // Gráficos de la lámpara
        const lamp = this.add.graphics();
        lamp.fillStyle(0x795548, 1); // Mesita
        lamp.fillRect(lampX - 16, lampY, 32, 25);
        lamp.fillStyle(0xfbc531, 1); // Base lámpara
        lamp.fillCircle(lampX, lampY - 4, 8);
        lamp.fillStyle(0xffffff, 1); // Pantalla lámpara
        lamp.beginPath();
        lamp.moveTo(lampX - 15, lampY - 12);
        lamp.lineTo(lampX + 15, lampY - 12);
        lamp.lineTo(lampX + 9, lampY - 28);
        lamp.lineTo(lampX - 9, lampY - 28);
        lamp.closePath();
        lamp.fill();

        // 3. Camita suave con cobijita elevada para total visibilidad
        const bed = this.add.graphics();
        bed.fillStyle(0x57606f, 1);
        bed.fillRoundedRect(winX - 130, height - 155, 260, 65, 28);
        bed.fillStyle(0xffa801, 0.85);
        bed.fillRoundedRect(winX - 110, height - 145, 220, 45, 20);

        // 4. Perrita en la camita: Inicialmente DESPIERTA con ojos abiertos (isSleeping = false)
        this.puppy = new Puppy(this, winX, height - 130, false);

        // Cobijita acogedora cubriéndola suavemente
        this.blanket = this.add.graphics();
        this.blanket.fillStyle(0xf8c8dc, 0.94);
        this.blanket.fillRoundedRect(winX - 70, height - 120, 140, 48, 16);
        this.blanket.lineStyle(2, 0xffb6c1, 0.85);
        this.blanket.strokeRoundedRect(winX - 70, height - 120, 140, 48, 16);

        // 5. Overlay de penumbra nocturna (se activa SOLO al dormir)
        this.nightOverlay = this.add.graphics();
        this.nightOverlay.fillStyle(0x0a1128, 0.68);
        this.nightOverlay.fillRect(0, 0, width, height);
        this.nightOverlay.setAlpha(0);

        // 6. Luciérnagas flotantes
        this.fireflies = [];
        for (let i = 0; i < 8; i++) {
            const fly = this.add.circle(
                Phaser.Math.Between(40, width - 40),
                Phaser.Math.Between(180, height - 100),
                2,
                0xa8ff78,
                0
            );
            fly.baseX = fly.x;
            fly.baseY = fly.y;
            this.fireflies.push(fly);
        }

        window.activePhaserScene = this;

        // Limpieza de ciclo de vida al salir de la escena
        this.events.once('shutdown', () => {
            if (this.energyTimer) this.energyTimer.remove();
            if (this.zzzTimer) this.zzzTimer.remove();
            if (this.puppy) {
                this.puppy.destroy();
                this.puppy = null;
            }
            if (window.activePhaserScene === this) {
                window.activePhaserScene = null;
            }
        });

        this.onEnter();
    }

    onEnter() {
        const { width, height } = this.scale;
        window.activePhaserScene = this;
        const winX = width / 2;
        if (this.puppy && this.puppy.active) {
            this.puppy.setPosition(winX, height - 130);
            this.puppy.setVisible(true);
            this.puppy.setAlpha(1);
            this.puppy.angle = 0;
            this.puppy.isBusy = false;
            if (gameState.isSleeping) {
                this.puppy.setPoseSleeping(true);
            } else {
                this.puppy.setPoseSleeping(false);
            }
            this.puppy.updatePhysicalStates();
            this.puppy.updateAccessories();
        }
    }

    update(time, delta) {
        if (this.isNight) {
            this.fireflies.forEach((fly, i) => {
                fly.x = fly.baseX + Math.sin(time * 0.0015 + i) * 14;
                fly.y = fly.baseY + Math.cos(time * 0.0012 + i) * 8;
            });
        }
    }

    /**
     * Inicia el modo de dormir:
     * 1) Apaga suavemente la luz (overlay nocturno)
     * 2) La perrita cierra los ojos y se acurruca
     * 3) Llenado progresivo de Energía segundo a segundo en el HUD
     */
    startSleep() {
        if (this.isNight) return;
        this.isNight = true;
        gameState.isSleeping = true;
        audio.playChime();

        // 1. Apagar suavemente la luz
        this.tweens.add({
            targets: this.nightOverlay,
            alpha: 0.68,
            duration: 900
        });

        // Atenuar la lámpara de noche
        this.tweens.add({
            targets: this.lampGlow,
            alpha: 0.08,
            scale: 0.6,
            duration: 900
        });

        // Activar luciérnagas nocturnas
        this.fireflies.forEach(fly => {
            this.tweens.add({
                targets: fly,
                alpha: 0.8,
                duration: 1200
            });
        });

        // 2. La perrita recién aquí CIERRA LOS OJOS y se acurruca
        this.puppy.setPoseSleeping(true);

        // 3. Emisión de burbujas "Zzz"
        this.zzzTimer = this.time.addEvent({
            delay: 1100,
            callback: () => this.spawnZzz(),
            loop: true
        });

        // 4. Llenado progresivo de Energía segundo a segundo (+8% a +10% cada 850ms)
        const stepEnergy = gameState.hasPajamaEquipped() ? 10 : 8;

        if (this.energyTimer) this.energyTimer.remove();
        this.energyTimer = this.time.addEvent({
            delay: 850,
            callback: () => {
                const currentEnergy = gameState.data.energy || 0;
                if (currentEnergy < 100) {
                    gameState.updateStat('energy', stepEnergy);
                    const updated = Math.min(100, gameState.data.energy || 0);
                    const btnWake = document.getElementById('btn-wake');
                    if (btnWake && updated < 100) {
                        btnWake.textContent = `☀️ Despertar siesta (${updated}%)`;
                    }
                }

                // Si la barra llega al 100%, descanso completo alcanzado
                if ((gameState.data.energy || 0) >= 100) {
                    if (this.energyTimer) {
                        this.energyTimer.remove();
                        this.energyTimer = null;
                    }
                    const btnWake = document.getElementById('btn-wake');
                    if (btnWake) {
                        btnWake.textContent = '☀️ ¡Descanso al 100%! Despertar con alegría';
                    }
                    audio.playChime();
                    gameState.showMessage("⚡ ¡Energía al 100%! ¡Lista para despertar con alegría! ☀️");
                }
            },
            loop: true
        });
    }

    /**
     * Despierta a la perrita:
     * Vuelve la luz matutina, abre los ojos feliz y muestra resumen del nuevo día
     */
    wakeUp() {
        this.isNight = false;
        gameState.isSleeping = false;
        audio.playChime();

        const btnWake = document.getElementById('btn-wake');
        if (btnWake) {
            btnWake.textContent = '☀️ ¡Despertar con alegría!';
        }

        // Detener temporizadores de sueño
        if (this.energyTimer) {
            this.energyTimer.remove();
            this.energyTimer = null;
        }
        if (this.zzzTimer) {
            this.zzzTimer.remove();
            this.zzzTimer = null;
        }

        // Vuelve la luz cálida de la mañana
        this.tweens.add({
            targets: this.nightOverlay,
            alpha: 0,
            duration: 700
        });

        this.tweens.add({
            targets: this.lampGlow,
            alpha: 0.42,
            scale: 1,
            duration: 700
        });

        this.fireflies.forEach(fly => {
            this.tweens.add({
                targets: fly,
                alpha: 0,
                duration: 500
            });
        });

        // La perrita abre los ojos, feliz y con destellos
        this.puppy.setPoseSleeping(false);
        this.puppy.pet();
        this.puppy.playSparkles();
    }

    spawnZzz() {
        if (!this.isNight) return;
        const z = this.add.image(this.puppy.x + 25, this.puppy.y - 25, 'zzz');
        z.setScale(0.5);
        z.setAlpha(0.85);

        this.tweens.add({
            targets: z,
            y: z.y - Phaser.Math.Between(55, 100),
            x: z.x + Phaser.Math.Between(15, 45),
            scale: 0.95,
            alpha: 0,
            duration: 2000,
            ease: 'Sine.easeOut',
            onComplete: () => z.destroy()
        });
    }

    updateAccessories() {
        if (this.puppy) this.puppy.updateAccessories();
    }
}
