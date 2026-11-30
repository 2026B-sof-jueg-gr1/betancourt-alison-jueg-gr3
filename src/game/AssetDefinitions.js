/**
 * AssetDefinitions - Definiciones SVG limpias en Data URI y generador de texturas procedurales
 */

export const SVG_ASSETS = {
    puppy_base: `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 100 100">
    <path d="M 30,50 Q 30,90 50,90 Q 70,90 70,50 Z" fill="#d3a77d"/>
    <circle cx="50" cy="40" r="25" fill="#d3a77d"/>
    <ellipse cx="25" cy="40" rx="10" ry="20" fill="#a07855" transform="rotate(-15 25 40)"/>
    <ellipse cx="75" cy="40" rx="10" ry="20" fill="#a07855" transform="rotate(15 75 40)"/>
    <circle cx="40" cy="35" r="4" fill="#000"/>
    <circle cx="60" cy="35" r="4" fill="#000"/>
    <circle cx="33" cy="42" r="3" fill="#ffb6c1" opacity="0.8"/>
    <circle cx="67" cy="42" r="3" fill="#ffb6c1" opacity="0.8"/>
    <ellipse cx="50" cy="42" rx="5" ry="3" fill="#000"/>
    <path d="M 45,45 Q 50,50 55,45" stroke="#000" fill="transparent" stroke-width="2"/>
    <ellipse cx="40" cy="85" rx="8" ry="6" fill="#f0d5b6"/>
    <ellipse cx="60" cy="85" rx="8" ry="6" fill="#f0d5b6"/>
</svg>`,

    puppy_sleep: `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 100 100">
    <path d="M 30,50 Q 30,90 50,90 Q 70,90 70,50 Z" fill="#d3a77d"/>
    <circle cx="50" cy="40" r="25" fill="#d3a77d"/>
    <ellipse cx="25" cy="40" rx="10" ry="20" fill="#a07855" transform="rotate(-15 25 40)"/>
    <ellipse cx="75" cy="40" rx="10" ry="20" fill="#a07855" transform="rotate(15 75 40)"/>
    <path d="M 35,35 Q 40,38 45,35" stroke="#000" fill="transparent" stroke-width="2"/>
    <path d="M 55,35 Q 60,38 65,35" stroke="#000" fill="transparent" stroke-width="2"/>
    <circle cx="33" cy="42" r="3" fill="#ffb6c1" opacity="0.8"/>
    <circle cx="67" cy="42" r="3" fill="#ffb6c1" opacity="0.8"/>
    <ellipse cx="50" cy="42" rx="5" ry="3" fill="#000"/>
    <ellipse cx="40" cy="85" rx="8" ry="6" fill="#f0d5b6"/>
    <ellipse cx="60" cy="85" rx="8" ry="6" fill="#f0d5b6"/>
</svg>`,

    hat_cap: `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 100 100">
    <path d="M 25,30 Q 50,0 75,30 Z" fill="#ff4757"/>
    <rect x="25" y="25" width="60" height="5" rx="2" fill="#ff4757"/>
    <circle cx="50" cy="12" r="3" fill="#fff"/>
</svg>`,

    hat_party: `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 100 100">
    <polygon points="35,30 65,30 50,5" fill="#1e90ff"/>
    <circle cx="50" cy="3" r="4" fill="#ffd700"/>
    <path d="M 35,30 Q 50,35 65,30" fill="none" stroke="#ff4757" stroke-width="2"/>
</svg>`,

    glasses_sun: `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 100 100">
    <rect x="30" y="30" width="18" height="12" rx="4" fill="#2f3542"/>
    <rect x="52" y="30" width="18" height="12" rx="4" fill="#2f3542"/>
    <line x1="48" y1="35" x2="52" y2="35" stroke="#2f3542" stroke-width="2"/>
</svg>`,

    glasses_nerd: `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 100 100">
    <rect x="30" y="30" width="18" height="12" rx="2" fill="none" stroke="#000" stroke-width="2"/>
    <rect x="52" y="30" width="18" height="12" rx="2" fill="none" stroke="#000" stroke-width="2"/>
    <line x1="48" y1="35" x2="52" y2="35" stroke="#000" stroke-width="2"/>
</svg>`,

    neck_bowtie: `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 100 100">
    <polygon points="40,55 50,60 40,65" fill="#ff4757"/>
    <polygon points="60,55 50,60 60,65" fill="#ff4757"/>
    <circle cx="50" cy="60" r="3" fill="#ff6b81"/>
</svg>`,

    neck_scarf: `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 100 100">
    <path d="M 35,60 Q 50,65 65,60" fill="none" stroke="#ffa502" stroke-width="6" stroke-linecap="round"/>
    <path d="M 60,62 L 65,75" stroke="#ffa502" stroke-width="4" stroke-linecap="round"/>
</svg>`,

    ribbon_pink: `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 100 100">
    <polygon points="40,24 50,30 40,36" fill="#ff7675"/>
    <polygon points="60,24 50,30 60,36" fill="#ff7675"/>
    <circle cx="50" cy="30" r="4" fill="#fd79a8"/>
</svg>`
};

