/**
 * AssetDefinitions - Definiciones SVG limpias en Data URI y generador de texturas procedurales 2.5D
 * Estilo: Cozy Illustrated 2.5D con sombreado suave, oclusión ambiental y expresiones dinámicas
 */

export const SVG_ASSETS = {
    // Sombrero deportivo
    hat_cap: `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 100 100">
    <path d="M 25,32 Q 50,4 75,32 Z" fill="#ff6b81"/>
    <path d="M 25,32 Q 50,18 75,32" fill="#ee5253"/>
    <rect x="22" y="28" width="66" height="6" rx="3" fill="#ff4757"/>
    <circle cx="50" cy="14" r="3.5" fill="#fff"/>
</svg>`,

    // Gorro de fiesta de cumpleaños
    hat_party: `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 100 100">
    <polygon points="34,32 66,32 50,4" fill="#54a0ff"/>
    <polygon points="40,32 60,32 50,4" fill="#2e86de"/>
    <circle cx="50" cy="3" r="4.5" fill="#ffd32a"/>
    <circle cx="45" cy="18" r="2" fill="#ff9ff3"/>
    <circle cx="55" cy="24" r="2.5" fill="#feca57"/>
    <path d="M 34,32 Q 50,36 66,32" fill="none" stroke="#ff6b6b" stroke-width="2.5"/>
</svg>`,

    // Lentes de sol cool
    glasses_sun: `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 100 100">
    <rect x="28" y="28" width="20" height="14" rx="5" fill="#2f3542"/>
    <rect x="52" y="28" width="20" height="14" rx="5" fill="#2f3542"/>
    <path d="M 30,31 L 44,40" stroke="rgba(255,255,255,0.45)" stroke-width="2" stroke-linecap="round"/>
    <path d="M 54,31 L 68,40" stroke="rgba(255,255,255,0.45)" stroke-width="2" stroke-linecap="round"/>
    <line x1="48" y1="33" x2="52" y2="33" stroke="#2f3542" stroke-width="3"/>
</svg>`,

    // Gafas redondas cute
    glasses_nerd: `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 100 100">
    <circle cx="38" cy="35" r="9" fill="none" stroke="#57606f" stroke-width="2.5"/>
    <circle cx="62" cy="35" r="9" fill="none" stroke="#57606f" stroke-width="2.5"/>
    <line x1="47" y1="35" x2="53" y2="35" stroke="#57606f" stroke-width="2.5"/>
</svg>`,

    // Corbatín elegante
    neck_bowtie: `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 100 100">
    <polygon points="38,56 49,60 38,65" fill="#ff4757"/>
    <polygon points="62,56 51,60 62,65" fill="#ff4757"/>
    <circle cx="50" cy="60" r="3.5" fill="#ff6b81"/>
</svg>`,

    // Bufanda cálida menta
    neck_scarf: `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 100 100">
    <path d="M 33,58 Q 50,65 67,58" fill="none" stroke="#1dd1a1" stroke-width="7" stroke-linecap="round"/>
    <path d="M 33,58 Q 50,65 67,58" fill="none" stroke="#10ac84" stroke-width="2" stroke-linecap="round"/>
    <path d="M 60,60 L 65,74" stroke="#1dd1a1" stroke-width="5" stroke-linecap="round"/>
</svg>`,

    // Lazo rosado pastel
    ribbon_pink: `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 100 100">
    <polygon points="38,22 49,28 38,34" fill="#ff7675"/>
    <polygon points="62,22 51,28 62,34" fill="#ff7675"/>
    <circle cx="50" cy="28" r="4" fill="#fd79a8"/>
</svg>`,

    // Pijama Estrellada (Bono de Sueño y Vínculo)
    pajama_stars: `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 100 100">
    <path d="M 32,44 Q 22,75 28,94 Q 60,98 92,94 Q 98,75 88,44 Z" fill="#2c3e50" opacity="0.95"/>
    <path d="M 40,44 Q 60,52 80,44" stroke="#f1c40f" stroke-width="2.5" fill="none"/>
    <circle cx="45" cy="62" r="3.5" fill="#f1c40f"/>
    <circle cx="72" cy="58" r="3" fill="#f1c40f"/>
    <circle cx="58" cy="78" r="3.5" fill="#f1c40f"/>
    <circle cx="38" cy="82" r="2.5" fill="#ffffff"/>
    <circle cx="78" cy="78" r="2.5" fill="#ffffff"/>
</svg>`,

    // Pijama Osito Cálido
    pajama_bear: `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 100 100">
    <path d="M 32,44 Q 22,75 28,94 Q 60,98 92,94 Q 98,75 88,44 Z" fill="#e74c3c" opacity="0.95"/>
    <ellipse cx="60" cy="70" rx="18" ry="14" fill="#ffebee"/>
    <path d="M 54,68 C 54,63 66,63 66,68 C 66,74 60,78 60,78 C 60,78 54,74 54,68 Z" fill="#e91e63"/>
</svg>`,

    // Suéter de rayas pastel
    sweater_stripes: `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 100 100">
    <path d="M 32,44 Q 22,75 28,94 Q 60,98 92,94 Q 98,75 88,44 Z" fill="#F8C8DC" opacity="0.95"/>
    <path d="M 28,60 Q 60,65 92,60" stroke="#A8E6CF" stroke-width="7" stroke-linecap="round" fill="none"/>
    <path d="M 28,76 Q 60,81 92,76" stroke="#DDD2F5" stroke-width="7" stroke-linecap="round" fill="none"/>
    <path d="M 36,44 Q 60,50 84,44" stroke="#ff7675" stroke-width="3" fill="none"/>
</svg>`,

    // Capa de heroína
    cape_hero: `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 100 100">
    <path d="M 35,46 Q 18,80 22,96 Q 60,92 98,96 Q 102,80 85,46 Z" fill="#9b59b6" opacity="0.95"/>
    <circle cx="60" cy="48" r="5" fill="#f1c40f"/>
</svg>`
};

