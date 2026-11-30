import { audio } from '../core/AudioManager.js';
import { gameState } from '../core/GameState.js';
import { modalQueue } from './ModalQueue.js';

export class PrologueModal {
    constructor() {
        this.currentStep = 0;
        this.isTyping = false;
        this.typewriterTimer = null;
        this.animationFrame = null;
        this.canvas = null;
        this.ctx = null;
        this.particles = [];
        this.onCompleteCallback = null;

        this.vignettes = [
            {
                title: "1. La Promesa a Pochis",
                text: "Hace un año, Pochis partió hacia las estrellas... Dejaste una promesa grabada en tu alma: jamás desampararías a un perrito que necesitara un hogar.",
                draw: (ctx, w, h, t) => this.drawVignette1(ctx, w, h, t)
            },
            {
                title: "2. El Giro del Destino",
                text: "Días antes de tu cumpleaños, mamá fue a la tienda del barrio. Una vecina buscaba con urgencia a alguien para una cachorrita que solo había conocido sobras, frío y soledad.",
                draw: (ctx, w, h, t) => this.drawVignette2(ctx, w, h, t)
            },
            {
                title: "3. El Primer Encuentro",
                text: "Bajaste las escaleras sin sospechar nada. En la sala, junto a tu hermano, había una diminuta bolita de pelos temblorosa... pero apenas te miró, su colita comenzó a moverse con timidez.",
                draw: (ctx, w, h, t) => this.drawVignette3(ctx, w, h, t)
            },
            {
                title: "4. El Vínculo y la Sanación",
                text: "Fue conexión a primera vista. Aún trae miedo y desconfianza, pero aquí comienza el camino para sanarla, cuidarla y convertirla en tu compañera de vida inseparable.",
                draw: (ctx, w, h, t) => this.drawVignette4(ctx, w, h, t)
            }
        ];
    }

