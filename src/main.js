import * as Phaser from 'phaser';
window.Phaser = Phaser;

import { audio } from './core/AudioManager.js';
import { storage } from './core/StorageManager.js';
import { gameState } from './core/GameState.js';
import { sceneManager } from './game/SceneManager.js';
import { prologue } from './ui/PrologueModal.js';
import { instructionsModal } from './ui/InstructionsModal.js';
import { nameModal } from './ui/NameModal.js';

// Mapeo entre pantallas HTML y Escenas Phaser
const SCENE_MAP = {
    'screen-room': 'RoomScene',
    'screen-bath': 'BathScene',
    'screen-wardrobe': 'WardrobeScene',
    'screen-play': 'PlayScene',
    'screen-sleep': 'SleepScene'
};

// Accesorios disponibles para el camerino / vestuario
const CATALOG_ITEMS = [
    { id: 'ribbon_pink', slot: 'head', name: 'Lazo Rosado', icon: '🎀' },
    { id: 'hat_party', slot: 'head', name: 'Gorro Fiesta', icon: '🎉' },
    { id: 'hat_cap', slot: 'head', name: 'Gorra Sport', icon: '🧢' },
    { id: 'glasses_sun', slot: 'face', name: 'Lentes Cool', icon: '🕶️' },
    { id: 'glasses_nerd', slot: 'face', name: 'Gafas Cute', icon: '👓' },
    { id: 'neck_bowtie', slot: 'neck', name: 'Corbatín Rojo', icon: '👔' },
    { id: 'neck_scarf', slot: 'neck', name: 'Bufanda Menta', icon: '🧣' }
];

function initApp() {
    // Inicializar modales
    prologue.init();
    instructionsModal.init();
    nameModal.init((name) => {
        startGame();
    });

    // Actualizar estado del botón de inicio según partida guardada
    updateStartButtonState();

    // Botón de Inicio / Continuar
    const btnStart = document.getElementById('btn-start');
    if (btnStart) {
        btnStart.addEventListener('click', () => {
            audio.playClick();
            if (gameState.data.name) {
                // Ya tiene partida -> continuar juego
                startGame();
            } else {
                // Primera vez -> Abrir prólogo cinemático y luego modal de nombre
                prologue.open(() => {
                    nameModal.open();
                });
            }
        });
    }

    // Botón para revivir el prólogo en cualquier momento
    const btnReplayPrologue = document.getElementById('btn-replay-prologue');
    if (btnReplayPrologue) {
        btnReplayPrologue.addEventListener('click', () => {
            audio.playClick();
            prologue.open();
        });
    }

    // Botón Cómo Jugar -> Abre modal interactivo con carrusel (Nielsen)
    const btnHowTo = document.getElementById('btn-how-to');
    if (btnHowTo) {
        btnHowTo.addEventListener('click', () => {
            instructionsModal.open();
        });
    }

    // Navegación entre salas
    setupNavigation();

    // Paneles de actividades (Baño, Vestuario, Parque, Sueño)
    setupBathroomUI();
    setupWardrobeUI();
    setupPlayUI();
    setupSleepUI();

    // Reactividad: al cambiar estadísticas o accesorios
    gameState.on('accessoriesChange', () => {
        updateWardrobeActiveChips();
        if (window.activePhaserScene) {
            if (typeof window.activePhaserScene.updateAccessories === 'function') {
                window.activePhaserScene.updateAccessories();
            }
            if (typeof window.activePhaserScene.onAccessoryEquipped === 'function') {
                window.activePhaserScene.onAccessoryEquipped();
            }
        }
    });

    gameState.updateBarsDOM();
}

function updateStartButtonState() {
    const btnStart = document.getElementById('btn-start');
    const replayContainer = document.getElementById('replay-prologue-container');
    const titleSub = document.querySelector('.subtitle');

    if (gameState.data.name) {
        if (btnStart) {
            btnStart.textContent = `Continuar con ${gameState.data.name} 🐾`;
            btnStart.classList.add('pulse-subtle');
        }
        if (titleSub) {
            titleSub.textContent = `¡Tu fiel compañera ${gameState.data.name} te está esperando con amor!`;
        }
        if (replayContainer) {
            replayContainer.classList.remove('hidden');
        }
    } else {
        if (btnStart) {
            btnStart.textContent = 'Comenzar Historia ✨';
        }
        if (replayContainer) {
            replayContainer.classList.add('hidden');
        }
    }
}

function setupNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-target');
            if (!target) return;

            audio.playClick();

            // Actualizar botones de navegación
            navButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Alternar paneles de actividad
            document.querySelectorAll('.game-screen').forEach(s => {
                s.classList.add('hidden');
                s.classList.remove('active');
            });

            const targetScreen = document.getElementById(target);
            if (targetScreen) {
                targetScreen.classList.remove('hidden');
                targetScreen.classList.add('active');
            }

            // Cambiar de escena en Phaser 4
            const phaserSceneName = SCENE_MAP[target];
            if (phaserSceneName) {
                sceneManager.switchTo(phaserSceneName);
            }
        });
    });
}