export function svgToDataUri(svgStr) {
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgStr);
}

/**
 * Generador procedural Canvas 2.5D para la perrita, expresiones y entorno
 */
export function generateProceduralTextures(scene) {
    // =========================================================================
    // 1. ANATOMÍA 2.5D DE LA PERRITA (Cuerpo, Cabeza, Orejas, Cola)
    // =========================================================================

    // 1.1 Sombra con Ambient Occlusion difuso
    if (!scene.textures.exists('puppy_ao_shadow')) {
        const cv = scene.textures.createCanvas('puppy_ao_shadow', 140, 50);
        const ctx = cv.getContext();
        const grad = ctx.createRadialGradient(70, 25, 5, 70, 25, 65);
        grad.addColorStop(0, 'rgba(40, 30, 25, 0.35)');
        grad.addColorStop(0.6, 'rgba(60, 45, 35, 0.15)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(70, 25, 65, 20, 0, 0, Math.PI * 2);
        ctx.fill();
        cv.refresh();
    }

    // 1.2 Cuerpo 2.5D Limpio (con degradado de volumen y pancita suave)
    if (!scene.textures.exists('puppy_body_clean')) {
        const cv = scene.textures.createCanvas('puppy_body_clean', 120, 110);
        const ctx = cv.getContext();

        // Oclusión ambiental entre patas y cuerpo
        const aoGrad = ctx.createRadialGradient(60, 95, 10, 60, 95, 45);
        aoGrad.addColorStop(0, '#8c5e3c');
        aoGrad.addColorStop(1, 'transparent');
        ctx.fillStyle = aoGrad;
        ctx.beginPath();
        ctx.ellipse(60, 95, 42, 12, 0, 0, Math.PI * 2);
        ctx.fill();

        // Patitas traseras (apoyo)
        ctx.fillStyle = '#b88358';
        ctx.beginPath();
        ctx.ellipse(28, 92, 14, 10, -0.15, 0, Math.PI * 2);
        ctx.ellipse(92, 92, 14, 10, 0.15, 0, Math.PI * 2);
        ctx.fill();

        // Cuerpo principal con degradado cálido 2.5D
        const bodyGrad = ctx.createLinearGradient(60, 10, 60, 100);
        bodyGrad.addColorStop(0, '#e5be97');
        bodyGrad.addColorStop(0.5, '#d3a77d');
        bodyGrad.addColorStop(1, '#be8f65');
        ctx.fillStyle = bodyGrad;
        ctx.beginPath();
        ctx.moveTo(34, 40);
        ctx.bezierCurveTo(24, 75, 28, 96, 60, 96);
        ctx.bezierCurveTo(92, 96, 96, 75, 86, 40);
        ctx.bezierCurveTo(75, 25, 45, 25, 34, 40);
        ctx.fill();

        // Pancita suave color crema pastel
        const bellyGrad = ctx.createRadialGradient(60, 72, 5, 60, 72, 28);
        bellyGrad.addColorStop(0, '#FFF5E4');
        bellyGrad.addColorStop(0.8, '#FFE7C7');
        bellyGrad.addColorStop(1, 'rgba(255, 231, 199, 0)');
        ctx.fillStyle = bellyGrad;
        ctx.beginPath();
        ctx.ellipse(60, 72, 24, 20, 0, 0, Math.PI * 2);
        ctx.fill();

        // Patitas delanteras con relieve
        ctx.fillStyle = '#f5dfc6';
        ctx.beginPath();
        ctx.ellipse(45, 96, 9, 7, 0, 0, Math.PI * 2);
        ctx.ellipse(75, 96, 9, 7, 0, 0, Math.PI * 2);
        ctx.fill();

        // Almohadillas sutiles
        ctx.fillStyle = '#ffccd5';
        ctx.beginPath();
        ctx.arc(45, 96, 2.5, 0, Math.PI * 2);
        ctx.arc(75, 96, 2.5, 0, Math.PI * 2);
        ctx.fill();

        cv.refresh();
    }

    // 1.3 Cuerpo 2.5D Sucio / Despeinado (Capítulo 1 / Rescate)
    if (!scene.textures.exists('puppy_body_dirty')) {
        const cv = scene.textures.createCanvas('puppy_body_dirty', 120, 110);
        const ctx = cv.getContext();

        // Dibujar base del cuerpo ligeramente apagada
        const bodyGrad = ctx.createLinearGradient(60, 10, 60, 100);
        bodyGrad.addColorStop(0, '#cc9e75');
        bodyGrad.addColorStop(0.5, '#ba8a61');
        bodyGrad.addColorStop(1, '#a6764e');
        ctx.fillStyle = bodyGrad;
        ctx.beginPath();
        ctx.moveTo(34, 40);
        ctx.bezierCurveTo(20, 75, 26, 96, 60, 96);
        ctx.bezierCurveTo(94, 96, 100, 75, 86, 40);
        ctx.bezierCurveTo(75, 25, 45, 25, 34, 40);
        ctx.fill();

        // Mechones despeinados en los flancos
        ctx.fillStyle = '#a6764e';
        [[25, 60], [28, 75], [92, 58], [90, 74]].forEach(([x, y]) => {
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x - 5, y + 4);
            ctx.lineTo(x, y + 8);
            ctx.fill();
        });

        // Manchas de tierra / polvo orgánico
        ctx.fillStyle = 'rgba(92, 64, 51, 0.45)';
        [[45, 55, 7, 5], [72, 62, 9, 6], [58, 80, 8, 4], [35, 82, 6, 4], [80, 75, 7, 5]].forEach(([x, y, rx, ry]) => {
            ctx.beginPath();
            ctx.ellipse(x, y, rx, ry, 0.2, 0, Math.PI * 2);
            ctx.fill();
        });

        cv.refresh();
    }

    // 1.4 Cabeza 2.5D Ilustrada
    if (!scene.textures.exists('puppy_head_base')) {
        const cv = scene.textures.createCanvas('puppy_head_base', 120, 100);
        const ctx = cv.getContext();

        // Oclusión ambiental bajo la barbilla
        const aoGrad = ctx.createRadialGradient(60, 80, 5, 60, 80, 30);
        aoGrad.addColorStop(0, 'rgba(100, 65, 40, 0.35)');
        aoGrad.addColorStop(1, 'transparent');
        ctx.fillStyle = aoGrad;
        ctx.beginPath();
        ctx.ellipse(60, 80, 35, 12, 0, 0, Math.PI * 2);
        ctx.fill();

        // Volumen de la cabeza con gradiente esférico suave
        const headGrad = ctx.createRadialGradient(50, 42, 6, 60, 50, 48);
        headGrad.addColorStop(0, '#f2d1af');
        headGrad.addColorStop(0.65, '#d3a77d');
        headGrad.addColorStop(1, '#bd8f66');
        ctx.fillStyle = headGrad;
        ctx.beginPath();
        ctx.ellipse(60, 50, 45, 38, 0, 0, Math.PI * 2);
        ctx.fill();

        // Mancha de pelaje suave en el rostro (kawaii muzzle)
        const muzzleGrad = ctx.createRadialGradient(60, 60, 4, 60, 60, 22);
        muzzleGrad.addColorStop(0, '#FFF6EB');
        muzzleGrad.addColorStop(0.8, '#FFE9D1');
        muzzleGrad.addColorStop(1, 'rgba(255, 233, 209, 0)');
        ctx.fillStyle = muzzleGrad;
        ctx.beginPath();
        ctx.ellipse(60, 60, 20, 15, 0, 0, Math.PI * 2);
        ctx.fill();

        // Naricita suave con brillo especular
        ctx.fillStyle = '#2d1b10';
        ctx.beginPath();
        ctx.ellipse(60, 54, 6.5, 4.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(58.5, 52.8, 1.6, 0, Math.PI * 2);
        ctx.fill();

        // Rubor rosado pastel en las mejillas
        ctx.fillStyle = 'rgba(255, 182, 193, 0.75)';
        ctx.beginPath();
        ctx.ellipse(34, 58, 8, 5, 0, 0, Math.PI * 2);
        ctx.ellipse(86, 58, 8, 5, 0, 0, Math.PI * 2);
        ctx.fill();

        cv.refresh();
    }

    // 1.5 Orejas articuladas independientes (para física secundaria elástica)
    if (!scene.textures.exists('puppy_ear_left')) {
        const cv = scene.textures.createCanvas('puppy_ear_left', 40, 65);
        const ctx = cv.getContext();

        const earGrad = ctx.createLinearGradient(10, 0, 30, 60);
        earGrad.addColorStop(0, '#a07855');
        earGrad.addColorStop(0.7, '#8b6342');
        earGrad.addColorStop(1, '#704c30');
        ctx.fillStyle = earGrad;
        ctx.beginPath();
        ctx.moveTo(28, 5);
        ctx.bezierCurveTo(4, 18, 2, 48, 16, 60);
        ctx.bezierCurveTo(26, 64, 38, 45, 34, 15);
        ctx.closePath();
        ctx.fill();

        // Interior suave de la orejita
        ctx.fillStyle = 'rgba(255, 205, 210, 0.55)';
        ctx.beginPath();
        ctx.ellipse(22, 34, 7, 18, -0.15, 0, Math.PI * 2);
        ctx.fill();

        cv.refresh();
    }

    if (!scene.textures.exists('puppy_ear_right')) {
        const cv = scene.textures.createCanvas('puppy_ear_right', 40, 65);
        const ctx = cv.getContext();

        const earGrad = ctx.createLinearGradient(30, 0, 10, 60);
        earGrad.addColorStop(0, '#a07855');
        earGrad.addColorStop(0.7, '#8b6342');
        earGrad.addColorStop(1, '#704c30');
        ctx.fillStyle = earGrad;
        ctx.beginPath();
        ctx.moveTo(12, 5);
        ctx.bezierCurveTo(36, 18, 38, 48, 24, 60);
        ctx.bezierCurveTo(14, 64, 2, 45, 6, 15);
        ctx.closePath();
        ctx.fill();

        // Interior suave
        ctx.fillStyle = 'rgba(255, 205, 210, 0.55)';
        ctx.beginPath();
        ctx.ellipse(18, 34, 7, 18, 0.15, 0, Math.PI * 2);
        ctx.fill();

        cv.refresh();
    }

    // 1.6 Colita articulada (para oscilación dependiente de Vínculo)
    if (!scene.textures.exists('puppy_tail')) {
        const cv = scene.textures.createCanvas('puppy_tail', 40, 45);
        const ctx = cv.getContext();

        const tailGrad = ctx.createLinearGradient(5, 35, 35, 5);
        tailGrad.addColorStop(0, '#b88358');
        tailGrad.addColorStop(0.7, '#d3a77d');
        tailGrad.addColorStop(1, '#FFF5E4'); // Punta blanca
        ctx.fillStyle = tailGrad;
        ctx.beginPath();
        ctx.moveTo(8, 38);
        ctx.bezierCurveTo(12, 20, 20, 8, 34, 6);
        ctx.bezierCurveTo(38, 12, 28, 28, 14, 40);
        ctx.closePath();
        ctx.fill();

        cv.refresh();
    }

    // =========================================================================
    // 2. EXPRESIONES FACIALES DINÁMICAS (Ojos y Bocas)
    // =========================================================================

    // 2.1 Ojos felices abiertos (con doble brillo vivo)
    if (!scene.textures.exists('eyes_happy')) {
        const cv = scene.textures.createCanvas('eyes_happy', 80, 30);
        const ctx = cv.getContext();

        [24, 56].forEach(x => {
            // Globo ocular profundo
            ctx.fillStyle = '#22140d';
            ctx.beginPath();
            ctx.arc(x, 15, 6.5, 0, Math.PI * 2);
            ctx.fill();

            // Reflejo especular primario
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(x - 2, 12.5, 2.5, 0, Math.PI * 2);
            ctx.fill();

            // Reflejo secundario sutil
            ctx.beginPath();
            ctx.arc(x + 2.5, 17, 1.2, 0, Math.PI * 2);
            ctx.fill();
        });
        cv.refresh();
    }

    // 2.2 Ojos cerrados de felicidad / éxtasis de caricia ("^ ^")
    if (!scene.textures.exists('eyes_bliss')) {
        const cv = scene.textures.createCanvas('eyes_bliss', 80, 30);
        const ctx = cv.getContext();
        ctx.strokeStyle = '#22140d';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';

        [24, 56].forEach(x => {
            ctx.beginPath();
            ctx.arc(x, 17, 6.5, Math.PI * 1.15, Math.PI * 1.85);
            ctx.stroke();
        });
        cv.refresh();
    }

    // 2.3 Ojos tímidos (mirando hacia arriba tímidamente)
    if (!scene.textures.exists('eyes_shy')) {
        const cv = scene.textures.createCanvas('eyes_shy', 80, 30);
        const ctx = cv.getContext();

        [24, 56].forEach(x => {
            ctx.fillStyle = '#22140d';
            ctx.beginPath();
            ctx.arc(x, 16, 5.5, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(x - 1, 14, 2, 0, Math.PI * 2);
            ctx.fill();
        });
        cv.refresh();
    }

    // 2.4 Ojos durmiendo pacíficos ("u u")
    if (!scene.textures.exists('eyes_sleepy')) {
        const cv = scene.textures.createCanvas('eyes_sleepy', 80, 30);
        const ctx = cv.getContext();
        ctx.strokeStyle = '#3d2516';
        ctx.lineWidth = 2.8;
        ctx.lineCap = 'round';

        [24, 56].forEach(x => {
            ctx.beginPath();
            ctx.arc(x, 13, 6, Math.PI * 0.15, Math.PI * 0.85);
            ctx.stroke();
        });
        cv.refresh();
    }

    // 2.5 Parpadeo natural (párpado cerrado momentáneo)
    if (!scene.textures.exists('eyes_blink')) {
        const cv = scene.textures.createCanvas('eyes_blink', 80, 30);
        const ctx = cv.getContext();
        ctx.strokeStyle = '#22140d';
        ctx.lineWidth = 2.8;
        ctx.lineCap = 'round';

        [24, 56].forEach(x => {
            ctx.beginPath();
            ctx.moveTo(x - 6, 15);
            ctx.lineTo(x + 6, 15);
            ctx.stroke();
        });
        cv.refresh();
    }

    // 2.6 Boquitas (Sonrisa kawaii, abierta alegre, tímida)
    if (!scene.textures.exists('mouth_smile')) {
        const cv = scene.textures.createCanvas('mouth_smile', 40, 25);
        const ctx = cv.getContext();
        ctx.strokeStyle = '#22140d';
        ctx.lineWidth = 2.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(15, 10, 4.5, 0.1, Math.PI * 0.9);
        ctx.arc(25, 10, 4.5, 0.1, Math.PI * 0.9);
        ctx.stroke();
        cv.refresh();
    }

    if (!scene.textures.exists('mouth_open')) {
        const cv = scene.textures.createCanvas('mouth_open', 40, 25);
        const ctx = cv.getContext();
        ctx.fillStyle = '#ff7675';
        ctx.beginPath();
        ctx.ellipse(20, 12, 6, 5, 0, 0, Math.PI);
        ctx.fill();
        ctx.strokeStyle = '#22140d';
        ctx.lineWidth = 2;
        ctx.stroke();
        // Lengüita rosada
        ctx.fillStyle = '#ff9ff3';
        ctx.beginPath();
        ctx.arc(20, 14, 3.5, 0, Math.PI);
        ctx.fill();
        cv.refresh();
    }

    // =========================================================================
    // 3. OBJETOS INTERACTIVOS Y PARTÍCULAS
    // =========================================================================

    // 3.1 Galleta premio en forma de huesito crujiente
    if (!scene.textures.exists('cookie_treat')) {
        const cv = scene.textures.createCanvas('cookie_treat', 50, 35);
        const ctx = cv.getContext();
        const bGrad = ctx.createLinearGradient(5, 5, 45, 30);
        bGrad.addColorStop(0, '#ffeaa7');
        bGrad.addColorStop(0.5, '#fdcb6e');
        bGrad.addColorStop(1, '#e17055');
        ctx.fillStyle = bGrad;

        // Cuatro bolitas del huesito
        ctx.beginPath();
        ctx.arc(14, 12, 6, 0, Math.PI * 2);
        ctx.arc(14, 23, 6, 0, Math.PI * 2);
        ctx.arc(36, 12, 6, 0, Math.PI * 2);
        ctx.arc(36, 23, 6, 0, Math.PI * 2);
        ctx.rect(14, 13, 22, 9);
        ctx.fill();

        // Chispitas crujientes
        ctx.fillStyle = '#d63031';
        ctx.fillRect(20, 16, 2, 2);
        ctx.fillRect(28, 15, 2, 2);
        ctx.fillRect(24, 19, 2, 2);
        cv.refresh();
    }

    // 3.2 Gotita de agua para sacudida tras el baño
    if (!scene.textures.exists('water_drop')) {
        const cv = scene.textures.createCanvas('water_drop', 24, 24);
        const ctx = cv.getContext();
        ctx.fillStyle = 'rgba(116, 185, 255, 0.9)';
        ctx.beginPath();
        ctx.arc(12, 14, 6, 0, Math.PI);
        ctx.lineTo(12, 3);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
        ctx.beginPath();
        ctx.arc(10, 12, 2, 0, Math.PI * 2);
        ctx.fill();
        cv.refresh();
    }

    // 3.3 Pelota de tenis con costuras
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

    // 3.4 Burbuja de jabón con reflejo irisado
    if (!scene.textures.exists('bubble')) {
        const cv = scene.textures.createCanvas('bubble', 64, 64);
        const ctx = cv.getContext();
        const grad = ctx.createRadialGradient(26, 22, 2, 32, 32, 28);
        grad.addColorStop(0, 'rgba(255, 255, 255, 0.3)');
        grad.addColorStop(0.6, 'rgba(168, 220, 255, 0.45)');
        grad.addColorStop(0.9, 'rgba(255, 182, 220, 0.65)');
        grad.addColorStop(1, 'rgba(255, 255, 255, 0.95)');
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

    // 3.5 Corazón kawaii para caricias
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

    // 3.6 Estrella mágica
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

    // 3.7 Esponja de baño realista 2.5D
    if (!scene.textures.exists('sponge')) {
        const cv = scene.textures.createCanvas('sponge', 68, 52);
        const ctx = cv.getContext();
        const sGrad = ctx.createLinearGradient(4, 4, 64, 48);
        sGrad.addColorStop(0, '#f9ca24');
        sGrad.addColorStop(1, '#f0932b');
        ctx.fillStyle = sGrad;
        if (ctx.roundRect) {
            ctx.roundRect(4, 4, 60, 44, 14);
        } else {
            ctx.rect(4, 4, 60, 44);
        }
        ctx.fill();

        // Poros de esponja
        ctx.fillStyle = 'rgba(180, 100, 20, 0.35)';
        [[18, 16, 3.5], [30, 14, 3], [48, 20, 4], [22, 30, 2.5], [38, 28, 4.5], [52, 36, 3], [28, 38, 3.5]].forEach(([x, y, r]) => {
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fill();
        });
        cv.refresh();
    }

    // 3.8 Nube suave
    if (!scene.textures.exists('cloud')) {
        const cv = scene.textures.createCanvas('cloud', 120, 60);
        const ctx = cv.getContext();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.beginPath();
        ctx.arc(35, 38, 20, 0, Math.PI * 2);
        ctx.arc(60, 28, 26, 0, Math.PI * 2);
        ctx.arc(88, 36, 20, 0, Math.PI * 2);
        ctx.fill();
        cv.refresh();
    }

    // 3.9 Partícula Zzz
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

    // 3.10 Huellitas musicales de colores pastel (Minijuego "Huellitas de Memoria")
    const pawColors = {
        paw_pink: { bg: '#F8C8DC', pad: '#ff85a2', stroke: '#ff477e' },
        paw_mint: { bg: '#A8E6CF', pad: '#55efc4', stroke: '#00b894' },
        paw_lavender: { bg: '#DDD2F5', pad: '#a29bfe', stroke: '#6c5ce7' },
        paw_yellow: { bg: '#FFE7A3', pad: '#ffeaa7', stroke: '#fdcb6e' }
    };

    for (const [key, cols] of Object.entries(pawColors)) {
        if (!scene.textures.exists(key)) {
            const cv = scene.textures.createCanvas(key, 80, 80);
            const ctx = cv.getContext();

            // Fondo circular con relieve 2.5D
            ctx.fillStyle = cols.bg;
            ctx.beginPath();
            ctx.arc(40, 40, 36, 0, Math.PI * 2);
            ctx.fill();
            ctx.lineWidth = 3;
            ctx.strokeStyle = cols.stroke;
            ctx.stroke();

            // Almohadilla central
            ctx.fillStyle = cols.pad;
            ctx.beginPath();
            ctx.ellipse(40, 48, 14, 11, 0, 0, Math.PI * 2);
            ctx.fill();

            // 4 deditos / huellitas
            [[-16, 30, 5, 7, -0.3], [-6, 22, 5, 7, -0.1], [6, 22, 5, 7, 0.1], [16, 30, 5, 7, 0.3]].forEach(([dx, y, rx, ry, rot]) => {
                ctx.beginPath();
                ctx.ellipse(40 + dx, y, rx, ry, rot, 0, Math.PI * 2);
                ctx.fill();
            });

            cv.refresh();
        }
    }

    // 3.11 Charco de lodo para Runner 2D ("Paseo en el Parque")
    if (!scene.textures.exists('mud_puddle')) {
        const cv = scene.textures.createCanvas('mud_puddle', 80, 35);
        const ctx = cv.getContext();
        ctx.fillStyle = '#6d4c41';
        ctx.beginPath();
        ctx.ellipse(40, 18, 36, 12, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#4e342e';
        ctx.beginPath();
        ctx.ellipse(38, 17, 28, 8, -0.05, 0, Math.PI * 2);
        ctx.fill();
        // Gotitas de salpicadura
        ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
        ctx.beginPath();
        ctx.ellipse(30, 15, 6, 2.5, -0.2, 0, Math.PI * 2);
        ctx.fill();
        cv.refresh();
    }

    // 3.12 Pelota dorada especial
    if (!scene.textures.exists('ball_golden')) {
        const cv = scene.textures.createCanvas('ball_golden', 64, 64);
        const ctx = cv.getContext();
        const grad = ctx.createRadialGradient(24, 20, 4, 32, 32, 28);
        grad.addColorStop(0, '#fff9c4');
        grad.addColorStop(0.5, '#ffd54f');
        grad.addColorStop(1, '#ff8f00');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(32, 32, 28, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(10, 32, 18, -Math.PI / 2, Math.PI / 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(54, 32, 18, Math.PI / 2, -Math.PI / 2);
        ctx.stroke();
        cv.refresh();
    }
}