    init() {
        this.container = document.getElementById('prologue-modal');
        this.canvas = document.getElementById('prologue-canvas');
        if (this.canvas) {
            this.ctx = this.canvas.getContext('2d');
        }

        this.btnNext = document.getElementById('prologue-btn-next');
        this.btnSkip = document.getElementById('prologue-btn-skip');
        this.textEl = document.getElementById('prologue-text');
        this.titleEl = document.getElementById('prologue-title');
        this.dotsContainer = document.getElementById('prologue-dots');

        if (this.btnNext) {
            this.btnNext.addEventListener('click', () => this.handleNext());
        }

        if (this.btnSkip) {
            this.btnSkip.addEventListener('click', () => this.close());
        }

        // Soporte de teclado (Espacio / Enter para avanzar, Escape para saltar)
        window.addEventListener('keydown', (e) => {
            if (!this.container || this.container.classList.contains('hidden')) return;

            if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                this.handleNext();
            } else if (e.key === 'Escape') {
                this.close();
            }
        });
    }

    open(onComplete) {
        this.onCompleteCallback = onComplete;
        modalQueue.enqueue(this, [onComplete]);
    }

    openDirect(onComplete) {
        this.onCompleteCallback = onComplete;
        this.currentStep = 0;
        if (!this.container) return;

        this.container.classList.remove('hidden');
        audio.playChime();

        this.renderDots();
        this.showStep(0);
        this.startCanvasLoop();
    }

    close() {
        if (this.typewriterTimer) clearInterval(this.typewriterTimer);
        if (this.animationFrame) cancelAnimationFrame(this.animationFrame);

        if (this.container) {
            this.container.classList.add('hidden');
        }

        audio.playClick();
        gameState.setPrologueSeen(true);
        modalQueue.notifyClosed(this);

        if (typeof this.onCompleteCallback === 'function') {
            this.onCompleteCallback();
        }
    }

    renderDots() {
        if (!this.dotsContainer) return;
        this.dotsContainer.innerHTML = '';
        this.vignettes.forEach((_, idx) => {
            const dot = document.createElement('span');
            dot.className = `prologue-dot ${idx === this.currentStep ? 'active' : ''}`;
            this.dotsContainer.appendChild(dot);
        });
    }

    showStep(idx) {
        this.currentStep = idx;
        const v = this.vignettes[idx];
        if (!v) {
            this.close();
            return;
        }

        this.renderDots();
        if (this.titleEl) this.titleEl.textContent = v.title;
        if (this.btnNext) {
            this.btnNext.textContent = (idx === this.vignettes.length - 1) ? "Comenzar historia ✨" : "Siguiente ➔";
        }

        // Reiniciar partículas según la viñeta
        this.initParticles(idx);

        // Efecto máquina de escribir suave
        this.typewriter(v.text);
    }

    typewriter(fullText) {
        if (this.typewriterTimer) clearInterval(this.typewriterTimer);
        if (!this.textEl) return;

        this.textEl.textContent = '';
        this.isTyping = true;
        let charIndex = 0;

        this.typewriterTimer = setInterval(() => {
            if (charIndex < fullText.length) {
                this.textEl.textContent += fullText.charAt(charIndex);
                if (charIndex % 3 === 0) audio.playTypewriter();
                charIndex++;
            } else {
                this.isTyping = false;
                clearInterval(this.typewriterTimer);
            }
        }, 28);
    }

    handleNext() {
        const v = this.vignettes[this.currentStep];
        if (this.isTyping && v) {
            // Si el usuario presiona "Siguiente" mientras escribe, completa el texto inmediatamente
            if (this.typewriterTimer) clearInterval(this.typewriterTimer);
            if (this.textEl) this.textEl.textContent = v.text;
            this.isTyping = false;
            audio.playClick();
        } else {
            // Avanza a la siguiente viñeta
            audio.playClick();
            if (this.currentStep < this.vignettes.length - 1) {
                this.showStep(this.currentStep + 1);
            } else {
                this.close();
            }
        }
    }

    initParticles(step) {
        this.particles = [];
        const count = step === 0 ? 35 : 20;
        for (let i = 0; i < count; i++) {
            this.particles.push({
                x: Math.random() * 400,
                y: Math.random() * 260,
                radius: Math.random() * 2.5 + 0.8,
                speedY: Math.random() * 0.4 + 0.1,
                alpha: Math.random() * 0.7 + 0.3,
                osc: Math.random() * Math.PI * 2
            });
        }
    }

    startCanvasLoop() {
        const render = (time) => {
            if (!this.container || this.container.classList.contains('hidden')) return;

            if (this.ctx && this.canvas) {
                const w = this.canvas.width = 400;
                const h = this.canvas.height = 260;
                const t = time * 0.002;

                const v = this.vignettes[this.currentStep];
                if (v && v.draw) {
                    v.draw(this.ctx, w, h, t);
                }
            }

            this.animationFrame = requestAnimationFrame(render);
        };

        this.animationFrame = requestAnimationFrame(render);
    }

    // Viñeta 1: Cielo estrellado con aureola celestial de Pochis
    drawVignette1(ctx, w, h, t) {
        const grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, '#1e272e');
        grad.addColorStop(1, '#2c3e50');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        // Estrellas titilantes
        this.particles.forEach((p, idx) => {
            p.y -= p.speedY;
            if (p.y < 0) p.y = h;
            const flicker = Math.sin(t * 3 + idx) * 0.3 + 0.7;
            ctx.fillStyle = `rgba(255, 235, 160, ${p.alpha * flicker})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();
        });

        // Aureola dorada de Pochis
        const haloX = w / 2;
        const haloY = h / 2 - 20;
        const glow = ctx.createRadialGradient(haloX, haloY, 10, haloX, haloY, 80);
        glow.addColorStop(0, 'rgba(255, 220, 120, 0.4)');
        glow.addColorStop(1, 'rgba(255, 220, 120, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(haloX, haloY, 80, 0, Math.PI * 2);
        ctx.fill();

        // Silueta adorable de Pochis en las estrellas
        ctx.fillStyle = '#fce8d5';
        ctx.beginPath();
        ctx.arc(haloX, haloY, 28, 0, Math.PI * 2); // cabeza
        ctx.fill();
        // orejitas
        ctx.beginPath();
        ctx.ellipse(haloX - 22, haloY, 8, 16, -0.2, 0, Math.PI * 2);
        ctx.ellipse(haloX + 22, haloY, 8, 16, 0.2, 0, Math.PI * 2);
        ctx.fill();
        // aureola
        ctx.strokeStyle = '#ffd700';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(haloX, haloY - 34, 22, 6, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Huellita brillante en el pecho
        ctx.fillStyle = '#ff7675';
        ctx.font = '16px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('🐾✨', haloX, haloY + 45);
    }

    /**
     * Componente / Renderer unificado de la perrita Chibi 2.5D (coherente con el gameplay)
     */
    drawChibiPuppy(ctx, x, y, scale = 1, opts = {}) {
        const {
            isScared = false,
            isDirty = false,
            isHappy = true,
            tailWag = 0,
            shiver = 0,
            jump = 0
        } = opts;

        ctx.save();
        ctx.translate(x + shiver, y - jump);
        ctx.scale(scale, scale);

        // 1. Sombra de oclusión ambiental
        const shadowGrad = ctx.createRadialGradient(0, 48, 4, 0, 48, 40);
        shadowGrad.addColorStop(0, 'rgba(40, 30, 25, 0.32)');
        shadowGrad.addColorStop(0.7, 'rgba(60, 45, 35, 0.1)');
        shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = shadowGrad;
        ctx.beginPath();
        ctx.ellipse(0, 48, 38, 10, 0, 0, Math.PI * 2);
        ctx.fill();

        // 2. Colita plumosa articulada (fotos reales)
        ctx.save();
        ctx.translate(-22, 22);
        ctx.rotate(tailWag * 0.05);
        ctx.fillStyle = isDirty ? '#c5ad86' : '#eedab8';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(-18, -12, -24, -28);
        ctx.quadraticCurveTo(-10, -22, 4, -4);
        ctx.closePath();
        ctx.fill();
        // Mechoncito claro en la punta
        ctx.fillStyle = '#FFFDF8';
        ctx.beginPath();
        ctx.arc(-22, -26, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // 3. Patitas traseras
        ctx.fillStyle = isDirty ? '#ab936e' : '#cbb088';
        ctx.beginPath();
        ctx.ellipse(-26, 38, 11, 8, -0.2, 0, Math.PI * 2);
        ctx.ellipse(26, 38, 11, 8, 0.2, 0, Math.PI * 2);
        ctx.fill();

        // 4. Cuerpo con gradiente trigo/arena 2.5D
        const bodyGrad = ctx.createLinearGradient(0, -2, 0, 42);
        bodyGrad.addColorStop(0, isDirty ? '#d8c29d' : '#faf0e0');
        bodyGrad.addColorStop(0.5, isDirty ? '#c5ad86' : '#eedab8');
        bodyGrad.addColorStop(1, isDirty ? '#ab936e' : '#be9e70');
        ctx.fillStyle = bodyGrad;
        ctx.beginPath();
        ctx.moveTo(-22, 4);
        ctx.bezierCurveTo(-30, 26, -26, 42, 0, 42);
        ctx.bezierCurveTo(26, 42, 30, 26, 22, 4);
        ctx.bezierCurveTo(14, -6, -14, -6, -22, 4);
        ctx.fill();

        // Mechones desgreñados (scruffy) en costados
        ctx.fillStyle = isDirty ? '#ab936e' : '#d6ba8f';
        [[-25, 20, -5], [-27, 30, -4], [25, 20, 5], [27, 30, 4]].forEach(([x, y, dx]) => {
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x + dx, y + 3);
            ctx.lineTo(x, y + 6);
            ctx.fill();
        });

        // Pancita suave crema
        const bellyGrad = ctx.createRadialGradient(0, 22, 2, 0, 22, 18);
        bellyGrad.addColorStop(0, '#FFFDF8');
        bellyGrad.addColorStop(0.85, '#FFF1DC');
        bellyGrad.addColorStop(1, 'rgba(255, 241, 220, 0)');
        ctx.fillStyle = bellyGrad;
        ctx.beginPath();
        ctx.ellipse(0, 22, 16, 14, 0, 0, Math.PI * 2);
        ctx.fill();

        // Manchas de suciedad en cuerpo si aplica (Capítulo 1 / Rescate)
        if (isDirty) {
            ctx.fillStyle = 'rgba(92, 64, 51, 0.45)';
            ctx.beginPath();
            ctx.ellipse(-8, 16, 5, 4, 0.2, 0, Math.PI * 2);
            ctx.ellipse(10, 24, 6, 4, -0.1, 0, Math.PI * 2);
            ctx.ellipse(-12, 30, 4, 3, 0, 0, Math.PI * 2);
            ctx.fill();
        }

        // 5. Patitas delanteras con almohadillas
        ctx.fillStyle = '#fcefdc';
        ctx.beginPath();
        ctx.ellipse(-11, 41, 7, 5, 0, 0, Math.PI * 2);
        ctx.ellipse(11, 41, 7, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffccd5';
        ctx.beginPath();
        ctx.arc(-11, 41, 2, 0, Math.PI * 2);
        ctx.arc(11, 41, 2, 0, Math.PI * 2);
        ctx.fill();

        // Pañoleta pastel si está sana y limpia (Viñeta 4 / Foto 3 real de la perrita)
        if (!isDirty && isHappy) {
            ctx.fillStyle = '#fbcfe8';
            ctx.beginPath();
            ctx.moveTo(-14, 6);
            ctx.quadraticCurveTo(0, 10, 14, 6);
            ctx.lineTo(0, 20);
            ctx.closePath();
            ctx.fill();
            // Arcoíris pastel mini
            ctx.strokeStyle = '#f472b6';
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.arc(0, 13, 4, Math.PI, 0, false);
            ctx.stroke();
            ctx.strokeStyle = '#fef08a';
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.arc(0, 13, 3, Math.PI, 0, false);
            ctx.stroke();
            // Corazoncito lila en pañoleta
            ctx.fillStyle = '#9b59b6';
            ctx.beginPath();
            ctx.arc(0, 16.5, 1.8, 0, Math.PI * 2);
            ctx.fill();
        }

        // 6. Cabeza
        ctx.save();
        ctx.translate(0, -18);

        // Orejas caídas y peludas con puntas tostadas (fotos reales)
        const earAngle = isScared ? 0.35 : (isHappy ? -0.12 : 0);
        ctx.fillStyle = isDirty ? '#9e7a52' : '#a78156';
        // Oreja izquierda
        ctx.save();
        ctx.translate(-26, -6);
        ctx.rotate(-0.25 - earAngle);
        ctx.beginPath();
        ctx.ellipse(0, 16, 9, 20, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#846039';
        ctx.beginPath();
        ctx.arc(0, 26, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        // Oreja derecha
        ctx.save();
        ctx.translate(26, -6);
        ctx.rotate(0.25 + earAngle);
        ctx.beginPath();
        ctx.ellipse(0, 16, 9, 20, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#846039';
        ctx.beginPath();
        ctx.arc(0, 26, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Mechones de pelaje en las mejillas (patillas scruffy)
        ctx.fillStyle = isDirty ? '#c5ad86' : '#d6ba8f';
        [[-28, 4, -6], [-30, 12, -7], [28, 4, 6], [30, 12, 7]].forEach(([x, y, dx]) => {
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x + dx, y + 3);
            ctx.lineTo(x, y + 6);
            ctx.fill();
        });

        // Cráneo trigo/arena 2.5D
        const headGrad = ctx.createRadialGradient(-6, -8, 4, 0, 0, 36);
        headGrad.addColorStop(0, isDirty ? '#d8c29d' : '#faf0e0');
        headGrad.addColorStop(0.65, isDirty ? '#c5ad86' : '#eedab8');
        headGrad.addColorStop(1, isDirty ? '#ab936e' : '#be9e70');
        ctx.fillStyle = headGrad;
        ctx.beginPath();
        ctx.ellipse(0, 0, 34, 28, 0, 0, Math.PI * 2);
        ctx.fill();

        // Copete despeinado en coronilla
        ctx.fillStyle = isDirty ? '#c5ad86' : '#eedab8';
        [[-4, -26], [0, -28], [4, -26]].forEach(([x, y]) => {
            ctx.beginPath();
            ctx.moveTo(x - 2, -22);
            ctx.lineTo(x, y);
            ctx.lineTo(x + 2, -22);
            ctx.fill();
        });

        // Corazón lila en la frente (si está limpia y feliz, marca real de Foto 3)
        if (!isDirty && isHappy) {
            ctx.fillStyle = '#9b59b6';
            ctx.beginPath();
            ctx.moveTo(0, -10);
            ctx.bezierCurveTo(-5, -16, -9, -10, 0, -2);
            ctx.bezierCurveTo(9, -10, 5, -16, 0, -10);
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(-2, -11, 0.8, 0, Math.PI * 2);
            ctx.fill();
        }

        // Hocico crema
        ctx.fillStyle = '#FFFDF8';
        ctx.beginPath();
        ctx.ellipse(0, 7, 15, 11, 0, 0, Math.PI * 2);
        ctx.fill();

        // Manchas en cara si aplica
        if (isDirty) {
            ctx.fillStyle = 'rgba(92, 64, 51, 0.4)';
            ctx.beginPath();
            ctx.ellipse(-14, -6, 5, 4, 0, 0, Math.PI * 2);
            ctx.ellipse(12, 6, 6, 3, 0.2, 0, Math.PI * 2);
            ctx.fill();
        }

        // Naricita negra tierna de botón con brillo especular
        ctx.fillStyle = '#1e1e24';
        ctx.beginPath();
        ctx.ellipse(0, 3, 4, 2.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(-1, 2, 0.8, 0, Math.PI * 2);
        ctx.fill();

        // Boquita
        ctx.strokeStyle = '#5c4033';
        ctx.lineWidth = 1.8;
        ctx.lineCap = 'round';
        ctx.beginPath();
        if (isScared) {
            ctx.arc(0, 11, 3, Math.PI, 0, false); // tímida
        } else {
            ctx.arc(-3, 8, 3, 0, Math.PI * 0.85);
            ctx.arc(3, 8, 3, Math.PI * 0.15, Math.PI);
        }
        ctx.stroke();

        // Ojos
        if (isScared) {
            // Ojitos grandes y temerosos con brillo húmedo
            ctx.fillStyle = '#2d3436';
            ctx.beginPath();
            ctx.ellipse(-13, -3, 5, 6, -0.08, 0, Math.PI * 2);
            ctx.ellipse(13, -3, 5, 6, 0.08, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(-14, -5, 2.2, 0, Math.PI * 2);
            ctx.arc(12, -5, 2.2, 0, Math.PI * 2);
            ctx.arc(-11, -1, 1, 0, Math.PI * 2);
            ctx.arc(15, -1, 1, 0, Math.PI * 2);
            ctx.fill();
        } else {
            // Ojitos alegres y chispeantes
            ctx.fillStyle = '#2d3436';
            ctx.beginPath();
            ctx.ellipse(-13, -3, 4.5, 5.5, 0, 0, Math.PI * 2);
            ctx.ellipse(13, -3, 4.5, 5.5, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(-14.5, -5, 1.8, 0, Math.PI * 2);
            ctx.arc(11.5, -5, 1.8, 0, Math.PI * 2);
            ctx.arc(-11.5, -1.5, 0.9, 0, Math.PI * 2);
            ctx.arc(14.5, -1.5, 0.9, 0, Math.PI * 2);
            ctx.fill();
        }

        // Rubor en mejillas
        ctx.fillStyle = '#ffb6c1';
        ctx.beginPath();
        ctx.arc(-20, 5, 4.5, 0, Math.PI * 2);
        ctx.arc(20, 5, 4.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore(); // fin cabeza
        ctx.restore(); // fin perrita
    }

    // Viñeta 2: Tienda del barrio en el atardecer y la cachorrita acurrucada junto a una manta
    drawVignette2(ctx, w, h, t) {
        const grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, '#57606f');
        grad.addColorStop(1, '#2f3542');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        // Luz cálida de la tienda
        const shopLight = ctx.createRadialGradient(280, 90, 20, 280, 90, 140);
        shopLight.addColorStop(0, 'rgba(255, 230, 160, 0.55)');
        shopLight.addColorStop(1, 'rgba(255, 230, 160, 0)');
        ctx.fillStyle = shopLight;
        ctx.fillRect(0, 0, w, h);

        // Ventana de la tienda
        ctx.fillStyle = '#fff3dc';
        ctx.fillRect(230, 40, 110, 75);
        ctx.strokeStyle = '#c69c78';
        ctx.lineWidth = 4;
        ctx.strokeRect(230, 40, 110, 75);

        // Silueta del letrero
        ctx.fillStyle = '#ff7675';
        ctx.fillRect(220, 25, 130, 18);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 10px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('TIENDA DEL BARRIO', 285, 38);

        // Suelo de adoquines
        ctx.fillStyle = '#1e272e';
        ctx.fillRect(0, h - 60, w, 60);

        // Mantita humilde y suave en el suelo junto a la pared
        const blanketX = 115;
        const blanketY = h - 55;

        // Dobleces de la mantita
        ctx.fillStyle = '#e8a598';
        ctx.beginPath();
        ctx.ellipse(blanketX, blanketY, 52, 18, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#f8c8dc';
        ctx.beginPath();
        ctx.ellipse(blanketX - 8, blanketY - 4, 40, 14, -0.05, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffeaa7';
        ctx.beginPath();
        ctx.ellipse(blanketX - 25, blanketY - 6, 18, 10, 0.1, 0, Math.PI * 2);
        ctx.fill();

        // Cachorrita pequeñita, sucia y asustada acurrucada junto a la manta (NO caja cuadrada con ojos)
        const shiver = Math.sin(t * 18) * 1.5;
        this.drawChibiPuppy(ctx, blanketX + 6, blanketY - 14, 0.72, {
            isScared: true,
            isDirty: true,
            isHappy: false,
            tailWag: Math.sin(t * 10) * 4,
            shiver: shiver
        });

        // Gotitas suaves de lluvia/frío en el ambiente
        ctx.strokeStyle = 'rgba(200, 231, 245, 0.4)';
        ctx.lineWidth = 1.5;
        for (let i = 0; i < 18; i++) {
            const rx = (i * 26 + (t * 120)) % w;
            const ry = (i * 32 + (t * 180)) % (h - 60);
            ctx.beginPath();
            ctx.moveTo(rx, ry);
            ctx.lineTo(rx - 3, ry + 12);
            ctx.stroke();
        }
    }

    // Viñeta 3: Escalera de la casa y el primer encuentro con movimiento tímido
    drawVignette3(ctx, w, h, t) {
        // Fondo acogedor de la sala
        ctx.fillStyle = '#FFF3DC';
        ctx.fillRect(0, 0, w, h);

        // Escalera de madera
        ctx.fillStyle = '#C69C78';
        for (let step = 0; step < 5; step++) {
            ctx.fillRect(0, step * 38, 120 - step * 18, 38);
            ctx.strokeStyle = '#a07855';
            ctx.strokeRect(0, step * 38, 120 - step * 18, 38);
        }

        // Alfombra suave de la sala
        ctx.fillStyle = '#F8C8DC';
        ctx.beginPath();
        ctx.ellipse(260, h - 45, 110, 32, 0, 0, Math.PI * 2);
        ctx.fill();

        // Cachorrita con diseño Chibi unificado: colita moviéndose rápido con emoción tímida
        const puppyX = 260;
        const puppyY = h - 68;
        const tailWag = Math.sin(t * 22) * 25;

        this.drawChibiPuppy(ctx, puppyX, puppyY, 0.90, {
            isScared: true,
            isDirty: true,
            isHappy: false,
            tailWag: tailWag,
            shiver: Math.sin(t * 8) * 0.8
        });

        // Corazoncito flotando tímido
        const heartFloat = Math.sin(t * 4) * 8;
        ctx.fillStyle = '#ff7675';
        ctx.font = '22px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('💖', puppyX, puppyY - 58 + heartFloat);
    }

    // Viñeta 4: Sanación y unión inseparable (Perrita de cuerpo completo sentada feliz con aura cálida)
    drawVignette4(ctx, w, h, t) {
        // Resplandor cálido de amanecer
        const dawn = ctx.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, 200);
        dawn.addColorStop(0, '#fff9e6');
        dawn.addColorStop(0.5, '#ffeaa7');
        dawn.addColorStop(1, '#f8c8dc');
        ctx.fillStyle = dawn;
        ctx.fillRect(0, 0, w, h);

        // Rayos de sol suaves y cálidos
        ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
        for (let i = 0; i < 8; i++) {
            ctx.beginPath();
            ctx.moveTo(w / 2, h / 2);
            const a1 = (i * Math.PI / 4) + t * 0.08;
            const a2 = a1 + 0.16;
            ctx.lineTo(w / 2 + Math.cos(a1) * 320, h / 2 + Math.sin(a1) * 320);
            ctx.lineTo(w / 2 + Math.cos(a2) * 320, h / 2 + Math.sin(a2) * 320);
            ctx.closePath();
            ctx.fill();
        }

        // Aura cálida dorada alrededor de la perrita
        const px = w / 2;
        const py = h / 2 + 15;
        const aura = ctx.createRadialGradient(px, py, 15, px, py, 95);
        aura.addColorStop(0, 'rgba(255, 235, 150, 0.55)');
        aura.addColorStop(0.7, 'rgba(255, 180, 180, 0.25)');
        aura.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(px, py, 95, 0, Math.PI * 2);
        ctx.fill();

        // Perrita de cuerpo completo sentada feliz (NO cabeza flotando sola)
        const jump = Math.abs(Math.sin(t * 6)) * 10;
        const tailWag = Math.sin(t * 20) * 22;

        this.drawChibiPuppy(ctx, px, py, 1.15, {
            isScared: false,
            isDirty: false,
            isHappy: true,
            tailWag: tailWag,
            jump: jump
        });

        // Corazones y destellos flotando a su alrededor
        const heartY = py - 70 - jump + Math.sin(t * 4) * 6;
        ctx.font = '22px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('💖', px - 45, heartY);
        ctx.fillText('✨', px + 45, heartY - 5);

        ctx.fillStyle = '#ffd125';
        for (let i = 0; i < 6; i++) {
            const angle = (i * Math.PI / 3) + t * 2.2;
            const dist = 65 + Math.sin(t * 4 + i) * 12;
            const sx = px + Math.cos(angle) * dist;
            const sy = py + Math.sin(angle) * dist - jump;
            ctx.font = '16px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('✨', sx, sy);
        }
    }
}

export const prologue = new PrologueModal();
