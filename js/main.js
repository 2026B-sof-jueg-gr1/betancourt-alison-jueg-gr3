
// Global state
window.gameState = loadState();
window.messageTimeout = null;

// Mapa de correspondencia entre pantallas HTML y Escenas Phaser
const SCENE_MAP = {
    'screen-room': 'RoomScene',
    'screen-bath': 'BathScene',
    'screen-wardrobe': 'WardrobeScene',
    'screen-play': 'PlayScene',
    'screen-sleep': 'SleepScene'
};

document.addEventListener('DOMContentLoaded', () => {
    // Si ya tiene nombre registrado, arrancar juego
    if (!window.gameState.name) {
        document.getElementById('start-screen').classList.add('active');
        document.getElementById('game-container').classList.add('hidden');
    } else {
        startGame();
    }
    
    // Botones de pantalla inicial
    document.getElementById('btn-start').addEventListener('click', () => {
        document.getElementById('name-modal').classList.remove('hidden');
    });
    
    document.getElementById('btn-how-to').addEventListener('click', () => {
        alert("¡Bienvenido a Mi Perrito! Cuida a tu mascota: báñala con espuma interactiva, ponle accesorios kawaii, juega al parque lanzando la pelota con físicas, y hazlo descansar de noche. ¡Interactúa directamente en la pantalla!");
    });
    
    // Guardar nombre y empezar
    document.getElementById('btn-save-name').addEventListener('click', () => {
        const nameInput = document.getElementById('pet-name-input').value.trim();
        if (nameInput) {
            window.gameState.name = nameInput;
            saveState(window.gameState);
            document.getElementById('start-screen').classList.remove('active');
            document.getElementById('name-modal').classList.add('hidden');
            startGame();
            showPuppyMessage(`¡Hola! Soy tu perrito ${nameInput}`);
        }
    });
    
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

            // Cambiar de escena en Phaser 3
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
        if (!isSleeping) {
            updateStat('energy', -1);
            updateStat('happiness', -1);
            updateStat('cleanliness', -0.5);
        }
    }, 15000);
});

function startGame() {
    document.getElementById('game-container').classList.remove('hidden');
    document.getElementById('start-screen').classList.remove('active');
    updateAllBars();
    
    const dayEl = document.getElementById('day-num');
    if (dayEl) dayEl.textContent = window.gameState.days;
    
    applyAccessoriesToAll();

    // Arrancar el motor Phaser 3
    if (!window.phaserGame && typeof window.initPhaserGame === 'function') {
        window.initPhaserGame();
    }
}

window.updateStat = function(stat, amount, setExact = false) {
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
    const barH = document.getElementById('bar-happiness');
    const barC = document.getElementById('bar-cleanliness');
    const barE = document.getElementById('bar-energy');
    
    if (barH) barH.style.width = window.gameState.happiness + '%';
    if (barC) barC.style.width = window.gameState.cleanliness + '%';
    if (barE) barE.style.width = window.gameState.energy + '%';
}
