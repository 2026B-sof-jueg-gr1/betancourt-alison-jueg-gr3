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
import { chapterTransitionModal } from './ui/ChapterTransitionModal.js';

// Instancias de los modales
export const pauseModal = new PauseModal(vaccinationCardModal, instructionsModal);
export const criticalDefeatModal = new CriticalDefeatModal();
export const birthdayVictoryModal = new BirthdayVictoryModal();

// Mapeo entre pantallas y Escenas Phaser 4 (6 Salas fijas)
const SCENE_MAP = {
    'screen-room': 'RoomScene',
    'screen-kitchen': 'KitchenScene',
    'screen-bath': 'BathScene',
    'screen-wardrobe': 'WardrobeScene',
    'screen-play': 'PlayScene',
    'screen-sleep': 'SleepScene'
};

// Menú de Alimentos para la Cocina Pou
const FOOD_MENU = [
    { id: 'kibble', name: 'Croquetas', icon: '🥣', cost: 0 },
    { id: 'warm_milk', name: 'Leche Tibia', icon: '🥛', cost: 0 },
    { id: 'chicken_rice', name: 'Pollo y Arroz', icon: '🍗', cost: 8 },
    { id: 'cookie_treat', name: 'Galleta Premio', icon: '🍪', cost: 5 },
    { id: 'puppy_cake', name: 'Pastelito Canino', icon: '🧁', cost: 15 }
];

