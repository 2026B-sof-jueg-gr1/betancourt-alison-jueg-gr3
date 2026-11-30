/**
 * AudioManager - Motor de audio procedural avanzado con Web Audio API
 * Genera efectos sonoros tiernos y música ambiental relajante sin dependencias de archivos externos.
 * Totalmente compatible con políticas de autoplay en navegadores modernos, GitHub Pages e itch.io.
 */

class AudioManager {
    constructor() {
        this.ctx = null;
        this.isMuted = false;
        this.isBgmPlaying = false;
        this.bgmTimer = null;
        this.bgmStep = 0;
        this.masterGain = null;
        this.bgmGain = null;

        // Recuperar preferencia de silencio previa
        try {
            const savedMute = localStorage.getItem('miPerritoMuted');
            if (savedMute !== null) {
                this.isMuted = savedMute === 'true';
            }
        } catch (e) {}

        this.init();
    }

    init() {
        const unlock = () => {
            this.ensureContext();
            if (this.ctx && this.ctx.state === 'suspended') {
                this.ctx.resume();
            }
            // Iniciar música ambiental suave si no está silenciado
            if (!this.isMuted && !this.isBgmPlaying) {
                this.startBGM();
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
            if (AudioCtx) {
                this.ctx = new AudioCtx();
                this.masterGain = this.ctx.createGain();
                this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 1, this.ctx.currentTime);
                this.masterGain.connect(this.ctx.destination);

                this.bgmGain = this.ctx.createGain();
                this.bgmGain.gain.setValueAtTime(0.045, this.ctx.currentTime);
                this.bgmGain.connect(this.masterGain);
            }
        }
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
        return this.ctx;
    }

