import * as Phaser from 'phaser';
window.Phaser = Phaser;

import './assets.js';
import { loadState, saveState } from './storage.js';
import { initPhaserGame, switchPhaserScene } from './game.js';
import { interactWithPuppy, showPuppyMessage, applyAccessoriesToAll } from './puppy.js';
import { initBathroom } from './bathroom.js';
import { initWardrobe } from './wardrobe.js';
import { initActivities, isSleeping } from './activities.js';

// Global state
window.gameState = loadState();
window.messageTimeout = null;
window.saveState = saveState;
window.loadState = loadState;
window.interactWithPuppy = interactWithPuppy;
window.showPuppyMessage = showPuppyMessage;
window.applyAccessoriesToAll = applyAccessoriesToAll;
window.initPhaserGame = initPhaserGame;
window.switchPhaserScene = switchPhaserScene;

// Mapa de correspondencia entre pantallas HTML y Escenas Phaser
const SCENE_MAP = {
    'screen-room': 'RoomScene',
    'screen-bath': 'BathScene',
    'screen-wardrobe': 'WardrobeScene',
    'screen-play': 'PlayScene',
    'screen-sleep': 'SleepScene'
};

function initApp() {
    // Si ya tiene nombre registrado, arrancar juego
    if (!window.gameState || !window.gameState.name) {
        const startScreen = document.getElementById('start-screen');
        const gameContainer = document.getElementById('game-container');
        if (startScreen) startScreen.classList.add('active');
        if (gameContainer) gameContainer.classList.add('hidden');
    } else {
        startGame();
    }
    
    // Botones de pantalla inicial
    const btnStart = document.getElementById('btn-start');
    if (btnStart) {
        btnStart.addEventListener('click', () => {
            const nameModal = document.getElementById('name-modal');
            if (nameModal) nameModal.classList.remove('hidden');
        });
    }
    
    const btnHowTo = document.getElementById('btn-how-to');
    if (btnHowTo) {
        btnHowTo.addEventListener('click', () => {
            alert("¡Bienvenido a Mi Perrito! Cuida a tu mascota: báñala con espuma interactiva, ponle accesorios kawaii, juega al parque lanzando la pelota con físicas, y hazlo descansar de noche. ¡Interactúa directamente en la pantalla!");
        });
    }
    
    // Guardar nombre y empezar
    const btnSaveName = document.getElementById('btn-save-name');
    if (btnSaveName) {
        btnSaveName.addEventListener('click', () => {
            const input = document.getElementById('pet-name-input');
            const nameInput = input ? input.value.trim() : "";
            if (nameInput) {
                window.gameState.name = nameInput;
                saveState(window.gameState);
                const startScreen = document.getElementById('start-screen');
                const nameModal = document.getElementById('name-modal');
                if (startScreen) startScreen.classList.remove('active');
                if (nameModal) nameModal.classList.add('hidden');
                startGame();
                showPuppyMessage(`¡Hola! Soy tu perrito ${nameInput}`);
            }
        });
    }
    
    // Navegación entre actividades y cambio de escena Phaser
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-target');
            
            // Botón activo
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
            if (phaserSceneName && typeof window.switchPhaserScene === 'function') {
                window.switchPhaserScene(phaserSceneName);
            }
        });
    });
    
    // Inicializar módulos de interfaz
    if (typeof initBathroom === 'function') initBathroom();
    if (typeof initWardrobe === 'function') initWardrobe();
    if (typeof initActivities === 'function') initActivities();
    
    // Disminución natural de necesidades en el tiempo
    setInterval(() => {
        if (!window.isSleeping) {
            updateStat('energy', -1);
            updateStat('happiness', -1);
            updateStat('cleanliness', -0.5);
        }
    }, 15000);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

function startGame() {
    const gameContainer = document.getElementById('game-container');
    const startScreen = document.getElementById('start-screen');
    if (gameContainer) gameContainer.classList.remove('hidden');
    if (startScreen) startScreen.classList.remove('active');
    
    updateAllBars();
    
    const dayEl = document.getElementById('day-num');
    if (dayEl && window.gameState) dayEl.textContent = window.gameState.days;
    
    applyAccessoriesToAll();

    // Arrancar el motor Phaser 4
    if (!window.phaserGame && typeof window.initPhaserGame === 'function') {
        window.initPhaserGame();
    }
}

window.updateStat = function(stat, amount, setExact = false) {
    if (!window.gameState) return;

    if (setExact) {
        window.gameState[stat] = amount;
    } else {
        window.gameState[stat] += amount;
    }
    
    // Limitar entre 0 y 100
    if (window.gameState[stat] > 100) window.gameState[stat] = 100;
    if (window.gameState[stat] < 0) window.gameState[stat] = 0;
    
    updateAllBars();
    saveState(window.gameState);
};

function updateAllBars() {
    if (!window.gameState) return;
    const barH = document.getElementById('bar-happiness');
    const barC = document.getElementById('bar-cleanliness');
    const barE = document.getElementById('bar-energy');
    
    if (barH) barH.style.width = window.gameState.happiness + '%';
    if (barC) barC.style.width = window.gameState.cleanliness + '%';
    if (barE) barE.style.width = window.gameState.energy + '%';
}

export { startGame, updateAllBars };
