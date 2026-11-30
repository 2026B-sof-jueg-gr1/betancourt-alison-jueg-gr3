
let isSleeping = false;
let sleepInterval;

function initActivities() {
    // Play (Jugar a la pelota)
    const btnThrow = document.getElementById('btn-throw-ball');
    if (btnThrow) {
        btnThrow.addEventListener('click', () => {
            if (window.gameState && window.gameState.energy < 15) {
                if (typeof window.showPuppyMessage === 'function') {
                    window.showPuppyMessage("Estoy muy cansado para jugar... zZz");
                }
                return;
            }
            
            btnThrow.disabled = true;
            
            // Lanzamiento físico en Phaser
            if (window.activePhaserScene && typeof window.activePhaserScene.launchBallFromButton === 'function') {
                window.activePhaserScene.launchBallFromButton();
            } else {
                // Fallback de seguridad
                setTimeout(() => {
                    if (typeof window.updateStat === 'function') {
                        window.updateStat('happiness', 15);
                        window.updateStat('energy', -10);
                        window.updateStat('cleanliness', -5);
                    }
                    if (typeof window.showPuppyMessage === 'function') {
                        window.showPuppyMessage("¡Qué divertido!");
                    }
                    btnThrow.disabled = false;
                }, 1500);
            }
        });
    }
    
    // Sleep (Dormir y regenerar energía)
    const btnSleep = document.getElementById('btn-sleep');
    const btnWake = document.getElementById('btn-wake');
    
    if (btnSleep) {
        btnSleep.addEventListener('click', () => {
            isSleeping = true;
            btnSleep.classList.add('hidden');
            if (btnWake) btnWake.classList.remove('hidden');
            
            // Animación y ambiente nocturno en Phaser
            if (window.activePhaserScene && typeof window.activePhaserScene.startSleep === 'function') {
                window.activePhaserScene.startSleep();
            }
            
            // Recuperación gradual de energía
            if (sleepInterval) clearInterval(sleepInterval);
            sleepInterval = setInterval(() => {
                if (window.gameState && window.gameState.energy < 100) {
                    if (typeof window.updateStat === 'function') {
                        window.updateStat('energy', 5);
                    }
                }
            }, 2000);

            if (typeof window.showPuppyMessage === 'function') {
                window.showPuppyMessage("Zzz... hora de descansar");
            }
        });
    }
    
    if (btnWake) {
        btnWake.addEventListener('click', () => {
            isSleeping = false;
            btnWake.classList.add('hidden');
            if (btnSleep) btnSleep.classList.remove('hidden');
            
            if (sleepInterval) clearInterval(sleepInterval);

            // Despertar alegre en Phaser
            if (window.activePhaserScene && typeof window.activePhaserScene.wakeUp === 'function') {
                window.activePhaserScene.wakeUp();
            }
            
            if (typeof window.showPuppyMessage === 'function') {
                window.showPuppyMessage("¡Buenos días! ¡Estoy lleno de energía!");
            }
        });
    }
}

export { isSleeping, sleepInterval, initActivities };
window.isSleeping = isSleeping;
window.initActivities = initActivities;
