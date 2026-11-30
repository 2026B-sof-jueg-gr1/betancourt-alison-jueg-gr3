/**
 * AssetDefinitions - Definiciones SVG limpias en Data URI y generador de texturas procedurales 2.5D
 * Estilo: Cozy Illustrated 2.5D con sombreado suave, oclusión ambiental y expresiones dinámicas
 */

export const SVG_ASSETS = {
    // Gorra deportiva sport adaptada y hormada a la coronilla entre las orejas
    hat_cap: `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="60" viewBox="0 0 80 60">
        <!-- Casquete de la gorra hormado al cráneo entre las orejas -->
        <path d="M 18,40 C 17,20 30,10 40,10 C 50,10 63,20 62,40 Z" fill="#ff7675"/>
        <!-- Costuras y sombras de paneles -->
        <path d="M 40,10 L 40,40" stroke="#d63031" stroke-width="1.5"/>
        <path d="M 28,14 Q 40,24 40,40" stroke="#d63031" stroke-width="1.2" fill="none"/>
        <path d="M 52,14 Q 40,24 40,40" stroke="#d63031" stroke-width="1.2" fill="none"/>
        <!-- Visera curva deportiva ajustada a la frente -->
        <path d="M 14,40 Q 40,54 66,40 Q 40,45 14,40 Z" fill="#ee5253"/>
        <path d="M 20,41 Q 40,51 60,41" stroke="#ffffff" stroke-width="1.2" fill="none"/>
        <!-- Botón superior -->
        <circle cx="40" cy="10" r="3" fill="#ffffff"/>
        <!-- Emblema de huellita bordada -->
        <circle cx="40" cy="27" r="2.2" fill="#ffffff"/>
        <circle cx="37" cy="23.5" r="0.9" fill="#ffffff"/>
        <circle cx="40" cy="22" r="0.9" fill="#ffffff"/>
        <circle cx="43" cy="23.5" r="0.9" fill="#ffffff"/>
    </svg>`,

    // Gorro de fiesta de cumpleaños (Cono festivo apoyado en la coronilla entre las orejas)
    hat_party: `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="70" viewBox="0 0 60 70">
        <defs>
            <linearGradient id="partyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#f472b6"/>
                <stop offset="50%" stop-color="#e879f9"/>
                <stop offset="100%" stop-color="#c084fc"/>
            </linearGradient>
        </defs>
        <!-- Borde ondulado festivo en la base que asienta en la cabeza -->
        <path d="M 14,58 Q 22,61 30,58 Q 38,61 46,58" fill="none" stroke="#ffd32a" stroke-width="3" stroke-linecap="round"/>
        <!-- Cono principal -->
        <polygon points="15,57 45,57 30,12" fill="url(#partyGrad)"/>
        <!-- Rayas festivas en pastel -->
        <path d="M 19,48 Q 30,42 41,48" fill="none" stroke="#ffeaa7" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M 23,36 Q 30,31 37,36" fill="none" stroke="#A8E6CF" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M 26,24 Q 30,20 34,24" fill="none" stroke="#DDD2F5" stroke-width="2" stroke-linecap="round"/>
        <!-- Pompón superior festivo esponjoso -->
        <circle cx="30" cy="10" r="5" fill="#ffd32a"/>
        <circle cx="30" cy="10" r="3" fill="#fff9c4"/>
    </svg>`,

    // Lentes de sol cool adaptados a la línea exacta de los ojos (centrados en 24 y 56)
    glasses_sun: `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="30" viewBox="0 0 80 30">
        <defs>
            <linearGradient id="sunLensGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#2d3436"/>
                <stop offset="60%" stop-color="#1e272e"/>
                <stop offset="100%" stop-color="#000000"/>
            </linearGradient>
        </defs>
        <!-- Patillas laterales hacia las orejas -->
        <path d="M 13,15 L 2,13" stroke="#2d3436" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M 67,15 L 78,13" stroke="#2d3436" stroke-width="2.5" stroke-linecap="round"/>
        <!-- Lente izquierdo centrado exactamente en (24, 15) -->
        <rect x="13" y="6" width="22" height="18" rx="6" fill="url(#sunLensGrad)"/>
        <rect x="13" y="6" width="22" height="18" rx="6" fill="none" stroke="#636e72" stroke-width="1.2"/>
        <line x1="16" y1="9" x2="28" y2="21" stroke="rgba(255,255,255,0.45)" stroke-width="2" stroke-linecap="round"/>
        <!-- Lente derecho centrado exactamente en (56, 15) -->
        <rect x="45" y="6" width="22" height="18" rx="6" fill="url(#sunLensGrad)"/>
        <rect x="45" y="6" width="22" height="18" rx="6" fill="none" stroke="#636e72" stroke-width="1.2"/>
        <line x1="48" y1="9" x2="60" y2="21" stroke="rgba(255,255,255,0.45)" stroke-width="2" stroke-linecap="round"/>
        <!-- Puente central que une las dos lentes -->
        <path d="M 35,13 Q 40,10 45,13" stroke="#2d3436" stroke-width="3" stroke-linecap="round" fill="none"/>
    </svg>`,

    // Gafas redondas cute con marco rosado centradas exactamente en los ojos (24 y 56)
    glasses_nerd: `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="30" viewBox="0 0 80 30">
        <!-- Patillas laterales hacia las orejas -->
        <path d="M 14,15 L 2,13" stroke="#e84393" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M 66,15 L 78,13" stroke="#e84393" stroke-width="2.5" stroke-linecap="round"/>
        <!-- Cristal izquierdo centrado exactamente en (24, 15) -->
        <circle cx="24" cy="15" r="10" fill="rgba(255,255,255,0.18)"/>
        <circle cx="24" cy="15" r="10" fill="none" stroke="#e84393" stroke-width="2.5"/>
        <circle cx="21" cy="11.5" r="2.2" fill="rgba(255,255,255,0.75)"/>
        <!-- Cristal derecho centrado exactamente en (56, 15) -->
        <circle cx="56" cy="15" r="10" fill="rgba(255,255,255,0.18)"/>
        <circle cx="56" cy="15" r="10" fill="none" stroke="#e84393" stroke-width="2.5"/>
        <circle cx="53" cy="11.5" r="2.2" fill="rgba(255,255,255,0.75)"/>
        <!-- Puente elegante -->
        <path d="M 34,15 Q 40,11.5 46,15" stroke="#e84393" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    </svg>`,

    // Corbatín elegante ceñido y hormado al cuello
    neck_bowtie: `<svg xmlns="http://www.w3.org/2000/svg" width="70" height="40" viewBox="0 0 70 40">
        <!-- Collar que abraza el cuello justo bajo la barbilla -->
        <path d="M 12,16 Q 35,24 58,16" stroke="#ff7675" stroke-width="4" stroke-linecap="round" fill="none"/>
        <path d="M 14,16 Q 35,24 56,16" stroke="#ffd32a" stroke-width="1.5" stroke-dasharray="3,2" fill="none"/>
        <!-- Alas del corbatín plump 2.5D -->
        <polygon points="18,10 33,19 18,28" fill="#ee5253"/>
        <polygon points="20,12 31,19 20,26" fill="#ff7675"/>
        <polygon points="52,10 37,19 52,28" fill="#ee5253"/>
        <polygon points="50,12 39,19 50,26" fill="#ff7675"/>
        <!-- Nudo central esponjoso -->
        <ellipse cx="35" cy="19" rx="4.5" ry="5" fill="#fd79a8"/>
        <circle cx="34" cy="18" r="1.5" fill="#ffffff" opacity="0.75"/>
    </svg>`,

    // Pañoleta pastel inspirada en la foto 3 real (ceñida al cuello bajo la barbilla, cae sobre el pecho)
    neck_scarf: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="80" viewBox="0 0 100 80">
        <defs>
            <linearGradient id="bandanaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#fbcfe8"/>
                <stop offset="50%" stop-color="#e9d5ff"/>
                <stop offset="100%" stop-color="#c4b5fd"/>
            </linearGradient>
        </defs>
        <!-- Collar superior que rodea el cuello por debajo de la barbilla -->
        <path d="M 20,16 Q 50,26 80,16 Q 83,19 80,23 Q 50,33 20,23 Z" fill="#f472b6"/>
        <!-- Nudo lateral suave -->
        <circle cx="22,20" r="3.5" fill="#ec4899"/>
        <!-- Pañoleta triangular sobre el pechito -->
        <path d="M 23,21 Q 50,31 77,21 L 50,66 Z" fill="url(#bandanaGrad)"/>
        <path d="M 26,23 Q 50,31 74,23 L 50,63 Z" fill="rgba(255,255,255,0.25)"/>
        <!-- Mini arcoíris pastel -->
        <path d="M 40,36 A 10,10 0 0,1 60,36" stroke="#f472b6" stroke-width="2" fill="none"/>
        <path d="M 41,37 A 9,9 0 0,1 59,37" stroke="#fef08a" stroke-width="1.8" fill="none"/>
        <path d="M 42,38 A 8,8 0 0,1 58,38" stroke="#a7f3d0" stroke-width="1.6" fill="none"/>
        <!-- Corazoncito lila en la punta -->
        <path d="M 50,48 C 50,45 46,43 46,45 C 46,47 50,50 50,50 C 50,50 54,47 54,45 C 54,43 50,45 50,48 Z" fill="#9b59b6"/>
    </svg>`,

    // Lazo rosado pastel para la cabeza (asienta suave en la coronilla)
    ribbon_pink: `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="40" viewBox="0 0 60 40">
        <!-- Alas del lazo -->
        <polygon points="12,12 28,18 12,24" fill="#ff7675"/>
        <polygon points="48,12 32,18 48,24" fill="#ff7675"/>
        <polygon points="14,14 26,18 14,22" fill="#ff9ff3"/>
        <polygon points="46,14 34,18 46,22" fill="#ff9ff3"/>
        <!-- Cintas colgantes -->
        <path d="M 27,22 Q 24,32 20,36 Q 26,34 29,26 Z" fill="#ff7675"/>
        <path d="M 33,22 Q 36,32 40,36 Q 34,34 31,26 Z" fill="#ff7675"/>
        <!-- Nudo central -->
        <circle cx="30" cy="18" r="4.5" fill="#fd79a8"/>
        <circle cx="30" cy="18" r="2.5" fill="#ffd32a"/>
    </svg>`,

    // Pijama Estrellada (Hormada al ancho completo del torso con cobertura acogedora)
    pajama_stars: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
        <defs>
            <linearGradient id="starsPajamaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#34495e"/>
                <stop offset="60%" stop-color="#2c3e50"/>
                <stop offset="100%" stop-color="#1e272e"/>
            </linearGradient>
            <clipPath id="pajamaStarsCutout">
                <path d="M 22,14 Q 50,20 78,14 C 92,28 98,55 92,82 Q 50,68 8,82 C 2,55 8,28 22,14 Z"/>
            </clipPath>
        </defs>
        <g clip-path="url(#pajamaStarsCutout)">
            <rect x="0" y="10" width="100" height="80" fill="url(#starsPajamaGrad)"/>
            <!-- Luna creciente dorada -->
            <path d="M 42,38 A 6,6 0 0,0 48,47 A 5,5 0 0,1 44,37 Z" fill="#ffd32a"/>
            <!-- Estrellitas doradas y constelación -->
            <polygon points="62,34 63.5,37 66.5,37 64,39 65,42 62,40 59,42 60,39 57.5,37 60.5,37" fill="#ffd32a"/>
            <polygon points="34,54 35.5,56.5 38.5,56.5 36,58.5 37,61 34,59.5 31,61 32,58.5 29.5,56.5 32.5,56.5" fill="#ffd32a"/>
            <polygon points="66,56 67.5,58.5 70.5,58.5 68,60.5 69,63 66,61.5 63,63 64,60.5 61.5,58.5 64.5,58.5" fill="#ffd32a"/>
            <circle cx="50" cy="50" r="1.5" fill="#ffffff"/>
            <circle cx="44" cy="45" r="1.2" fill="#ffffff"/>
            <circle cx="72" cy="46" r="1.2" fill="#ffffff"/>
        </g>
        <!-- Cuello dorado acanalado en el escote -->
        <path d="M 20,14 Q 50,20 80,14" stroke="#f1c40f" stroke-width="5" stroke-linecap="round" fill="none"/>
        <!-- Sisas laterales acanaladas -->
        <ellipse cx="10" cy="48" rx="4" ry="11" fill="#f1c40f" opacity="0.95"/>
        <ellipse cx="90" cy="48" rx="4" ry="11" fill="#f1c40f" opacity="0.95"/>
        <!-- Dobladillo inferior arqueado que deja libres las patitas -->
        <path d="M 8,82 Q 50,68 92,82" stroke="#f1c40f" stroke-width="4.5" stroke-linecap="round" fill="none"/>
    </svg>`,

    // Pijama Osito Cálido (Hormada al ancho completo del torso)
    pajama_bear: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
        <defs>
            <clipPath id="pajamaBearCutout">
                <path d="M 22,14 Q 50,20 78,14 C 92,28 98,55 92,82 Q 50,68 8,82 C 2,55 8,28 22,14 Z"/>
            </clipPath>
        </defs>
        <g clip-path="url(#pajamaBearCutout)">
            <rect x="0" y="10" width="100" height="80" fill="#ff7675"/>
            <!-- Parche osito tierno bordado en la pancita -->
            <ellipse cx="50" cy="48" rx="15" ry="13" fill="#fff5e4"/>
            <circle cx="40" cy="39" r="4" fill="#fdcb6e"/>
            <circle cx="60" cy="39" r="4" fill="#fdcb6e"/>
            <circle cx="50" cy="47" r="9.5" fill="#fed384"/>
            <ellipse cx="50" cy="50" rx="4.5" ry="3.5" fill="#ffffff"/>
            <circle cx="50" cy="49" r="1.3" fill="#2d3436"/>
            <circle cx="46" cy="46" r="1.1" fill="#2d3436"/>
            <circle cx="54" cy="46" r="1.1" fill="#2d3436"/>
        </g>
        <path d="M 20,14 Q 50,20 80,14" stroke="#ffeaa7" stroke-width="5" stroke-linecap="round" fill="none"/>
        <ellipse cx="10" cy="48" rx="4" ry="11" fill="#ffeaa7" opacity="0.95"/>
        <ellipse cx="90" cy="48" rx="4" ry="11" fill="#ffeaa7" opacity="0.95"/>
        <path d="M 8,82 Q 50,68 92,82" stroke="#ffeaa7" stroke-width="4.5" stroke-linecap="round" fill="none"/>
    </svg>`,

    // Suéter de rayas pastel tejido (Hormado al torso de la perrita con ancho completo)
    sweater_stripes: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
        <defs>
            <clipPath id="sweaterCutout">
                <path d="M 22,14 Q 50,20 78,14 C 92,28 98,55 92,82 Q 50,68 8,82 C 2,55 8,28 22,14 Z"/>
            </clipPath>
        </defs>
        <!-- Fondo y rayas de lana -->
        <g clip-path="url(#sweaterCutout)">
            <rect x="0" y="10" width="100" height="80" fill="#F8C8DC"/>
            <rect x="0" y="27" width="100" height="13" fill="#A8E6CF"/>
            <rect x="0" y="44" width="100" height="13" fill="#DDD2F5"/>
            <rect x="0" y="61" width="100" height="13" fill="#FFE7A3"/>
            <!-- Costuras de lana acogedora -->
            <line x1="10" y1="33" x2="90" y2="33" stroke="#ffffff" stroke-width="1.4" stroke-dasharray="3,2" opacity="0.75"/>
            <line x1="10" y1="50" x2="90" y2="50" stroke="#ffffff" stroke-width="1.4" stroke-dasharray="3,2" opacity="0.75"/>
            <line x1="10" y1="67" x2="90" y2="67" stroke="#ffffff" stroke-width="1.4" stroke-dasharray="3,2" opacity="0.75"/>
        </g>
        <!-- Cuello acanalado ceñido en el escote -->
        <path d="M 20,14 Q 50,20 80,14" stroke="#f472b6" stroke-width="5" stroke-linecap="round" fill="none"/>
        <path d="M 21,14 Q 50,20 79,14" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="3,2" fill="none"/>
        <!-- Sisas laterales acanaladas donde nacen las patitas -->
        <ellipse cx="10" cy="48" rx="4" ry="11" fill="#f472b6" opacity="0.95"/>
        <ellipse cx="90" cy="48" rx="4" ry="11" fill="#f472b6" opacity="0.95"/>
        <!-- Dobladillo inferior que deja el vientre y patitas libres -->
        <path d="M 8,82 Q 50,68 92,82" stroke="#f472b6" stroke-width="4.5" stroke-linecap="round" fill="none"/>
        <!-- Huellita bordada en el pecho -->
        <circle cx="50" cy="43" r="3.8" fill="#ffffff" opacity="0.9"/>
        <circle cx="45.5" cy="37" r="1.4" fill="#ffffff" opacity="0.9"/>
        <circle cx="50" cy="35.5" r="1.4" fill="#ffffff" opacity="0.9"/>
        <circle cx="54.5" cy="37" r="1.4" fill="#ffffff" opacity="0.9"/>
    </svg>`,

    // Capa de heroína (Cubre los hombros y torso con elegancia)
    cape_hero: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
        <defs>
            <linearGradient id="capeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#9b59b6"/>
                <stop offset="100%" stop-color="#8e44ad"/>
            </linearGradient>
        </defs>
        <path d="M 22,18 Q 4,46 6,82 Q 50,70 94,82 Q 96,46 78,18 Z" fill="url(#capeGrad)" opacity="0.95"/>
        <path d="M 12,80 Q 50,68 88,80" stroke="#f1c40f" stroke-width="3.5" fill="none"/>
        <ellipse cx="50" cy="20" rx="8" ry="5.5" fill="#f1c40f"/>
        <circle cx="50" cy="20" r="4.5" fill="#ffd32a"/>
        <polygon points="50,17 51.5,19 53.5,19 52,20.5 52.5,22.5 50,21.2 47.5,22.5 48,20.5 46.5,19 48.5,19" fill="#e67e22"/>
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

    // 1.15 Patitas delanteras dedicadas (siempre visibles por delante del suéter o pijama)
    if (!scene.textures.exists('puppy_front_paws')) {
        const cv = scene.textures.createCanvas('puppy_front_paws', 90, 42);
        const ctx = cv.getContext();

        // Oclusión ambiental suave bajo las patitas
        const ao = ctx.createRadialGradient(45, 30, 4, 45, 30, 36);
        ao.addColorStop(0, 'rgba(40, 30, 25, 0.28)');
        ao.addColorStop(1, 'transparent');
        ctx.fillStyle = ao;
        ctx.beginPath();
        ctx.ellipse(45, 30, 36, 10, 0, 0, Math.PI * 2);
        ctx.fill();

        // Patitas delanteras: izquierda (x=30) y derecha (x=60)
        [30, 60].forEach((px, idx) => {
            // Brazo / muñeca peluda con gradiente trigo
            const legGrad = ctx.createLinearGradient(px, 4, px, 28);
            legGrad.addColorStop(0, '#faf0e0');
            legGrad.addColorStop(0.6, '#eedab8');
            legGrad.addColorStop(1, '#cbb088');
            ctx.fillStyle = legGrad;
            ctx.beginPath();
            ctx.moveTo(px - 10, 6);
            ctx.quadraticCurveTo(px - 13, 18, px - 12, 28);
            ctx.quadraticCurveTo(px, 32, px + 12, 28);
            ctx.quadraticCurveTo(px + 13, 18, px + 10, 6);
            ctx.closePath();
            ctx.fill();

            // Pelitos scruffy a los costados del tobillo
            ctx.fillStyle = '#cbb088';
            ctx.beginPath();
            const dir = idx === 0 ? -1 : 1;
            ctx.moveTo(px + (dir * 11), 16);
            ctx.lineTo(px + (dir * 15), 19);
            ctx.lineTo(px + (dir * 10), 23);
            ctx.fill();

            // Pata redonda crema suave
            ctx.fillStyle = '#FFFDF8';
            ctx.beginPath();
            ctx.ellipse(px, 26, 11, 8.5, 0, 0, Math.PI * 2);
            ctx.fill();

            // Almohadilla central rosa tierna
            ctx.fillStyle = '#ffccd5';
            ctx.beginPath();
            ctx.ellipse(px, 27, 4.5, 3.5, 0, 0, Math.PI * 2);
            ctx.fill();

            // Deditos tiernos (3 circulitos)
            ctx.fillStyle = '#ffccd5';
            ctx.beginPath();
            ctx.arc(px - 5, 23, 1.8, 0, Math.PI * 2);
            ctx.arc(px, 21.5, 1.8, 0, Math.PI * 2);
            ctx.arc(px + 5, 23, 1.8, 0, Math.PI * 2);
            ctx.fill();
        });

        cv.refresh();
    }

    // 1.2 Cuerpo 2.5D Limpio de la perrita real (pelaje trigo/arena claro, pancita suave y textura scruffy)
    if (!scene.textures.exists('puppy_body_clean')) {
        const cv = scene.textures.createCanvas('puppy_body_clean', 120, 110);
        const ctx = cv.getContext();

        // Oclusión ambiental suave entre patas y cuerpo
        const aoGrad = ctx.createRadialGradient(60, 95, 10, 60, 95, 45);
        aoGrad.addColorStop(0, '#7a5a3a');
        aoGrad.addColorStop(1, 'transparent');
        ctx.fillStyle = aoGrad;
        ctx.beginPath();
        ctx.ellipse(60, 95, 42, 12, 0, 0, Math.PI * 2);
        ctx.fill();

        // Patitas traseras (apoyo sentado)
        ctx.fillStyle = '#cbb088';
        ctx.beginPath();
        ctx.ellipse(28, 92, 14, 10, -0.15, 0, Math.PI * 2);
        ctx.ellipse(92, 92, 14, 10, 0.15, 0, Math.PI * 2);
        ctx.fill();

        // Cuerpo principal con degradado trigo/arena 2.5D (basado en fotos reales)
        const bodyGrad = ctx.createLinearGradient(60, 10, 60, 100);
        bodyGrad.addColorStop(0, '#f9ecd7');   // Arena suave brillante
        bodyGrad.addColorStop(0.45, '#eedab8'); // Trigo medio natural
        bodyGrad.addColorStop(0.85, '#d6ba8f'); // Tostado cálido
        bodyGrad.addColorStop(1, '#be9e70');    // Sombra de volumen
        ctx.fillStyle = bodyGrad;
        ctx.beginPath();
        ctx.moveTo(34, 40);
        ctx.bezierCurveTo(24, 75, 28, 96, 60, 96);
        ctx.bezierCurveTo(92, 96, 96, 75, 86, 40);
        ctx.bezierCurveTo(75, 25, 45, 25, 34, 40);
        ctx.fill();

        // Mechones sutiles de pelaje desgreñado (scruffy) en los costados
        ctx.fillStyle = '#d6ba8f';
        [[25, 62], [28, 76], [93, 62], [90, 76]].forEach(([x, y]) => {
            ctx.beginPath();
            ctx.moveTo(x, y);
            const dir = x < 60 ? -5 : 5;
            ctx.lineTo(x + dir, y + 3);
            ctx.lineTo(x, y + 7);
            ctx.fill();
        });

        // Pancita suave color crema pastel
        const bellyGrad = ctx.createRadialGradient(60, 72, 4, 60, 72, 28);
        bellyGrad.addColorStop(0, '#FFFDF8');
        bellyGrad.addColorStop(0.8, '#FFF1DC');
        bellyGrad.addColorStop(1, 'rgba(255, 241, 220, 0)');
        ctx.fillStyle = bellyGrad;
        ctx.beginPath();
        ctx.ellipse(60, 72, 24, 20, 0, 0, Math.PI * 2);
        ctx.fill();

        // Patitas delanteras con relieve y mechoncitos
        ctx.fillStyle = '#fcefdc';
        ctx.beginPath();
        ctx.ellipse(45, 96, 9, 7.5, 0, 0, Math.PI * 2);
        ctx.ellipse(75, 96, 9, 7.5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Almohadillas suaves
        ctx.fillStyle = '#ffccd5';
        ctx.beginPath();
        ctx.arc(45, 96, 2.5, 0, Math.PI * 2);
        ctx.arc(75, 96, 2.5, 0, Math.PI * 2);
        ctx.fill();

        cv.refresh();
    }

    // 1.3 Cuerpo 2.5D Sucio / Despeinado (Capítulo 1: Rescate y frío)
    if (!scene.textures.exists('puppy_body_dirty')) {
        const cv = scene.textures.createCanvas('puppy_body_dirty', 120, 110);
        const ctx = cv.getContext();

        // Base del cuerpo más apagada / polvorienta
        const bodyGrad = ctx.createLinearGradient(60, 10, 60, 100);
        bodyGrad.addColorStop(0, '#d8c29d');
        bodyGrad.addColorStop(0.5, '#c5ad86');
        bodyGrad.addColorStop(1, '#ab936e');
        ctx.fillStyle = bodyGrad;
        ctx.beginPath();
        ctx.moveTo(34, 40);
        ctx.bezierCurveTo(20, 75, 26, 96, 60, 96);
        ctx.bezierCurveTo(94, 96, 100, 75, 86, 40);
        ctx.bezierCurveTo(75, 25, 45, 25, 34, 40);
        ctx.fill();

        // Pelaje notablemente más alborotado y desgreñado
        ctx.fillStyle = '#ab936e';
        [[23, 56], [21, 68], [25, 80], [95, 56], [97, 68], [93, 80]].forEach(([x, y]) => {
            ctx.beginPath();
            ctx.moveTo(x, y);
            const dir = x < 60 ? -7 : 7;
            ctx.lineTo(x + dir, y + 4);
            ctx.lineTo(x, y + 8);
            ctx.fill();
        });

        // Manchas de tierra orgánica
        ctx.fillStyle = 'rgba(92, 64, 51, 0.45)';
        [[45, 55, 7, 5], [72, 62, 9, 6], [58, 80, 8, 4], [35, 82, 6, 4], [80, 75, 7, 5]].forEach(([x, y, rx, ry]) => {
            ctx.beginPath();
            ctx.ellipse(x, y, rx, ry, 0.2, 0, Math.PI * 2);
            ctx.fill();
        });

        cv.refresh();
    }

    // 1.4 Cabeza 2.5D Ilustrada (con mechones de mejillas, copete desgreñado tierno y hocico real)
    if (!scene.textures.exists('puppy_head_base')) {
        const cv = scene.textures.createCanvas('puppy_head_base', 120, 96);
        const ctx = cv.getContext();

        // Oclusión ambiental bajo la barbilla
        const aoGrad = ctx.createRadialGradient(60, 78, 4, 60, 78, 28);
        aoGrad.addColorStop(0, 'rgba(90, 60, 35, 0.35)');
        aoGrad.addColorStop(1, 'transparent');
        ctx.fillStyle = aoGrad;
        ctx.beginPath();
        ctx.ellipse(60, 78, 32, 10, 0, 0, Math.PI * 2);
        ctx.fill();

        // Mechones desgreñados en las mejillas (patillas peludas naturales de las fotos)
        ctx.fillStyle = '#d6ba8f';
        // Mejilla izquierda
        [[-4, 40, 9], [-6, 50, 11], [-3, 60, 8]].forEach(([dx, y, len]) => {
            ctx.beginPath();
            ctx.moveTo(22, y);
            ctx.lineTo(22 - len, y + 4);
            ctx.lineTo(24, y + 8);
            ctx.fill();
        });
        // Mejilla derecha
        [[4, 40, 9], [6, 50, 11], [3, 60, 8]].forEach(([dx, y, len]) => {
            ctx.beginPath();
            ctx.moveTo(98, y);
            ctx.lineTo(98 + len, y + 4);
            ctx.lineTo(96, y + 8);
            ctx.fill();
        });

        // Volumen craneal esférico 2.5D en beige/arena cálido
        const headGrad = ctx.createRadialGradient(50, 40, 8, 60, 48, 44);
        headGrad.addColorStop(0, '#faf0e0');   // Brillo superior
        headGrad.addColorStop(0.5, '#eedab8'); // Trigo medio
        headGrad.addColorStop(1, '#be9e70');   // Sombreado perimetral
        ctx.fillStyle = headGrad;
        ctx.beginPath();
        ctx.ellipse(60, 48, 42, 34, 0, 0, Math.PI * 2);
        ctx.fill();

        // Copete suave despeinado en la coronilla (entre las orejas, como en las fotos)
        ctx.fillStyle = '#eedab8';
        [[54, 15, -3], [60, 12, 0], [66, 15, 3]].forEach(([x, y, dx]) => {
            ctx.beginPath();
            ctx.moveTo(x - 3, 18);
            ctx.lineTo(x + dx, y);
            ctx.lineTo(x + 3, 18);
            ctx.fill();
        });

        // Hocico kawaii suave y esponjoso (cream muzzle)
        const muzzleGrad = ctx.createRadialGradient(60, 58, 4, 60, 58, 20);
        muzzleGrad.addColorStop(0, '#FFFDF8');
        muzzleGrad.addColorStop(0.85, '#FFF2DE');
        muzzleGrad.addColorStop(1, 'rgba(255, 242, 222, 0)');
        ctx.fillStyle = muzzleGrad;
        ctx.beginPath();
        ctx.ellipse(60, 58, 20, 14, 0, 0, Math.PI * 2);
        ctx.fill();

        // Naricita negra de botón con brillo especular
        ctx.fillStyle = '#1e1e24';
        ctx.beginPath();
        ctx.ellipse(60, 51, 6, 4.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(58.5, 49.5, 1.5, 0, Math.PI * 2);
        ctx.fill();

        // Rubor rosado en mejillas
        ctx.fillStyle = 'rgba(255, 182, 193, 0.70)';
        ctx.beginPath();
        ctx.ellipse(34, 56, 8, 5, 0, 0, Math.PI * 2);
        ctx.ellipse(86, 56, 8, 5, 0, 0, Math.PI * 2);
        ctx.fill();

        cv.refresh();
    }

    // 1.5 Orejas articuladas caídas y peludas (Folded floppy ears con puntas miel tostado de fotos reales)
    if (!scene.textures.exists('puppy_ear_left')) {
        const cv = scene.textures.createCanvas('puppy_ear_left', 48, 74);
        const ctx = cv.getContext();

        const earGrad = ctx.createLinearGradient(12, 0, 36, 70);
        earGrad.addColorStop(0, '#cdae86');   // Base trigo
        earGrad.addColorStop(0.65, '#a78156'); // Miel tostado
        earGrad.addColorStop(1, '#745029');    // Punta tostada
        ctx.fillStyle = earGrad;
        ctx.beginPath();
        ctx.moveTo(38, 6);
        ctx.bezierCurveTo(8, 20, 4, 52, 18, 68);
        ctx.bezierCurveTo(30, 72, 42, 50, 40, 20);
        ctx.closePath();
        ctx.fill();

        // Mechones de pelaje en el borde exterior de la oreja
        ctx.fillStyle = '#745029';
        [[9, 36], [7, 48], [11, 58]].forEach(([x, y]) => {
            ctx.beginPath();
            ctx.moveTo(x + 4, y - 3);
            ctx.lineTo(x - 3, y + 2);
            ctx.lineTo(x + 4, y + 6);
            ctx.fill();
        });

        // Interior suave rosado de la orejita
        ctx.fillStyle = 'rgba(255, 205, 210, 0.45)';
        ctx.beginPath();
        ctx.ellipse(26, 38, 7, 18, -0.15, 0, Math.PI * 2);
        ctx.fill();

        cv.refresh();
    }

    if (!scene.textures.exists('puppy_ear_right')) {
        const cv = scene.textures.createCanvas('puppy_ear_right', 48, 74);
        const ctx = cv.getContext();

        const earGrad = ctx.createLinearGradient(36, 0, 12, 70);
        earGrad.addColorStop(0, '#cdae86');
        earGrad.addColorStop(0.65, '#a78156');
        earGrad.addColorStop(1, '#745029');
        ctx.fillStyle = earGrad;
        ctx.beginPath();
        ctx.moveTo(10, 6);
        ctx.bezierCurveTo(40, 20, 44, 52, 30, 68);
        ctx.bezierCurveTo(18, 72, 6, 50, 8, 20);
        ctx.closePath();
        ctx.fill();

        // Mechones exteriores
        ctx.fillStyle = '#745029';
        [[39, 36], [41, 48], [37, 58]].forEach(([x, y]) => {
            ctx.beginPath();
            ctx.moveTo(x - 4, y - 3);
            ctx.lineTo(x + 3, y + 2);
            ctx.lineTo(x - 4, y + 6);
            ctx.fill();
        });

        // Interior suave
        ctx.fillStyle = 'rgba(255, 205, 210, 0.45)';
        ctx.beginPath();
        ctx.ellipse(22, 38, 7, 18, 0.15, 0, Math.PI * 2);
        ctx.fill();

        cv.refresh();
    }

    // 1.6 Colita plumosa y peluda (Plumed bushy tail estilo mestiza de fotos reales)
    if (!scene.textures.exists('puppy_tail')) {
        const cv = scene.textures.createCanvas('puppy_tail', 48, 48);
        const ctx = cv.getContext();

        const tailGrad = ctx.createLinearGradient(6, 40, 40, 6);
        tailGrad.addColorStop(0, '#b89467');
        tailGrad.addColorStop(0.6, '#eedab8');
        tailGrad.addColorStop(1, '#FFFDF8'); // Punta clara esponjosa
        ctx.fillStyle = tailGrad;
        ctx.beginPath();
        ctx.moveTo(8, 42);
        ctx.bezierCurveTo(12, 22, 20, 8, 42, 6);
        ctx.bezierCurveTo(46, 12, 34, 30, 16, 44);
        ctx.closePath();
        ctx.fill();

        // Flecos y mechones plumosos en la colita
        ctx.fillStyle = '#eedab8';
        [[22, 14], [30, 10], [38, 8]].forEach(([x, y]) => {
            ctx.beginPath();
            ctx.moveTo(x - 3, y + 4);
            ctx.lineTo(x + 4, y - 2);
            ctx.lineTo(x + 2, y + 6);
            ctx.fill();
        });

        cv.refresh();
    }

    // 1.7 Corazoncito tierno en la frente (Marca real de la foto 3 de la perrita)
    if (!scene.textures.exists('puppy_forehead_heart')) {
        const cv = scene.textures.createCanvas('puppy_forehead_heart', 26, 26);
        const ctx = cv.getContext();
        // Corazón lila/morado brillante de la foto 3
        ctx.fillStyle = '#9b59b6';
        ctx.beginPath();
        ctx.moveTo(13, 22);
        ctx.bezierCurveTo(4, 15, 2, 8, 5, 4);
        ctx.bezierCurveTo(8, 1, 11, 2, 13, 6);
        ctx.bezierCurveTo(15, 2, 18, 1, 21, 4);
        ctx.bezierCurveTo(24, 8, 22, 15, 13, 22);
        ctx.fill();
        // Brillo especular blanco
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.ellipse(8, 5, 2, 1.2, -0.4, 0, Math.PI * 2);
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

    // 2.6 Ojos divertidos de baño con guiño y espuma (Playful Soapy Wink)
    if (!scene.textures.exists('eyes_bath')) {
        const cv = scene.textures.createCanvas('eyes_bath', 80, 30);
        const ctx = cv.getContext();
        // Ojo izquierdo: guiño divertido "^"
        ctx.strokeStyle = '#22140d';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(24, 18, 6.5, Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();

        // Ojo derecho: abierto radiante con destello
        ctx.fillStyle = '#22140d';
        ctx.beginPath();
        ctx.arc(56, 15, 6.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(54, 12.5, 2.5, 0, Math.PI * 2);
        ctx.fill();

        // Mini burbujita irisada en el rabillo
        ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.beginPath();
        ctx.arc(67, 10, 3, 0, Math.PI * 2);
        ctx.fill();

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

    // 3.35 Pelota de oro brillante (Minijuego "Atrapa la Pelota")
    if (!scene.textures.exists('ball_golden')) {
        const cv = scene.textures.createCanvas('ball_golden', 64, 64);
        const ctx = cv.getContext();
        const grad = ctx.createRadialGradient(22, 18, 4, 32, 32, 28);
        grad.addColorStop(0, '#fff9a6');
        grad.addColorStop(0.5, '#ffd125');
        grad.addColorStop(0.85, '#e67e22');
        grad.addColorStop(1, '#d35400');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(32, 32, 28, 0, Math.PI * 2);
        ctx.fill();

        // Costuras doradas brillantes
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(10, 32, 18, -Math.PI / 2, Math.PI / 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(54, 32, 18, Math.PI / 2, -Math.PI / 2);
        ctx.stroke();

        // Destello estrella en la esquina
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(20, 18, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(44, 42, 2.5, 0, Math.PI * 2);
        ctx.fill();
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

    // =========================================================================
    // 4. TEXTURAS DE ESTADOS FÍSICOS POU Y ALIMENTOS (COCINA INTERACTIVA)
    // =========================================================================

    // 4.1 Manchas de suciedad / lodo realistas sobre el pelaje
    if (!scene.textures.exists('dirt_patch_body')) {
        const cv = scene.textures.createCanvas('dirt_patch_body', 120, 110);
        const ctx = cv.getContext();
        ctx.fillStyle = 'rgba(109, 76, 65, 0.75)';

        // Manchas orgánicas irregulares
        [[42, 55, 10, 6, 0.2], [76, 64, 12, 7, -0.3], [58, 82, 11, 5, 0.1], [34, 78, 8, 5, 0.4], [84, 80, 9, 6, -0.2]].forEach(([x, y, rx, ry, r]) => {
            ctx.beginPath();
            ctx.ellipse(x, y, rx, ry, r, 0, Math.PI * 2);
            ctx.fill();
        });

        // Salpicaduras de polvo
        ctx.fillStyle = 'rgba(78, 52, 46, 0.6)';
        [[52, 48, 3], [68, 54, 2.5], [40, 70, 3], [70, 76, 3.5], [60, 90, 2.5]].forEach(([x, y, r]) => {
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fill();
        });
        cv.refresh();
    }

    if (!scene.textures.exists('dirt_patch_face')) {
        const cv = scene.textures.createCanvas('dirt_patch_face', 120, 100);
        const ctx = cv.getContext();
        ctx.fillStyle = 'rgba(109, 76, 65, 0.7)';
        // Manchas tiernas situadas en mejillas y frente (completamente despejadas de ojos y boca)
        [[20, 56, 9, 6, 0.25], [100, 56, 9, 6, -0.25], [60, 20, 8, 5, 0], [46, 78, 6, 4, 0.15]].forEach(([x, y, rx, ry, r]) => {
            ctx.beginPath();
            ctx.ellipse(x, y, rx, ry, r, 0, Math.PI * 2);
            ctx.fill();
        });
        // Salpicaduras suaves en las patillas peludas
        ctx.fillStyle = 'rgba(78, 52, 46, 0.55)';
        [[26, 46, 2.5], [94, 46, 2.5], [30, 66, 2], [90, 66, 2]].forEach(([x, y, r]) => {
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fill();
        });
        cv.refresh();
    }

    // 4.2 Globo de pensamiento de hambre (cuando Hambre < 40%)
    if (!scene.textures.exists('thought_bubble_food')) {
        const cv = scene.textures.createCanvas('thought_bubble_food', 70, 60);
        const ctx = cv.getContext();

        // Burbujitas conectoras
        ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
        ctx.strokeStyle = '#c8d6e5';
        ctx.lineWidth = 2;

        ctx.beginPath(); ctx.arc(14, 48, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(24, 38, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // Globo principal
        ctx.beginPath();
        ctx.ellipse(45, 24, 22, 18, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Croqueta/huesito adentro
        ctx.fillStyle = '#e17055';
        ctx.beginPath();
        ctx.ellipse(45, 24, 9, 5, -0.2, 0, Math.PI * 2);
        ctx.fill();

        cv.refresh();
    }

    // 4.3 Ojos y Bocas de estado (Cansada / Masticar / Bostezar)
    if (!scene.textures.exists('eyes_tired')) {
        const cv = scene.textures.createCanvas('eyes_tired', 80, 30);
        const ctx = cv.getContext();
        ctx.lineCap = 'round';

        [24, 56].forEach(x => {
            // Ojitos semicerrados dulces y soñolientos
            ctx.strokeStyle = '#22140d';
            ctx.lineWidth = 2.8;
            ctx.beginPath();
            ctx.arc(x, 15, 6.5, Math.PI * 1.15, Math.PI * 1.85);
            ctx.stroke();

            // Párpado suave sombreado arriba
            ctx.strokeStyle = 'rgba(140, 95, 60, 0.35)';
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.arc(x, 13, 7, Math.PI * 1.2, Math.PI * 1.8);
            ctx.stroke();
        });
        cv.refresh();
    }

    if (!scene.textures.exists('mouth_yawn')) {
        const cv = scene.textures.createCanvas('mouth_yawn', 40, 30);
        const ctx = cv.getContext();
        ctx.fillStyle = '#e74c3c';
        ctx.beginPath();
        ctx.ellipse(20, 15, 8, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2d1b10';
        ctx.lineWidth = 2.2;
        ctx.stroke();
        // Lengüita
        ctx.fillStyle = '#ff7675';
        ctx.beginPath();
        ctx.arc(20, 18, 5, 0, Math.PI);
        ctx.fill();
        cv.refresh();
    }

    if (!scene.textures.exists('mouth_chew')) {
        const cv = scene.textures.createCanvas('mouth_chew', 40, 25);
        const ctx = cv.getContext();
        ctx.fillStyle = '#ff7675';
        ctx.beginPath();
        ctx.ellipse(20, 13, 8, 6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#22140d';
        ctx.lineWidth = 2;
        ctx.stroke();
        cv.refresh();
    }

    // 4.4 Platillo / Tazón canino estilo Pou
    if (!scene.textures.exists('food_dish')) {
        const cv = scene.textures.createCanvas('food_dish', 110, 60);
        const ctx = cv.getContext();

        // Sombra suave del platito
        ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
        ctx.beginPath();
        ctx.ellipse(55, 48, 48, 10, 0, 0, Math.PI * 2);
        ctx.fill();

        // Borde exterior del cuenco cerámico color menta pastel
        const bowlGrad = ctx.createLinearGradient(15, 10, 95, 50);
        bowlGrad.addColorStop(0, '#A8E6CF');
        bowlGrad.addColorStop(1, '#81c784');
        ctx.fillStyle = bowlGrad;
        ctx.beginPath();
        ctx.ellipse(55, 34, 46, 18, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#66bb6a';
        ctx.lineWidth = 3;
        ctx.stroke();

        // Interior del plato
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.ellipse(55, 30, 38, 12, 0, 0, Math.PI * 2);
        ctx.fill();

        // Huellita decorativa en el frente
        ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.beginPath();
        ctx.arc(55, 42, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.arc(51, 37, 2, 0, Math.PI * 2);
        ctx.arc(59, 37, 2, 0, Math.PI * 2);
        ctx.fill();

        cv.refresh();
    }

    // 4.5 Partícula de migaja para masticar
    if (!scene.textures.exists('crumb')) {
        const cv = scene.textures.createCanvas('crumb', 12, 12);
        const ctx = cv.getContext();
        ctx.fillStyle = '#e17055';
        ctx.beginPath();
        ctx.arc(6, 6, 5, 0, Math.PI * 2);
        ctx.fill();
        cv.refresh();
    }
}
