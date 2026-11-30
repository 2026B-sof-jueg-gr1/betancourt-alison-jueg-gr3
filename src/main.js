import * as Phaser from 'phaser';
window.Phaser = Phaser;

import { audio } from './core/AudioManager.js';
import { storage } from './core/StorageManager.js';
import { gameState } from './core/GameState.js';
import { sceneManager } from './game/SceneManager.js';
import { prologue } from './ui/PrologueModal.js';
import { instructionsModal } from './ui/InstructionsModal.js';
import { nameModal } from './ui/NameModal.js';
import { vaccinationCardModal } from './ui/VaccinationCardModal.js';
import { morningSummaryModal } from './ui/MorningSummaryModal.js';
import { resultsModal } from './ui/ResultsModal.js';
import { PauseModal } from './ui/PauseModal.js';
import { CriticalDefeatModal } from './ui/CriticalDefeatModal.js';
import { BirthdayVictoryModal } from './ui/BirthdayVictoryModal.js';

// Instancias de los nuevos modales
export const pauseModal = new PauseModal(vaccinationCardModal, instructionsModal);
export const criticalDefeatModal = new CriticalDefeatModal();
export const birthdayVictoryModal = new BirthdayVictoryModal();

// Mapeo entre pantallas HTML y Escenas Phaser
const SCENE_MAP = {
    'screen-room': 'RoomScene',
    'screen-bath': 'BathScene',
    'screen-wardrobe': 'WardrobeScene',
    'screen-play': 'PlayScene',
    'screen-sleep': 'SleepScene'
};

// Accesorios y ropitas disponibles clasificados por categorías
const CATALOG_ITEMS = [
    // Pijamas y Ropita (slot: body)
    { id: 'pajama_stars', slot: 'body', cat: 'body', name: 'Pijama Estrellas', icon: '⭐', cost: 10 },
    { id: 'pajama_bear', slot: 'body', cat: 'body', name: 'Pijama Osito', icon: '🧸', cost: 12 },
    { id: 'sweater_stripes', slot: 'body', cat: 'body', name: 'Suéter Rayas', icon: '👕', cost: 0 },
    { id: 'cape_hero', slot: 'body', cat: 'body', name: 'Capa Heroína', icon: '🦸‍♀️', cost: 15 },

    // Sombreros y Lazos (slot: head)
    { id: 'ribbon_pink', slot: 'head', cat: 'head', name: 'Lazo Rosado', icon: '🎀', cost: 0 },
    { id: 'hat_cap', slot: 'head', cat: 'head', name: 'Gorra Sport', icon: '🧢', cost: 0 },
    { id: 'hat_party', slot: 'head', cat: 'head', name: 'Gorro Fiesta', icon: '🎉', cost: 10 },

    // Cuello (slot: neck)
    { id: 'neck_bowtie', slot: 'neck', cat: 'neck', name: 'Corbatín Rojo', icon: '👔', cost: 0 },
    { id: 'neck_scarf', slot: 'neck', cat: 'neck', name: 'Bufanda Menta', icon: '🧣', cost: 8 },

    // Gafas (slot: face)
    { id: 'glasses_sun', slot: 'face', cat: 'face', name: 'Lentes Cool', icon: '🕶️', cost: 10 },
    { id: 'glasses_nerd', slot: 'face', cat: 'face', name: 'Gafas Cute', icon: '👓', cost: 10 }
];

let currentWardrobeFilter = 'all';

