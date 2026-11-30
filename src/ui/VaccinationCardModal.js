import { audio } from '../core/AudioManager.js';
import { gameState } from '../core/GameState.js';
import { modalQueue } from './ModalQueue.js';

/**
 * VaccinationCardModal - Vista interactiva del Carnet Veterinario
 * Permite estampar 3 sellos médicos canjeando Huellitas ganadas
 */
export class VaccinationCardModal {
    constructor() {
        this.container = null;
    }

    init() {
        this.container = document.getElementById('vaccination-modal');
        this.btnClose = document.getElementById('vaccine-btn-close');

        if (this.btnClose) {
            this.btnClose.addEventListener('click', () => this.close());
        }

        if (this.container) {
            this.container.addEventListener('click', (e) => {
                if (e.target === this.container) {
                    this.close();
                }
            });
        }

        window.addEventListener('keydown', (e) => {
            if (!this.container || this.container.classList.contains('hidden')) return;
            if (e.key === 'Escape') {
                this.close();
            }
        });

        // Actualizar datos al cambiar huellitas o vacunas
        gameState.on('pawsChange', () => this.renderContent());
        gameState.on('vaccineApplied', () => this.renderContent());
    }

    open() {
        modalQueue.enqueue(this, []);
    }

    openDirect() {
        if (!this.container) return;
        this.container.classList.remove('hidden');
        audio.playChime();
        this.renderContent();
    }

    close() {
        if (!this.container) return;
        this.container.classList.add('hidden');
        audio.playClick();
        modalQueue.notifyClosed(this);
    }

    renderContent() {
        if (!this.container) return;

        const name = gameState.state.name || 'Tu perrita';
        const paws = gameState.state.paws || 0;
        const days = gameState.state.days || 1;
        const vaccines = gameState.state.vaccines || { deworming: false, coreVaccine: false, healthCheck: false };
        const isComplete = gameState.isFullyVaccinated();

        // 1. Cabecera del carnet
        const nameEl = document.getElementById('vac-pet-name');
        const daysEl = document.getElementById('vac-pet-days');
        const pawsEl = document.getElementById('vac-paws-count');
        const statusEl = document.getElementById('vac-health-status');

        if (nameEl) nameEl.textContent = name;
        if (daysEl) daysEl.textContent = `Día ${days} de rescate y amor`;
        if (pawsEl) pawsEl.textContent = `${paws} 🐾`;
        if (statusEl) {
            statusEl.textContent = isComplete ? '🌟 100% Inmune y Sana' : '🌱 En recuperación y cuidados';
            statusEl.className = isComplete ? 'health-badge healthy' : 'health-badge recovering';
        }

        // 2. Renderizar las 3 casillas de vacunas
        const listContainer = document.getElementById('vaccine-items-list');
        if (!listContainer) return;

        const items = [
            {
                id: 'deworming',
                title: '1. Desparasitación Completa',
                cost: 5,
                icon: '💊',
                desc: 'Alivia su pancita y elimina parásitos de sus días de abandono.',
                stampText: '✓ DESPARASITADA'
            },
            {
                id: 'coreVaccine',
                title: '2. Vacuna Séxtuple Canina',
                cost: 10,
                icon: '💉',
                desc: 'Inmunidad contra parvovirus y moquillo para correr en el parque.',
                stampText: '✓ INMUNIZADA'
            },
            {
                id: 'healthCheck',
                title: '3. Chequeo General y Certificado',
                cost: 15,
                icon: '📋',
                desc: 'Examen de corazón, dientes y certificado de adopción definitiva.',
                stampText: '★ SALUD PERFECTA'
            }
        ];

        listContainer.innerHTML = '';
        items.forEach((item) => {
            const isApplied = Boolean(vaccines[item.id]);
            const canAfford = paws >= item.cost;

            const card = document.createElement('div');
            card.className = `vaccine-card ${isApplied ? 'applied' : ''}`;

            card.innerHTML = `
                <div class="vac-icon">${item.icon}</div>
                <div class="vac-info">
                    <h4>${item.title}</h4>
                    <p>${item.desc}</p>
                    <span class="vac-cost ${canAfford ? 'can-afford' : ''}">Costo: ${item.cost} 🐾 Huellitas</span>
                </div>
                <div class="vac-action">
                    ${isApplied
                        ? `<div class="stamp-seal stamped">${item.stampText}</div>`
                        : `<button class="btn ${canAfford ? 'primary' : 'disabled'}" data-vac="${item.id}" ${canAfford ? '' : 'disabled'}>
                            Estampar Sello
                           </button>`
                    }
                </div>
            `;

            if (!isApplied) {
                const btn = card.querySelector('button');
                if (btn && canAfford) {
                    btn.addEventListener('click', () => this.applyStamp(item.id, card));
                }
            }

            listContainer.appendChild(card);
        });

        // 3. Banner de felicitación si completó todo
        const celebrationBox = document.getElementById('vac-celebration-box');
        if (celebrationBox) {
            if (isComplete) {
                celebrationBox.classList.remove('hidden');
            } else {
                celebrationBox.classList.add('hidden');
            }
        }
    }

    applyStamp(vacId, cardElement) {
        const result = gameState.applyVaccine(vacId);
        if (!result.success) {
            audio.playClick();
            return;
        }

        // Feedback sonoro firme de sello sobre papel
        audio.playStamp();

        // Animación de impacto del sello
        const actionCol = cardElement.querySelector('.vac-action');
        if (actionCol) {
            actionCol.innerHTML = `<div class="stamp-seal stamp-animating">✓ APLICADO</div>`;
        }

        if (result.fullyDone) {
            setTimeout(() => {
                audio.playSparkle();
                setTimeout(() => audio.playBark(), 300);
            }, 450);
        }

        setTimeout(() => {
            this.renderContent();
        }, 650);
    }
}

export const vaccinationCardModal = new VaccinationCardModal();
