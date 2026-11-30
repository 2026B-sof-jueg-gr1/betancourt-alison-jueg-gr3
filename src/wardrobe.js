
const ACCESSORIES = [
    { id: 'hat_cap', name: 'Gorra', type: 'head', icon: '🧢' },
    { id: 'hat_party', name: 'Gorro Fiesta', type: 'head', icon: '🥳' },
    { id: 'glasses_sun', name: 'Gafas Sol', type: 'face', icon: '🕶️' },
    { id: 'glasses_nerd', name: 'Lentes', type: 'face', icon: '🤓' },
    { id: 'neck_bowtie', name: 'Corbatín', type: 'neck', icon: '👔' },
    { id: 'neck_scarf', name: 'Pañoleta', type: 'neck', icon: '🧣' }
];

function initWardrobe() {
    const grid = document.getElementById('accessories-grid');
    if (!grid) return;
    grid.innerHTML = '';
    
    ACCESSORIES.forEach(acc => {
        const card = document.createElement('div');
        card.className = 'item-card';
        card.setAttribute('data-id', acc.id);
        card.innerHTML = `
            <div style="font-size: 2rem;">${acc.icon}</div>
            <p>${acc.name}</p>
        `;
        card.addEventListener('click', () => equipAccessory(acc.type, acc.id));
        grid.appendChild(card);
    });
    
    const btnRemove = document.getElementById('btn-remove-clothes');
    if (btnRemove) {
        btnRemove.addEventListener('click', () => {
            if (window.gameState) {
                window.gameState.accessories = { head: null, face: null, neck: null };
                if (typeof window.applyAccessoriesToAll === 'function') {
                    window.applyAccessoriesToAll();
                }
                if (typeof window.saveState === 'function') {
                    window.saveState(window.gameState);
                }
                updateWardrobeCardStates();
            }
            if (window.activePhaserScene && typeof window.activePhaserScene.updateAccessories === 'function') {
                window.activePhaserScene.updateAccessories();
            }
        });
    }

    updateWardrobeCardStates();
}

function equipAccessory(type, id) {
    if (!window.gameState) return;

    if (window.gameState.accessories[type] === id) {
        window.gameState.accessories[type] = null; // desequipar si ya está equipado
    } else {
        window.gameState.accessories[type] = id;
    }
    
    if (typeof window.applyAccessoriesToAll === 'function') {
        window.applyAccessoriesToAll();
    }
    if (typeof window.saveState === 'function') {
        window.saveState(window.gameState);
    }
    updateWardrobeCardStates();
    
    // Notificar a Phaser para efectos de brillo y actualización inmediata
    if (window.activePhaserScene) {
        if (typeof window.activePhaserScene.onAccessoryEquipped === 'function') {
            window.activePhaserScene.onAccessoryEquipped();
        } else if (typeof window.activePhaserScene.updateAccessories === 'function') {
            window.activePhaserScene.updateAccessories();
        }
    }
}

function updateWardrobeCardStates() {
    const acc = window.gameState ? window.gameState.accessories : {};
    const equipped = Object.values(acc || {});
    document.querySelectorAll('.item-card').forEach(card => {
        const id = card.getAttribute('data-id');
        if (equipped.includes(id)) {
            card.classList.add('equipped');
        } else {
            card.classList.remove('equipped');
        }
    });
}

export { ACCESSORIES, initWardrobe, equipAccessory, updateWardrobeCardStates };
window.ACCESSORIES = ACCESSORIES;
window.initWardrobe = initWardrobe;
window.equipAccessory = equipAccessory;
window.updateWardrobeCardStates = updateWardrobeCardStates;