export function svgToDataUri(svgStr) {
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgStr);
}

export function generateProceduralTextures(scene) {
    // 1. Pelota de tenis con costuras
    if (!scene.textures.exists('ball')) {
        const cv = scene.textures.createCanvas('ball', 64, 64);
        const ctx = cv.getContext();
        const grad = ctx.createRadialGradient(24, 20, 4, 32, 32, 28);
        grad.addColorStop(0, '#f9ff85');
        grad.addColorStop(0.7, '#c2e600');
        grad.addColorStop(1, '#8fa800');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(32, 32, 28, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.arc(10, 32, 18, -Math.PI / 2, Math.PI / 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(54, 32, 18, Math.PI / 2, -Math.PI / 2);
        ctx.stroke();
        cv.refresh();
    }

    // 2. Burbuja de jabón con reflejo irisado
    if (!scene.textures.exists('bubble')) {
        const cv = scene.textures.createCanvas('bubble', 64, 64);
        const ctx = cv.getContext();
        const grad = ctx.createRadialGradient(26, 22, 2, 32, 32, 28);
        grad.addColorStop(0, 'rgba(255, 255, 255, 0.25)');
        grad.addColorStop(0.6, 'rgba(168, 220, 255, 0.4)');
        grad.addColorStop(0.9, 'rgba(255, 182, 220, 0.6)');
        grad.addColorStop(1, 'rgba(255, 255, 255, 0.9)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(32, 32, 28, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.beginPath();
        ctx.ellipse(22, 18, 7, 4, -Math.PI / 4, 0, Math.PI * 2);
        ctx.fill();
        cv.refresh();
    }

    // 3. Corazón kawaii
    if (!scene.textures.exists('heart')) {
        const cv = scene.textures.createCanvas('heart', 48, 48);
        const ctx = cv.getContext();
        ctx.fillStyle = '#ff477e';
        ctx.beginPath();
        ctx.moveTo(24, 40);
        ctx.bezierCurveTo(8, 26, 4, 16, 4, 10);
        ctx.bezierCurveTo(4, 2, 14, 0, 24, 8);
        ctx.bezierCurveTo(34, 0, 44, 2, 44, 10);
        ctx.bezierCurveTo(44, 16, 40, 26, 24, 40);
        ctx.fill();

        ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
        ctx.beginPath();
        ctx.ellipse(14, 10, 4, 2, -Math.PI / 4, 0, Math.PI * 2);
        ctx.fill();
        cv.refresh();
    }

    // 4. Estrella de brillo
    if (!scene.textures.exists('star')) {
        const cv = scene.textures.createCanvas('star', 48, 48);
        const ctx = cv.getContext();
        ctx.fillStyle = '#ffd125';
        ctx.beginPath();
        ctx.moveTo(24, 4);
        ctx.quadraticCurveTo(24, 24, 4, 24);
        ctx.quadraticCurveTo(24, 24, 24, 44);
        ctx.quadraticCurveTo(24, 24, 44, 24);
        ctx.quadraticCurveTo(24, 24, 24, 4);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(24, 24, 4, 0, Math.PI * 2);
        ctx.fill();
        cv.refresh();
    }

    // 5. Esponja de baño
    if (!scene.textures.exists('sponge')) {
        const cv = scene.textures.createCanvas('sponge', 64, 48);
        const ctx = cv.getContext();
        ctx.fillStyle = '#f6b93b';
        ctx.beginPath();
        if (ctx.roundRect) {
            ctx.roundRect(4, 4, 56, 40, 12);
        } else {
            ctx.rect(4, 4, 56, 40);
        }
        ctx.fill();
        ctx.strokeStyle = '#e58e26';
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.fillStyle = '#e58e26';
        [[16, 16, 3], [28, 14, 2.5], [44, 18, 3.5], [20, 28, 2], [36, 26, 4], [48, 32, 2.5], [26, 36, 3]].forEach(([x, y, r]) => {
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fill();
        });
        cv.refresh();
    }

    // 6. Nube suave
    if (!scene.textures.exists('cloud')) {
        const cv = scene.textures.createCanvas('cloud', 120, 60);
        const ctx = cv.getContext();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
        ctx.beginPath();
        ctx.arc(35, 38, 20, 0, Math.PI * 2);
        ctx.arc(60, 28, 26, 0, Math.PI * 2);
        ctx.arc(88, 36, 20, 0, Math.PI * 2);
        ctx.fill();
        cv.refresh();
    }

    // 7. Partícula Zzz
    if (!scene.textures.exists('zzz')) {
        const cv = scene.textures.createCanvas('zzz', 40, 40);
        const ctx = cv.getContext();
        ctx.fillStyle = '#a5b1c2';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Z', 20, 20);
        cv.refresh();
    }
}