function initApp() {
    // Inicializar modales del sistema
    prologue.init();
    instructionsModal.init();
    vaccinationCardModal.init();
    morningSummaryModal.init();
    resultsModal.init();
    pauseModal.init();
    criticalDefeatModal.init();
    birthdayVictoryModal.init();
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
                startGame();
            } else {
                prologue.open(() => {
                    nameModal.open();
                });
            }
        });
    }

    // Botón para revivir el prólogo cinemático
    const btnReplayPrologue = document.getElementById('btn-replay-prologue');
    if (btnReplayPrologue) {
        btnReplayPrologue.addEventListener('click', () => {
            audio.playClick();
            prologue.open();
        });
    }

    // Botón Cómo Jugar (Carrusel Nielsen)
    const btnHowTo = document.getElementById('btn-how-to');
    if (btnHowTo) {
        btnHowTo.addEventListener('click', () => {
            instructionsModal.open();
        });
    }

    // Botón HUD: Carnet de Vacunas
    const btnOpenVac = document.getElementById('btn-open-vaccines');
    if (btnOpenVac) {
        btnOpenVac.addEventListener('click', () => {
            audio.playClick();
            vaccinationCardModal.open();
        });
    }

    // Botón HUD: Silencio / Sonido
    const btnSound = document.getElementById('btn-sound-toggle');
    if (btnSound) {
        btnSound.textContent = audio.isMuted ? '🔇' : '🔊';
        btnSound.addEventListener('click', () => {
            const isMuted = audio.toggleMute();
            btnSound.textContent = isMuted ? '🔇' : '🔊';
            audio.playClick();
        });
    }

    // Botón HUD: Ayuda / Cómo Jugar ("?")
    const btnHelp = document.getElementById('btn-help');
    if (btnHelp) {
        btnHelp.addEventListener('click', () => {
            instructionsModal.open();
        });
    }

    // Botón en Habitación: Dar Galleta Premio
    const btnGiveTreat = document.getElementById('btn-give-treat');
    if (btnGiveTreat) {
        btnGiveTreat.addEventListener('click', () => {
            audio.playClick();
            if (window.activePhaserScene && typeof window.activePhaserScene.feedTreat === 'function') {
                window.activePhaserScene.feedTreat();
            } else {
                gameState.feedTreat();
                gameState.showMessage("¡Ñam ñam! ¡Qué rica galletita! 🍪✨");
                audio.playTreat();
            }
        });
    }

    // Navegación entre salas
    setupNavigation();

    // Paneles de actividades (Baño, Vestuario, Biblioteca de Juegos, Sueño)
    setupBathroomUI();
    setupWardrobeUI();
    setupPlayLibraryUI();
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

    gameState.on('minigameCompleted', () => {
        updateLibraryHighScores();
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
                if (target === 'screen-play') {
                    updateLibraryHighScores();
                }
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
            gameState.showMessage("¡Pasa la esponja sobre las manchas para enjabonar!");
        });
    }

    if (btnSponge) {
        btnSponge.addEventListener('click', () => {
            audio.playBubblePop();
            gameState.updateStat('cleanliness', 12);
            if (bathBar) bathBar.style.width = `${Math.min(100, (gameState.data.cleanliness || 0))}%`;
            if (window.activePhaserScene && typeof window.activePhaserScene.washActionFromButton === 'function') {
                window.activePhaserScene.washActionFromButton();
            }
        });
    }

    if (btnDry) {
        btnDry.addEventListener('click', () => {
            audio.playHeart();
            // Sacudida divertida con gotitas expulsadas
            if (window.activePhaserScene && typeof window.activePhaserScene.dryCelebration === 'function') {
                window.activePhaserScene.dryCelebration();
            } else {
                gameState.recordFirstBath();
            }

            // Reset panel
            if (btnStartBath) btnStartBath.classList.remove('hidden');
            if (btnSponge) btnSponge.classList.add('hidden');
            if (btnDry) btnDry.classList.add('hidden');
            if (bathProgress) bathProgress.classList.add('hidden');
        });
    }
}

function setupWardrobeUI() {
    // Pestañas de categorías
    const tabs = document.querySelectorAll('.wardrobe-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentWardrobeFilter = tab.getAttribute('data-cat') || 'all';
            audio.playClick();
            renderWardrobeGrid();
        });
    });

    const btnRemove = document.getElementById('btn-remove-clothes');
    if (btnRemove) {
        btnRemove.addEventListener('click', () => {
            audio.playClick();
            gameState.clearAccessories();
            gameState.showMessage("¡Al natural y lista para jugar!");
            renderWardrobeGrid();
        });
    }

    renderWardrobeGrid();
}

