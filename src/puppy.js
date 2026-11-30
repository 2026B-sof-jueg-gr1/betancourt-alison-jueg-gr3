
const MESSAGES = [
    "¡Guau, guau!",
    "¡Hola, humano!",
    "¡Me gusta que me acaricies!",
    "¿Jugamos?",
    "¡Estoy muy feliz contigo!",
    "¡Eres el mejor dueño del mundo!",
    "¡Mírame qué guapo estoy!"
];

function interactWithPuppy() {
    if (window.gameState && window.gameState.energy < 20) {
        showPuppyMessage("Estoy muy cansado... zZz");
        return;
    }
    
    // Animar en Phaser con rebote elástico y corazones
    if (window.activePhaserScene && window.activePhaserScene.puppy) {
        window.activePhaserScene.puppy.pet();
    }
    
    // Incrementar felicidad
    if (typeof window.updateStat === 'function') {
        window.updateStat('happiness', 5);
    }
    
    // Mensaje aleatorio
    const msg = MESSAGES[Math.floor(Math.random() * MESSAGES.length)];
    let petName = window.gameState ? window.gameState.name : "";
    if (petName) {
        showPuppyMessage(msg.replace("humano", "mi dueño favorito").replace("Guau", "Guau, ¡soy " + petName + "!"));
    } else {
        showPuppyMessage(msg);
    }
}

function showPuppyMessage(text) {
    const bubble = document.getElementById('puppy-message');
    if (!bubble) return;
    
    bubble.textContent = text;
    bubble.classList.remove('hidden');
    
    if (window.messageTimeout) clearTimeout(window.messageTimeout);
    
    window.messageTimeout = setTimeout(() => {
        bubble.classList.add('hidden');
    }, 3200);
}

function applyAccessoriesToAll() {
    const state = window.gameState;
    
    // Sincronizar capas DOM si existen
    const layers = document.querySelectorAll('.accessories-layer');
    layers.forEach(layer => {
        layer.innerHTML = '';
        if (state && state.accessories) {
            Object.values(state.accessories).forEach(accId => {
                if (accId) {
                    const img = document.createElement('img');
                    img.src = `assets/clothes/${accId}.svg`;
                    img.className = 'accessory-img';
                    layer.appendChild(img);
                }
            });
        }
    });

    // Sincronizar en tiempo real con Phaser
    if (window.activePhaserScene && typeof window.activePhaserScene.updateAccessories === 'function') {
        window.activePhaserScene.updateAccessories();
    }
}

export { MESSAGES, interactWithPuppy, showPuppyMessage, applyAccessoriesToAll };
window.interactWithPuppy = interactWithPuppy;
window.showPuppyMessage = showPuppyMessage;
window.applyAccessoriesToAll = applyAccessoriesToAll;
