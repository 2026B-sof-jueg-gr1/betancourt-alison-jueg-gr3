
let isBathing = false;
let bathProgress = 0;
let spongeClicks = 0;

function initBathroom() {
    const btnStart = document.getElementById('btn-start-bath');
    const btnSponge = document.getElementById('btn-sponge');
    const btnDry = document.getElementById('btn-dry');
    const progressContainer = document.getElementById('bath-progress');
    const bathBar = document.getElementById('bath-bar');
    
    if (!btnStart || !btnSponge || !btnDry) return;

    btnStart.addEventListener('click', () => {
        if (window.gameState && window.gameState.cleanliness >= 100) {
            if (typeof window.showPuppyMessage === 'function') {
                window.showPuppyMessage("¡Ya estoy muy limpio!");
            }
            return;
        }
        isBathing = true;
        bathProgress = 0;
        spongeClicks = 0;
        if (bathBar) bathBar.style.width = '0%';
        
        btnStart.classList.add('hidden');
        btnSponge.classList.remove('hidden');
        if (progressContainer) progressContainer.classList.remove('hidden');
        if (typeof window.showPuppyMessage === 'function') {
            window.showPuppyMessage("¡Hora del baño! Usa la esponja o frótame");
        }
    });
    
    btnSponge.addEventListener('click', () => {
        if (!isBathing) return;
        spongeClicks++;
        bathProgress = Math.min(100, spongeClicks * 20); // 5 clics para terminar
        if (bathBar) bathBar.style.width = `${bathProgress}%`;
        
        // Efecto en Phaser si la escena de baño está activa
        if (window.activePhaserScene && typeof window.activePhaserScene.washActionFromButton === 'function') {
            window.activePhaserScene.washActionFromButton();
        }
        
        if (bathProgress >= 100) {
            isBathing = false;
            btnSponge.classList.add('hidden');
            btnDry.classList.remove('hidden');
            if (typeof window.showPuppyMessage === 'function') {
                window.showPuppyMessage("¡Qué limpio quedé! Sécamelo por favor");
            }
        }
    });
    
    btnDry.addEventListener('click', () => {
        btnDry.classList.add('hidden');
        if (progressContainer) progressContainer.classList.add('hidden');
        btnStart.classList.remove('hidden');
        
        // Celebración de secado con estrellas en Phaser
        if (window.activePhaserScene && typeof window.activePhaserScene.dryCelebration === 'function') {
            window.activePhaserScene.dryCelebration();
        }

        if (typeof window.updateStat === 'function') {
            window.updateStat('cleanliness', 100, true);
            window.updateStat('happiness', 10);
        }
        if (typeof window.showPuppyMessage === 'function') {
            window.showPuppyMessage("¡Qué rico baño! Quedé brillante ✨");
        }
    });
}

export { isBathing, bathProgress, spongeClicks, initBathroom };
window.initBathroom = initBathroom;