function renderWardrobeGrid() {
    const grid = document.getElementById('accessories-grid');
    if (!grid) return;
    grid.innerHTML = '';

    const equipped = gameState.data.accessories || {};
    const filteredItems = CATALOG_ITEMS.filter(item => {
        if (currentWardrobeFilter === 'all') return true;
        return item.cat === currentWardrobeFilter;
    });

    filteredItems.forEach(item => {
        const isUnlocked = gameState.isItemUnlocked(item.id);
        const isEquipped = (equipped[item.slot] === item.id);

        const card = document.createElement('button');
        card.type = 'button';
        card.className = `accessory-card ${isEquipped ? 'active' : ''}`;
        card.id = `acc-${item.id}`;

        let statusBadgeHtml = '';
        if (isEquipped) {
            statusBadgeHtml = '<span class="acc-status-badge equipped">Equipado</span>';
        } else if (isUnlocked) {
            statusBadgeHtml = '<span class="acc-status-badge available">Disponible</span>';
        } else {
            statusBadgeHtml = `<span class="acc-status-badge locked">${item.cost} 🐾</span>`;
        }

        card.innerHTML = `
            <div class="acc-icon">${item.icon}</div>
            <div class="acc-name">${item.name}</div>
            ${statusBadgeHtml}
        `;

        card.addEventListener('click', () => {
            if (!isUnlocked) {
                // Proceso de desbloqueo con Huellitas
                const res = gameState.unlockWardrobeItem(item.id, item.cost);
                if (res.success) {
                    audio.playSparkle();
                    audio.playBark();
                    gameState.equipAccessory(item.slot, item.id);
                    gameState.showMessage(`¡Desbloqueaste y equipaste: ${item.name}! ✨`);
                    renderWardrobeGrid();
                } else {
                    audio.playWhine();
                    gameState.showMessage(`¡Necesitas ${item.cost} Huellitas para desbloquear esta prenda! Juega en la Biblioteca 🐾`);
                }
            } else {
                audio.playClick();
                gameState.equipAccessory(item.slot, item.id);
                renderWardrobeGrid();
            }
        });

        grid.appendChild(card);
    });
}

function updateWardrobeActiveChips() {
    renderWardrobeGrid();
}

function setupPlayLibraryUI() {
    updateLibraryHighScores();

    // Botones para lanzar cada minijuego
    const playButtons = document.querySelectorAll('.btn-play-game');
    playButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const gameId = btn.getAttribute('data-game');
            audio.playClick();
            launchMiniGame(gameId);
        });
    });

    // Función global para volver al Hub de la Biblioteca
    window.exitMinigameToLibrary = () => {
        sceneManager.switchTo('PlayScene');
        const playScreen = document.getElementById('screen-play');
        if (playScreen) {
            playScreen.classList.remove('hidden');
            playScreen.classList.add('active');
        }
        updateLibraryHighScores();
    };
}

function updateLibraryHighScores() {
    const scores = gameState.data.highScores || {};
    const recCatch = document.getElementById('rec-catchBall');
    const recMemory = document.getElementById('rec-memoryPaws');
    const recRunner = document.getElementById('rec-parkRunner');

    if (recCatch) recCatch.textContent = scores.catchBall || 0;
    if (recMemory) recMemory.textContent = scores.memoryPaws || 0;
    if (recRunner) recRunner.textContent = scores.parkRunner || 0;
}

function launchMiniGame(gameId) {
    if (gameState.state.energy < 10) {
        gameState.showMessage("Tu perrita está muy cansada para jugar. ¡Dale una galleta o déjala dormir! 💤");
        audio.playClick();
        return;
    }

    const gameScenes = {
        catchBall: 'CatchGameScene',
        memoryPaws: 'MemoryGameScene',
        parkRunner: 'ParkRunnerScene'
    };

    const targetScene = gameScenes[gameId];
    if (targetScene) {
        // Ocultar temporalmente el panel HTML para disfrutar la escena Phaser a pantalla completa
        const playScreen = document.getElementById('screen-play');
        if (playScreen) {
            playScreen.classList.add('hidden');
        }
        sceneManager.switchTo(targetScene);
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
            btnWake.classList.add('hidden');
            if (btnSleep) btnSleep.classList.remove('hidden');

            if (window.activePhaserScene && typeof window.activePhaserScene.wakeUp === 'function') {
                window.activePhaserScene.wakeUp();
            }

            gameState.isSleeping = false;
            // Mostrar modal de resumen matutino con bonificaciones
            morningSummaryModal.open();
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

    // Mensaje cariñoso de bienvenida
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