// Accesorios y ropitas disponibles clasificados por categorías
const CATALOG_ITEMS = [
    // 🌙 Pijamas y Ropitas (slot: body, cat: body)
    { id: 'pajama_stars', slot: 'body', cat: 'body', name: 'Pijama Estrellas', icon: '⭐', cost: 10 },
    { id: 'pajama_bear', slot: 'body', cat: 'body', name: 'Pijama Osito', icon: '🧸', cost: 12 },
    { id: 'sweater_stripes', slot: 'body', cat: 'body', name: 'Suéter Rayas', icon: '👕', cost: 0 },
    { id: 'cape_hero', slot: 'body', cat: 'body', name: 'Capa Heroína', icon: '🦸‍♀️', cost: 15 },

    // 🎀 Lazos y Pañoletas (cat: ribbon)
    { id: 'ribbon_pink', slot: 'head', cat: 'ribbon', name: 'Lazo Rosado', icon: '🎀', cost: 0 },
    { id: 'neck_scarf', slot: 'neck', cat: 'ribbon', name: 'Pañoleta Pastel', icon: '🌸', cost: 8 },
    { id: 'neck_bowtie', slot: 'neck', cat: 'ribbon', name: 'Corbatín Coral', icon: '👔', cost: 0 },

    // 🎩 Gorros (cat: head)
    { id: 'hat_party', slot: 'head', cat: 'head', name: 'Gorro Cumpleaños', icon: '🎂', cost: 10 },
    { id: 'hat_cap', slot: 'head', cat: 'head', name: 'Gorra Sport', icon: '🧢', cost: 0 },

    // 🕶️ Gafas (cat: face)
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
    chapterTransitionModal.init();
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

    // Navegación entre las 6 salas fijas
    setupNavigation();

    // Paneles de actividades (Cocina, Baño, Vestuario, Biblioteca de Juegos, Sueño)
    setupKitchenUI();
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
        }
    });

    gameState.on('minigameCompleted', () => {
        updateLibraryHighScores();
    });

    gameState.on('chapterUnlocked', () => {
        renderWardrobeGrid();
        updatePlayLibraryLocks();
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
    const navButtons = document.querySelectorAll('.nav-tab-btn');
    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-target');
            if (!target) return;

            // Validación al ir a Jugar: si Energía o Hambre < 15%, no puede jugar
            if (target === 'screen-play') {
                const check = gameState.canPlay();
                if (!check.allowed) {
                    audio.playWhine();
                    gameState.showMessage(check.message, 3500);
                    return;
                }
                updatePlayLibraryLocks();
            } else if (target === 'screen-wardrobe') {
                renderWardrobeGrid();
            }

            audio.playClick();

            // Si estaba durmiendo y cambia de sala, restablecer controles de sueño
            if (target !== 'screen-sleep' && gameState.isSleeping) {
                gameState.isSleeping = false;
                const btnSleep = document.getElementById('btn-sleep');
                const btnWake = document.getElementById('btn-wake');
                if (btnSleep) btnSleep.classList.remove('hidden');
                if (btnWake) btnWake.classList.add('hidden');
            }

            // Si sale de baño, restablecer botones de baño al estado inicial
            if (target !== 'screen-bath') {
                const btnStartBath = document.getElementById('btn-start-bath');
                const btnSponge = document.getElementById('btn-sponge');
                const btnDry = document.getElementById('btn-dry');
                const bathProgress = document.getElementById('bath-progress');
                if (btnStartBath) btnStartBath.classList.remove('hidden');
                if (btnSponge) btnSponge.classList.add('hidden');
                if (btnDry) btnDry.classList.add('hidden');
                if (bathProgress) bathProgress.classList.add('hidden');
            }

            // Actualizar botones de navegación
            navButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Alternar paneles de actividad (Overlays fijos en el fondo del escenario)
            document.querySelectorAll('.room-overlay').forEach(s => {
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

function setupKitchenUI() {
    const row = document.getElementById('food-items-row');
    if (!row) return;
    row.innerHTML = '';

    FOOD_MENU.forEach(food => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'food-card';
        card.id = `food-${food.id}`;
        card.innerHTML = `
            <div class="food-icon">${food.icon}</div>
            <div class="food-name">${food.name}</div>
            <div class="food-cost">${food.cost === 0 ? 'Gratis' : food.cost + ' 🐾'}</div>
        `;

        card.addEventListener('click', () => {
            if (window.activePhaserScene && typeof window.activePhaserScene.feedItem === 'function') {
                window.activePhaserScene.feedItem(food.id);
            } else {
                const res = gameState.feedFood(food.id);
                if (res.success) {
                    audio.playTreat();
                    gameState.showMessage(`¡${food.name}! ¡Qué rico, gracias! ❤️`);
                } else {
                    audio.playWhine();
                    gameState.showMessage(res.message);
                }
            }
        });

        row.appendChild(card);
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
            // Validación de cuidado: si Higiene >= 98%, rechaza baño
            const check = gameState.canWash();
            if (!check.allowed) {
                audio.playWhine();
                gameState.showMessage(check.message);
                return;
            }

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
            gameState.updateStat('cleanliness', 8);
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
    const tabs = document.querySelectorAll('.w-tab');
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
    const currentCap = gameState.getChapter().num;

    const filteredItems = CATALOG_ITEMS.filter(item => {
        if (currentWardrobeFilter === 'all') return true;
        return item.cat === currentWardrobeFilter;
    });

    filteredItems.forEach(item => {
        const isPajama = (item.id === 'pajama_stars' || item.id === 'pajama_bear');
        const isLockedByChapter = (isPajama && currentCap < 2);
        const isUnlocked = gameState.isItemUnlocked(item.id) && !isLockedByChapter;
        const isEquipped = (equipped[item.slot] === item.id);

        const card = document.createElement('button');
        card.type = 'button';
        card.className = `accessory-card ${isEquipped ? 'equipped active' : ''} ${isLockedByChapter ? 'locked-cap' : ''}`;
        card.id = `acc-${item.id}`;

        let statusBadgeHtml = '';
        if (isLockedByChapter) {
            statusBadgeHtml = '<span class="acc-status-badge locked">🔒 Cap. 2</span>';
        } else if (isEquipped) {
            statusBadgeHtml = '<span class="acc-status-badge equipped">Equipado ✨</span>';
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
            if (isLockedByChapter) {
                audio.playWhine();
                gameState.showMessage("¡Las pijamas se desbloquean en el Cap. 2: Volviendo a Jugar! 🌙", 3500);
                return;
            }

            if (!isUnlocked) {
                // Proceso de desbloqueo con Huellitas
                const res = gameState.unlockWardrobeItem(item.id, item.cost);
                if (res.success) {
                    audio.playSparkle();
                    audio.playBark();
                    gameState.equipAccessory(item.slot, item.id);
                    if (window.activePhaserScene && typeof window.activePhaserScene.onAccessoryEquipped === 'function') {
                        window.activePhaserScene.onAccessoryEquipped();
                    }
                    gameState.showMessage(`¡Desbloqueaste: ${item.name}! ✨`);
                    renderWardrobeGrid();
                } else {
                    audio.playWhine();
                    gameState.showMessage(`¡Necesitas ${item.cost} Huellitas para esta prenda! Juega a la Biblioteca 🐾`);
                }
            } else {
                audio.playClick();
                gameState.equipAccessory(item.slot, item.id);
                if (window.activePhaserScene && typeof window.activePhaserScene.onAccessoryEquipped === 'function') {
                    window.activePhaserScene.onAccessoryEquipped();
                }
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
    updatePlayLibraryLocks();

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
        updatePlayLibraryLocks();
    };
}

function updatePlayLibraryLocks() {
    updateLibraryHighScores();
    const currentCap = gameState.getChapter().num;

    const lockedGames = ['memoryPaws', 'parkRunner'];
    lockedGames.forEach(gameId => {
        const btn = document.querySelector(`.btn-play-game[data-game="${gameId}"]`);
        if (!btn) return;
        const card = btn.closest('.game-hub-card');

        if (currentCap < 2) {
            btn.textContent = '🔒 Cap. 2';
            btn.classList.add('locked-btn');
            if (card) {
                card.classList.add('card-locked-cap');
                let badge = card.querySelector('.cap-lock-badge');
                if (!badge) {
                    badge = document.createElement('div');
                    badge.className = 'cap-lock-badge';
                    badge.textContent = '🔒 Se desbloquea en Cap. 2';
                    const info = card.querySelector('.game-card-info');
                    if (info) info.appendChild(badge);
                }
            }
        } else {
            btn.textContent = '¡Jugar! ➔';
            btn.classList.remove('locked-btn');
            if (card) {
                card.classList.remove('card-locked-cap');
                const badge = card.querySelector('.cap-lock-badge');
                if (badge) badge.remove();
            }
        }
    });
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
    const currentCap = gameState.getChapter().num;
    if (currentCap < 2 && (gameId === 'memoryPaws' || gameId === 'parkRunner')) {
        audio.playWhine();
        gameState.showMessage("¡Este minijuego se desbloquea en el Cap. 2: Volviendo a Jugar! 🐾", 3500);
        return;
    }

    // Validación Pou: Si energía o hambre < 15%, no puede jugar
    const check = gameState.canPlay();
    if (!check.allowed) {
        audio.playWhine();
        gameState.showMessage(check.message, 3500);
        return;
    }

    const gameScenes = {
        catchBall: 'CatchGameScene',
        memoryPaws: 'MemoryGameScene',
        parkRunner: 'ParkRunnerScene'
    };

    const targetScene = gameScenes[gameId];
    if (targetScene) {
        // Ocultar temporalmente el panel HTML y globo para disfrutar el minijuego
        const playScreen = document.getElementById('screen-play');
        if (playScreen) {
            playScreen.classList.add('hidden');
        }
        const msg = document.getElementById('puppy-message');
        if (msg) msg.classList.add('hidden');

        sceneManager.switchTo(targetScene);
    }
}

function setupSleepUI() {
    const btnSleep = document.getElementById('btn-sleep');
    const btnWake = document.getElementById('btn-wake');

    if (btnSleep) {
        btnSleep.addEventListener('click', () => {
            // Validación de sueño: si Energía > 85%, no deja dormir
            const res = gameState.startSleepCycle();
            if (!res.success) {
                audio.playWhine();
                return;
            }

            audio.playChime();
            btnSleep.classList.add('hidden');
            if (btnWake) {
                btnWake.classList.remove('hidden');
                btnWake.textContent = `☀️ Despertar (${Math.round(gameState.data.energy || 0)}%)`;
            }

            if (window.activePhaserScene && typeof window.activePhaserScene.startSleep === 'function') {
                window.activePhaserScene.startSleep();
            }

            gameState.showMessage("Zzz... Dulces sueños bajo la luna estrellada 🌙");
        });
    }

    if (btnWake) {
        btnWake.addEventListener('click', () => {
            btnWake.classList.add('hidden');
            if (btnSleep) btnSleep.classList.remove('hidden');

            if (window.activePhaserScene && typeof window.activePhaserScene.wakeUp === 'function') {
                window.activePhaserScene.wakeUp();
            }

            // Completar o interrumpir el sueño de forma realista
            const res = gameState.completeSleepCycle();
            if (res.isFullNight) {
                // Al llegar al 100%, avanza el día y celebra con el modal matutino
                morningSummaryModal.open();
            } else {
                // Si despertó antes de tiempo, conserva su nivel de energía y no avanza el día
                audio.playPet();
                gameState.showMessage(`🥱 ¡Se despertó de su siesta con ${res.energy}% de energía!`, 3500);
            }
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

    // Iniciar TimeManager con degradación suave periódica
    gameState.startTimeManager();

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
