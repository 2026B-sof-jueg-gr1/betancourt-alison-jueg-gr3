/**
 * AudioManager - Generador de audio procedural con Web Audio API
 * No requiere archivos externos .mp3/.wav (evita errores 404 y bloqueos de CORS en GitHub Pages e itch.io)
 */
class AudioManager {
    constructor() {
        this.ctx = null;
        this.isMuted = false;
        this.init();
    }

    init() {
        // Inicialización perezosa al primer gesto del usuario para cumplir con las políticas de autoplay
        const unlock = () => {
            if (!this.ctx) {
                const AudioCtx = window.AudioContext || window.webkitAudioContext;
                if (AudioCtx) {
                    this.ctx = new AudioCtx();
                }
            }
            if (this.ctx && this.ctx.state === 'suspended') {
                this.ctx.resume();
            }
            window.removeEventListener('click', unlock);
            window.removeEventListener('keydown', unlock);
            window.removeEventListener('touchstart', unlock);
        };

        window.addEventListener('click', unlock, { once: false });
        window.addEventListener('keydown', unlock, { once: false });
        window.addEventListener('touchstart', unlock, { once: false });
    }

    ensureContext() {
        if (!this.ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (AudioCtx) this.ctx = new AudioCtx();
        }
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
        return this.ctx;
    }

    playTone(freq, type = 'sine', duration = 0.1, gainVal = 0.15) {
        if (this.isMuted) return;
        const ctx = this.ensureContext();
        if (!ctx) return;

        try {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = type;
            osc.frequency.setValueAtTime(freq, ctx.currentTime);

            gain.gain.setValueAtTime(gainVal, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.start();
            osc.stop(ctx.currentTime + duration);
        } catch (e) {
            // Silencioso en caso de bloqueo de audio
        }
    }

    // Microinteracciones de audio
    playClick() {
        this.playTone(520, 'triangle', 0.06, 0.12);
    }

    playTypewriter() {
        // Clic sutil de máquina de escribir
        this.playTone(700 + Math.random() * 200, 'square', 0.03, 0.04);
    }

    playBark() {
        if (this.isMuted) return;
        const ctx = this.ensureContext();
        if (!ctx) return;

        try {
            // Sonido de ladrido alegre y agudo de perrita pequeña
            const now = ctx.currentTime;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = 'triangle';
            osc.frequency.setValueAtTime(320, now);
            osc.frequency.exponentialRampToValueAtTime(560, now + 0.08);
            osc.frequency.exponentialRampToValueAtTime(280, now + 0.18);

            gain.gain.setValueAtTime(0.2, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.start(now);
            osc.stop(now + 0.18);
        } catch (e) {}
    }

    playBubblePop() {
        if (this.isMuted) return;
        const ctx = this.ensureContext();
        if (!ctx) return;

        try {
            const now = ctx.currentTime;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(800, now);
            osc.frequency.exponentialRampToValueAtTime(1400, now + 0.07);

            gain.gain.setValueAtTime(0.18, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.start(now);
            osc.stop(now + 0.07);
        } catch (e) {}
    }

    playSparkle() {
        // Arpegio mágico ascendente
        const notes = [523.25, 659.25, 783.99, 1046.50]; // Do, Mi, Sol, Do
        notes.forEach((freq, idx) => {
            setTimeout(() => {
                this.playTone(freq, 'sine', 0.25, 0.1);
            }, idx * 75);
        });
    }

    playHeart() {
        this.playTone(440, 'sine', 0.18, 0.15);
        setTimeout(() => this.playTone(554.37, 'sine', 0.25, 0.15), 90);
    }

    playBallBounce() {
        this.playTone(180, 'sine', 0.12, 0.2);
    }

    playChime() {
        this.playTone(880, 'triangle', 0.4, 0.12);
        setTimeout(() => this.playTone(1174.66, 'triangle', 0.6, 0.1), 120);
    }
}

export const audio = new AudioManager();
