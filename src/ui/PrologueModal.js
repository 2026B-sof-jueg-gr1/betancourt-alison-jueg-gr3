import { audio } from '../core/AudioManager.js';
import { gameState } from '../core/GameState.js';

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

    // Viñeta 2: Tienda del barrio en el atardecer y la cajita humilde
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

        // Cajita de cartón con la cachorrita
        const boxX = 120;
        const boxY = h - 75;
        ctx.fillStyle = '#c69c78';
        ctx.fillRect(boxX, boxY, 80, 50);
        ctx.fillStyle = '#b88863';
        ctx.fillRect(boxX - 5, boxY - 8, 90, 12);

        // Cachorrita temblando dentro
        const shiver = Math.sin(t * 15) * 1.5;
        ctx.fillStyle = '#d3a77d';
        ctx.beginPath();
        ctx.arc(boxX + 40 + shiver, boxY + 10, 18, 0, Math.PI * 2);
        ctx.fill();
        // Ojitos temerosos
        ctx.fillStyle = '#000000';
        ctx.beginPath();
        ctx.arc(boxX + 34 + shiver, boxY + 8, 2.5, 0, Math.PI * 2);
        ctx.arc(boxX + 46 + shiver, boxY + 8, 2.5, 0, Math.PI * 2);
        ctx.fill();

        // Gotitas suaves de lluvia/frío
        ctx.strokeStyle = 'rgba(200, 231, 245, 0.4)';
        ctx.lineWidth = 1.5;
        for (let i = 0; i < 15; i++) {
            const rx = (i * 28 + (t * 120)) % w;
            const ry = (i * 35 + (t * 180)) % (h - 60);
            ctx.beginPath();
            ctx.moveTo(rx, ry);
            ctx.lineTo(rx - 3, ry + 12);
            ctx.stroke();
        }
    }

    // Viñeta 3: Escalera de la casa y la colita moviéndose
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

        // Alfombra de la sala
        ctx.fillStyle = '#F8C8DC';
        ctx.beginPath();
        ctx.ellipse(260, h - 50, 110, 35, 0, 0, Math.PI * 2);
        ctx.fill();

        // Cachorrita con carita de susto pero moviendo la cola
        const puppyX = 260;
        const puppyY = h - 75;

        // Colita moviéndose rápidamente con emoción tímida
        const tailWag = Math.sin(t * 18) * 18;
        ctx.strokeStyle = '#a07855';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(puppyX + 22, puppyY + 10);
        ctx.quadraticCurveTo(puppyX + 40, puppyY + 5 + tailWag, puppyX + 48, puppyY - 5 + tailWag);
        ctx.stroke();

        // Cuerpo
        ctx.fillStyle = '#d3a77d';
        ctx.beginPath();
        ctx.ellipse(puppyX, puppyY + 8, 22, 16, 0, 0, Math.PI * 2);
        ctx.fill();

        // Cabeza
        ctx.beginPath();
        ctx.arc(puppyX - 8, puppyY - 10, 18, 0, Math.PI * 2);
        ctx.fill();

        // Orejas caídas
        ctx.fillStyle = '#a07855';
        ctx.beginPath();
        ctx.ellipse(puppyX - 22, puppyY - 8, 6, 14, -0.4, 0, Math.PI * 2);
        ctx.ellipse(puppyX + 4, puppyY - 8, 6, 14, 0.4, 0, Math.PI * 2);
        ctx.fill();

        // Ojitos grandes y tiernos con reflejo
        ctx.fillStyle = '#000000';
        ctx.beginPath();
        ctx.arc(puppyX - 14, puppyY - 12, 3.5, 0, Math.PI * 2);
        ctx.arc(puppyX - 2, puppyY - 12, 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(puppyX - 15, puppyY - 13, 1.2, 0, Math.PI * 2);
        ctx.arc(puppyX - 3, puppyY - 13, 1.2, 0, Math.PI * 2);
        ctx.fill();

        // Corazoncito flotando tímido
        const heartFloat = Math.sin(t * 4) * 8;
        ctx.fillStyle = '#ff7675';
        ctx.font = '20px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('💖', puppyX - 8, puppyY - 35 + heartFloat);
    }

    // Viñeta 4: Sanación y unión inseparable
    drawVignette4(ctx, w, h, t) {
        // Resplandor cálido de amanecer
        const dawn = ctx.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, 200);
        dawn.addColorStop(0, '#fff9e6');
        dawn.addColorStop(0.5, '#ffeaa7');
        dawn.addColorStop(1, '#f8c8dc');
        ctx.fillStyle = dawn;
        ctx.fillRect(0, 0, w, h);

        // Rayos de sol suaves
        ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
        for (let i = 0; i < 8; i++) {
            ctx.beginPath();
            ctx.moveTo(w / 2, h / 2);
            const a1 = (i * Math.PI / 4) + t * 0.1;
            const a2 = a1 + 0.15;
            ctx.lineTo(w / 2 + Math.cos(a1) * 300, h / 2 + Math.sin(a1) * 300);
            ctx.lineTo(w / 2 + Math.cos(a2) * 300, h / 2 + Math.sin(a2) * 300);
            ctx.closePath();
            ctx.fill();
        }

        // Perrita feliz en el centro
        const px = w / 2;
        const py = h / 2 + 10;
        const jump = Math.abs(Math.sin(t * 5)) * 12;

        ctx.fillStyle = '#d3a77d';
        ctx.beginPath();
        ctx.arc(px, py - jump, 26, 0, Math.PI * 2);
        ctx.fill();

        // Orejitas alegres
        ctx.fillStyle = '#a07855';
        ctx.beginPath();
        ctx.ellipse(px - 22, py - jump - 6, 8, 18, -0.3, 0, Math.PI * 2);
        ctx.ellipse(px + 22, py - jump - 6, 8, 18, 0.3, 0, Math.PI * 2);
        ctx.fill();

        // Sonrisa kawaii
        ctx.fillStyle = '#000000';
        ctx.beginPath();
        ctx.arc(px - 9, py - jump - 2, 3.5, 0, Math.PI * 2);
        ctx.arc(px + 9, py - jump - 2, 3.5, 0, Math.PI * 2);
        ctx.fill();
        // Mejillas rosadas
        ctx.fillStyle = '#ffb6c1';
        ctx.beginPath();
        ctx.arc(px - 16, py - jump + 6, 5, 0, Math.PI * 2);
        ctx.arc(px + 16, py - jump + 6, 5, 0, Math.PI * 2);
        ctx.fill();

        // Chispas doradas flotando alrededor
        ctx.fillStyle = '#ffd125';
        for (let i = 0; i < 8; i++) {
            const angle = (i * Math.PI / 4) + t * 2;
            const dist = 55 + Math.sin(t * 4 + i) * 10;
            const sx = px + Math.cos(angle) * dist;
            const sy = py + Math.sin(angle) * dist - jump;
            ctx.font = '16px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('✨', sx, sy);
        }
    }
}

export const prologue = new PrologueModal();