function setupBathroomUI() {
    const btnStartBath = document.getElementById('btn-start-bath');
    const btnSponge = document.getElementById('btn-sponge');
    const btnDry = document.getElementById('btn-dry');
    const bathProgress = document.getElementById('bath-progress');
    const bathBar = document.getElementById('bath-bar');

    if (btnStartBath) {
        btnStartBath.addEventListener('click', () => {
            audio.playClick();
            btnStartBath.classList.add('hidden');
            if (btnSponge) btnSponge.classList.remove('hidden');
            if (btnDry) btnDry.classList.remove('hidden');
            if (bathProgress) bathProgress.classList.remove('hidden');
            gameState.showMessage("¡Pasa la esponja y revienta burbujas!");
        });
    }

    if (btnSponge) {
        btnSponge.addEventListener('click', () => {
            audio.playBubblePop();
            gameState.updateStat('cleanliness', 10);
            if (bathBar) bathBar.style.width = `${Math.min(100, (gameState.data.cleanliness || 0))}%`;
        });
    }

    if (btnDry) {
        btnDry.addEventListener('click', () => {
            audio.playHeart();
            gameState.updateStat('cleanliness', 25);
            gameState.updateStat('happiness', 15);
            gameState.showMessage("¡Seca, suavecita y reluciente! ✨");

            // Reset panel
            if (btnStartBath) btnStartBath.classList.remove('hidden');
            if (btnSponge) btnSponge.classList.add('hidden');
            if (btnDry) btnDry.classList.add('hidden');
            if (bathProgress) bathProgress.classList.add('hidden');
        });
    }
}

function setupWardrobeUI() {
    const grid = document.getElementById('accessories-grid');
    if (grid) {
        grid.innerHTML = '';
        CATALOG_ITEMS.forEach(item => {
            const card = document.createElement('button');
            card.type = 'button';
            card.className = 'accessory-card';
            card.id = `acc-${item.id}`;
            card.innerHTML = `
                <div class="acc-icon">${item.icon}</div>
                <div class="acc-name">${item.name}</div>
            `;
            card.addEventListener('click', () => {
                audio.playClick();
                gameState.equipAccessory(item.slot, item.id);
            });
            grid.appendChild(card);
        });
    }

    const btnRemove = document.getElementById('btn-remove-clothes');
    if (btnRemove) {
        btnRemove.addEventListener('click', () => {
            audio.playClick();
            gameState.clearAccessories();
            gameState.showMessage("¡Al natural y lista para jugar!");
        });
    }

    updateWardrobeActiveChips();
}

function updateWardrobeActiveChips() {
    const equipped = gameState.data.accessories || {};
    CATALOG_ITEMS.forEach(item => {
        const el = document.getElementById(`acc-${item.id}`);
        if (el) {
            const isEquipped = (equipped[item.slot] === item.id);
            el.classList.toggle('active', isEquipped);
        }
    });
}

function setupPlayUI() {
    const btnThrow = document.getElementById('btn-throw-ball');
    if (btnThrow) {
        btnThrow.addEventListener('click', () => {
            audio.playBallBounce();
            if (window.activePhaserScene && typeof window.activePhaserScene.launchBallFromButton === 'function') {
                window.activePhaserScene.launchBallFromButton();
            }
            gameState.updateStat('happiness', 10);
            gameState.updateStat('energy', -3);
            gameState.showMessage("¡Atrápala! 🎾");
        });
    }
}

function setupSleepUI() {
    const btnSleep = document.getElementById('btn-sleep');
    const btnWake = document.getElementById('btn-wake');

    if (btnSleep) {
        btnSleep.addEventListener('click', () => {
            audio.playChime();
            btnSleep.classList.add('hidden');
            if (btnWake) btnWake.classList.remove('hidden');

            if (window.activePhaserScene && typeof window.activePhaserScene.startSleep === 'function') {
                window.activePhaserScene.startSleep();
            }

            gameState.isSleeping = true;
            gameState.updateStat('energy', 100, true);
            gameState.advanceDay();
            gameState.showMessage("Zzz... Dulces sueños estrellados 🌙");
        });
    }

    if (btnWake) {
        btnWake.addEventListener('click', () => {
            audio.playBark();
            btnWake.classList.add('hidden');
            if (btnSleep) btnSleep.classList.remove('hidden');

            if (window.activePhaserScene && typeof window.activePhaserScene.wakeUp === 'function') {
                window.activePhaserScene.wakeUp();
            }

            gameState.isSleeping = false;
            gameState.showMessage(`¡Buenos días! Es el día ${gameState.data.days} juntos ☀️`);
        });
    }
}

export function startGame() {
    const gameContainer = document.getElementById('game-container');
    const startScreen = document.getElementById('start-screen');

    if (gameContainer) gameContainer.classList.remove('hidden');
    if (startScreen) startScreen.classList.remove('active');

    gameState.updateBarsDOM();

    // Arrancar Phaser 4
    sceneManager.init();

    // Iniciar decremento natural con el tiempo
    gameState.startNaturalDecay();

    // Mensaje cariñoso de inicio
    setTimeout(() => {
        const petName = gameState.data.name || 'tu perrita';
        gameState.showMessage(`¡Guau! Hola, soy ${petName} 🐾`);
        audio.playBark();
    }, 600);
}

// Inicialización cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}
