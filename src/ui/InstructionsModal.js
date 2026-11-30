import { audio } from '../core/AudioManager.js';
import { modalQueue } from './ModalQueue.js';

/**
 * InstructionsModal - Modal con carrusel interactivo de 4 pasos
 * Reemplaza el alert() nativo siguiendo las Heurísticas de Nielsen:
 * - Visibilidad del estado del sistema (indicadores de paso, flechas)
 * - Control y libertad del usuario (cerrar con botón X o tecla ESC, avanzar/retroceder libremente)
 * - Prevención de errores y estética minimalista pastel
 */
export class InstructionsModal {
    constructor() {
        this.currentStep = 0;
        this.container = null;
        this.slides = [
            {
                badge: "Paso 1 de 4",
                icon: "🛁",
                title: "Cuidados y Carnet de Vacunas",
                subtitle: "Higiene y Salud para Sanar",
                desc: "Tu perrita viene de días difíciles y necesita sentirse fresca y protegida. Entra al baño, pasa la esponja suave sobre ella para generar espuma aromática, revienta las burbujas interactivas con tus dedos o cursor y sécala con toalla tibia para mantener su barra de limpieza al 100%.",
                tips: "Tip: Mantenerla limpia previene enfermedades y le da confianza en su nuevo hogar."
            },
            {
                badge: "Paso 2 de 4",
                icon: "🎮",
                title: "Biblioteca de Juegos",
                subtitle: "3 Minijuegos y Recompensas",
                desc: "¡Entrena sus reflejos, memoria y agilidad para ganar Huellitas! Elige entre 3 minijuegos: 1) Atrapa la Pelota (mueve a tu perrita con flechas o touch para atrapar pelotas y premios con física), 2) Huellitas de Memoria (Simon Says musical de 4 colores con Web Audio API), y 3) Paseo en el Parque (runner 2D saltando charcos de lodo y recogiendo galletas doradas).",
                tips: "Tip: ¡Cada partida otorga Huellitas para comprar vacunas y ropitas, además de subir su Vínculo!"
            },
            {
                badge: "Paso 3 de 4",
                icon: "🎀",
                title: "Vestuario y Pijamas",
                subtitle: "Estilo Kawaii en el Camerino",
                desc: "Personaliza su apariencia con accesorios adorables: lazos rosados, gorritos de fiesta, bufandas abrigadas y divertidos sombreros. Haz clic en cada prenda para probársela en el podio iluminado del camerino. ¡Todo se guarda automáticamente en tu partida!",
                tips: "Tip: Puedes combinar accesorios y desvestirla con el botón 'Quitar todo' cuando quieras."
            },
            {
                badge: "Paso 4 de 4",
                icon: "❤️",
                title: "Vínculo y Fiesta de Cumpleaños",
                subtitle: "Amor Diario y Dulces Sueños",
                desc: "En la habitación principal puedes acariciarla tocando la pantalla para ver corazoncitos y escuchar sus alegres ladridos. Al final del día, llévala a su camita bajo el cielo estrellado para que recupere toda su energía mientras duerme.",
                tips: "Tip: ¡Cada ciclo de descanso avanza los días de convivencia hacia su gran fiesta de cumpleaños!"
            }
        ];
    }

    init() {
        this.container = document.getElementById('instructions-modal');
        this.card = document.getElementById('instructions-card');
        this.btnPrev = document.getElementById('inst-btn-prev');
        this.btnNext = document.getElementById('inst-btn-next');
        this.btnClose = document.getElementById('inst-btn-close');
        this.dotsContainer = document.getElementById('inst-dots');

        if (this.btnPrev) {
            this.btnPrev.addEventListener('click', () => {
                this.prevStep();
            });
        }

        if (this.btnNext) {
            this.btnNext.addEventListener('click', () => {
                this.nextStep();
            });
        }

        if (this.btnClose) {
            this.btnClose.addEventListener('click', () => {
                this.close();
            });
        }

        // Cierre con clic fuera del contenido
        if (this.container) {
            this.container.addEventListener('click', (e) => {
                if (e.target === this.container) {
                    this.close();
                }
            });
        }

        // Atajos de teclado: ESC para cerrar, Flechas para navegar
        window.addEventListener('keydown', (e) => {
            if (!this.container || this.container.classList.contains('hidden')) return;

            if (e.key === 'Escape') {
                this.close();
            } else if (e.key === 'ArrowRight') {
                this.nextStep();
            } else if (e.key === 'ArrowLeft') {
                this.prevStep();
            }
        });

        this.renderDots();
    }

    renderDots() {
        if (!this.dotsContainer) return;
        this.dotsContainer.innerHTML = '';
        this.slides.forEach((_, idx) => {
            const dot = document.createElement('button');
            dot.className = `inst-dot ${idx === this.currentStep ? 'active' : ''}`;
            dot.setAttribute('aria-label', `Ir al paso ${idx + 1}`);
            dot.addEventListener('click', () => {
                this.goToStep(idx);
            });
            this.dotsContainer.appendChild(dot);
        });
    }

    goToStep(index) {
        if (index < 0 || index >= this.slides.length) return;
        this.currentStep = index;
        audio.playClick();
        this.updateSlide();
    }

    nextStep() {
        if (this.currentStep < this.slides.length - 1) {
            this.currentStep++;
            audio.playClick();
            this.updateSlide();
        } else {
            // Último paso -> botón Entendido cierra el modal
            this.close();
        }
    }

    prevStep() {
        if (this.currentStep > 0) {
            this.currentStep--;
            audio.playClick();
            this.updateSlide();
        }
    }

    updateSlide() {
        const slide = this.slides[this.currentStep];
        const badgeEl = document.getElementById('inst-badge');
        const iconEl = document.getElementById('inst-icon');
        const titleEl = document.getElementById('inst-title');
        const subEl = document.getElementById('inst-subtitle');
        const descEl = document.getElementById('inst-desc');
        const tipEl = document.getElementById('inst-tip');

        if (badgeEl) badgeEl.textContent = slide.badge;
        if (iconEl) iconEl.textContent = slide.icon;
        if (titleEl) titleEl.textContent = slide.title;
        if (subEl) subEl.textContent = slide.subtitle;
        if (descEl) descEl.textContent = slide.desc;
        if (tipEl) tipEl.textContent = slide.tips;

        // Botón Anterior
        if (this.btnPrev) {
            this.btnPrev.disabled = this.currentStep === 0;
            this.btnPrev.style.opacity = this.currentStep === 0 ? '0.4' : '1';
        }

        // Botón Siguiente
        if (this.btnNext) {
            if (this.currentStep === this.slides.length - 1) {
                this.btnNext.textContent = '¡Entendido! ✨';
                this.btnNext.classList.add('highlight');
            } else {
                this.btnNext.textContent = 'Siguiente ➔';
                this.btnNext.classList.remove('highlight');
            }
        }

        // Actualizar dots
        if (this.dotsContainer) {
            const dots = this.dotsContainer.querySelectorAll('.inst-dot');
            dots.forEach((dot, idx) => {
                dot.classList.toggle('active', idx === this.currentStep);
            });
        }
    }

    open() {
        modalQueue.enqueue(this, []);
    }

    openDirect() {
        if (!this.container) return;
        this.currentStep = 0;
        this.container.classList.remove('hidden');
        audio.playChime();
        this.renderDots();
        this.updateSlide();
    }

    close() {
        if (!this.container) return;
        this.container.classList.add('hidden');
        audio.playClick();
        modalQueue.notifyClosed(this);
    }
}

export const instructionsModal = new InstructionsModal();