    toggleMute() {
        this.isMuted = !this.isMuted;
        try {
            localStorage.setItem('miPerritoMuted', String(this.isMuted));
        } catch (e) {}

        if (this.ctx && this.masterGain) {
            const now = this.ctx.currentTime;
            this.masterGain.gain.cancelScheduledValues(now);
            this.masterGain.gain.linearRampToValueAtTime(this.isMuted ? 0 : 1, now + 0.1);
        }

        if (!this.isMuted && !this.isBgmPlaying) {
            this.startBGM();
        }

        return this.isMuted;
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
            gain.connect(this.masterGain || ctx.destination);

            osc.start();
            osc.stop(ctx.currentTime + duration);
        } catch (e) {}
    }

    // Clics y botones de UI con calidez suave
    playClick() {
        this.playTone(520, 'triangle', 0.05, 0.1);
    }

    playTypewriter() {
        this.playTone(650 + Math.random() * 180, 'sine', 0.025, 0.035);
    }

    // Ladrido alegre y dulce de cachorrita
    playBark() {
        if (this.isMuted) return;
        const ctx = this.ensureContext();
        if (!ctx) return;

        try {
            const now = ctx.currentTime;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = 'triangle';
            osc.frequency.setValueAtTime(340, now);
            osc.frequency.exponentialRampToValueAtTime(620, now + 0.07);
            osc.frequency.exponentialRampToValueAtTime(310, now + 0.17);

            gain.gain.setValueAtTime(0.22, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);

            osc.connect(gain);
            gain.connect(this.masterGain || ctx.destination);

            osc.start(now);
            osc.stop(now + 0.17);
        } catch (e) {}
    }

    // Caricias táctiles: ronroneo tierno y armónico dulce
    playPet() {
        if (this.isMuted) return;
        const ctx = this.ensureContext();
        if (!ctx) return;

        try {
            const now = ctx.currentTime;
            // Tonos pentatónicos armónicos
            const notes = [523.25, 659.25, 783.99]; // C5, E5, G5
            const note = notes[Math.floor(Math.random() * notes.length)];

            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(note, now);
            osc.frequency.exponentialRampToValueAtTime(note * 1.15, now + 0.18);

            gain.gain.setValueAtTime(0.08, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

            osc.connect(gain);
            gain.connect(this.masterGain || ctx.destination);

            osc.start(now);
            osc.stop(now + 0.22);
        } catch (e) {}
    }

    // Burbujas de jabón y baño
    playBubblePop() {
        if (this.isMuted) return;
        const ctx = this.ensureContext();
        if (!ctx) return;

        try {
            const now = ctx.currentTime;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            const freq = 750 + Math.random() * 300;
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now);
            osc.frequency.exponentialRampToValueAtTime(freq * 1.8, now + 0.06);

            gain.gain.setValueAtTime(0.16, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

            osc.connect(gain);
            gain.connect(this.masterGain || ctx.destination);

            osc.start(now);
            osc.stop(now + 0.06);
        } catch (e) {}
    }

    // Sacudida de agua tras el baño (shake & splash)
    playShake() {
        if (this.isMuted) return;
        const ctx = this.ensureContext();
        if (!ctx) return;

        try {
            for (let i = 0; i < 4; i++) {
                setTimeout(() => {
                    const now = ctx.currentTime;
                    const osc = ctx.createOscillator();
                    const gain = ctx.createGain();

                    osc.type = 'triangle';
                    osc.frequency.setValueAtTime(400 + Math.random() * 200, now);
                    gain.gain.setValueAtTime(0.12, now);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

                    osc.connect(gain);
                    gain.connect(this.masterGain || ctx.destination);
                    osc.start(now);
                    osc.stop(now + 0.08);
                }, i * 70);
            }
        } catch (e) {}
    }

    // Comida / Galleta premio (masticado tierno "crunch nom nom")
    playTreat() {
        if (this.isMuted) return;
        const ctx = this.ensureContext();
        if (!ctx) return;

        try {
            // Primer mordisco crujiente
            this.playTone(380, 'square', 0.04, 0.08);
            setTimeout(() => {
                // Segundo mordisco más agudo y alegre
                this.playTone(560, 'triangle', 0.06, 0.1);
                setTimeout(() => {
                    this.playTone(880, 'sine', 0.15, 0.12); // Tono de satisfacción
                }, 80);
            }, 100);
        } catch (e) {}
    }

    // Sello oficial de vacunas: impacto firme de sello + campana de logro
    playStamp() {
        if (this.isMuted) return;
        const ctx = this.ensureContext();
        if (!ctx) return;

        try {
            const now = ctx.currentTime;
            // 1. Impacto seco (Thud de sello sobre papel)
            const oscThud = ctx.createOscillator();
            const gainThud = ctx.createGain();
            oscThud.type = 'triangle';
            oscThud.frequency.setValueAtTime(120, now);
            oscThud.frequency.exponentialRampToValueAtTime(45, now + 0.12);
            gainThud.gain.setValueAtTime(0.35, now);
            gainThud.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
            oscThud.connect(gainThud);
            gainThud.connect(this.masterGain || ctx.destination);
            oscThud.start(now);
            oscThud.stop(now + 0.12);

            // 2. Campanita de certificación médica
            setTimeout(() => {
                this.playTone(1046.50, 'sine', 0.35, 0.18); // C6
                setTimeout(() => {
                    this.playTone(1318.51, 'sine', 0.45, 0.15); // E6
                }, 90);
            }, 80);
        } catch (e) {}
    }

    playSparkle() {
        const notes = [523.25, 659.25, 783.99, 1046.50];
        notes.forEach((freq, idx) => {
            setTimeout(() => {
                this.playTone(freq, 'sine', 0.22, 0.09);
            }, idx * 75);
        });
    }

    playHeart() {
        this.playTone(440, 'sine', 0.16, 0.12);
        setTimeout(() => this.playTone(554.37, 'sine', 0.22, 0.12), 90);
    }

    playBallBounce() {
        this.playTone(190, 'sine', 0.12, 0.2);
    }

    playChime() {
        this.playTone(880, 'triangle', 0.35, 0.1);
        setTimeout(() => this.playTone(1174.66, 'triangle', 0.5, 0.08), 110);
    }

    // =========================================================================
    // EFECTOS PARA MINIJUEGOS (MEMORIA, RUNNER, ATRAPA LA PELOTA)
    // =========================================================================
    playMemoryNote(index) {
        if (this.isMuted) return;
        const notes = [523.25, 659.25, 783.99, 1046.50]; // Do5, Mi5, Sol5, Do6
        const freq = notes[index] || 523.25;
        this.playTone(freq, 'sine', 0.28, 0.18);
    }

    playMemoryFail() {
        if (this.isMuted) return;
        this.playTone(260, 'triangle', 0.15, 0.15);
        setTimeout(() => this.playTone(190, 'triangle', 0.25, 0.15), 120);
    }

    playJump() {
        if (this.isMuted) return;
        const ctx = this.ensureContext();
        if (!ctx) return;
        try {
            const now = ctx.currentTime;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(260, now);
            osc.frequency.exponentialRampToValueAtTime(560, now + 0.12);
            gain.gain.setValueAtTime(0.14, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
            osc.connect(gain);
            gain.connect(this.masterGain || ctx.destination);
            osc.start(now);
            osc.stop(now + 0.12);
        } catch (e) {}
    }

    playHurt() {
        if (this.isMuted) return;
        this.playTone(200, 'sawtooth', 0.1, 0.08);
        setTimeout(() => this.playTone(150, 'triangle', 0.16, 0.1), 70);
    }

    playCollectCookie() {
        if (this.isMuted) return;
        this.playTone(880, 'sine', 0.1, 0.14);
        setTimeout(() => this.playTone(1318.51, 'sine', 0.18, 0.12), 70);
    }

    playCombo() {
        if (this.isMuted) return;
        this.playTone(659.25, 'sine', 0.08, 0.12);
        setTimeout(() => this.playTone(987.77, 'sine', 0.14, 0.14), 60);
    }

    playFanfare() {
        if (this.isMuted) return;
        const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51];
        notes.forEach((f, i) => {
            setTimeout(() => this.playTone(f, 'triangle', 0.22, 0.12), i * 80);
        });
    }

    // =========================================================================
    // MÚSICA AMBIENTAL PROCEDURAL (BGM COZY LOFI)
    // =========================================================================
    startBGM() {
        if (this.isBgmPlaying || this.isMuted) return;
        const ctx = this.ensureContext();
        if (!ctx) return;

        this.isBgmPlaying = true;
        this.bgmStep = 0;

        // Escala pentatónica acogedora: Do mayor (C4, D4, E4, G4, A4, C5, E5)
        const melodyNotes = [
            261.63, 329.63, 392.00, 523.25,
            392.00, 329.63, 440.00, 392.00,
            261.63, 392.00, 329.63, 293.66,
            329.63, 392.00, 523.25, 659.25
        ];

        const chords = [
            [261.63, 329.63, 392.00], // C maj
            [220.00, 261.63, 329.63], // A min
            [174.61, 261.63, 349.23], // F maj
            [196.00, 246.94, 293.66]  // G maj
        ];

        this.bgmTimer = setInterval(() => {
            if (!this.isBgmPlaying || this.isMuted) return;

            const now = ctx.currentTime;
            const noteFreq = melodyNotes[this.bgmStep % melodyNotes.length];

            // Tocar nota melódica con envolvente muy suave
            try {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();

                osc.type = 'sine';
                osc.frequency.setValueAtTime(noteFreq, now);

                gain.gain.setValueAtTime(0.0001, now);
                gain.gain.linearRampToValueAtTime(0.025, now + 0.1);
                gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);

                osc.connect(gain);
                gain.connect(this.bgmGain || this.masterGain || ctx.destination);

                osc.start(now);
                osc.stop(now + 0.85);

                // Tocar acorde de fondo en el primer paso de cada compás
                if (this.bgmStep % 4 === 0) {
                    const chord = chords[Math.floor((this.bgmStep / 4) % chords.length)];
                    chord.forEach((cFreq) => {
                        const cOsc = ctx.createOscillator();
                        const cGain = ctx.createGain();
                        cOsc.type = 'triangle';
                        cOsc.frequency.setValueAtTime(cFreq * 0.5, now); // Bajo cálido
                        cGain.gain.setValueAtTime(0.0001, now);
                        cGain.gain.linearRampToValueAtTime(0.012, now + 0.3);
                        cGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);
                        cOsc.connect(cGain);
                        cGain.connect(this.bgmGain || this.masterGain || ctx.destination);
                        cOsc.start(now);
                        cOsc.stop(now + 2.2);
                    });
                }
            } catch (e) {}

            this.bgmStep++;
        }, 900); // Tempo lento y relajante (~66 BPM)
    }

    stopBGM() {
        this.isBgmPlaying = false;
        if (this.bgmTimer) {
            clearInterval(this.bgmTimer);
            this.bgmTimer = null;
        }
    }
}

export const audio = new AudioManager();
