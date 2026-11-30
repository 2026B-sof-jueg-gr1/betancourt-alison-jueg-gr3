<div align="center">

# 🐶 Mi Perrito: La Promesa de Pochis
### Mascota Virtual Interactiva en 2.5D &middot; Simulación de Cuidados y Narrativa Emocional

[![Vite](https://img.shields.io/badge/Vite-5.4.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Phaser](https://img.shields.io/badge/Phaser-4.2.1-E0234E?style=for-the-badge&logo=phaser&logoColor=white)](https://phaser.io/)
[![JavaScript](https://img.shields.io/badge/ES6+-JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/es/docs/Web/JavaScript)
[![HTML5 Canvas](https://img.shields.io/badge/HTML5-Canvas%202D-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/es/docs/Web/API/Canvas_API)
[![Web Audio API](https://img.shields.io/badge/Audio-Web%20Audio%20API-4A90E2?style=for-the-badge&logo=soundcharts&logoColor=white)](https://developer.mozilla.org/es/docs/Web/API/Web_Audio_API)
[![UI/UX](https://img.shields.io/badge/Design-Nielsen%20Heuristics-success?style=for-the-badge)](https://www.nngroup.com/articles/ten-usability-heuristics/)

<p align="center">
  <b>Reto Individual &middot; ISWD823: Desarrollo de Videojuegos Web</b><br>
  <b>Estudiante:</b> Alison Betancourt &nbsp;|&nbsp; <b>Grupo:</b> Gr3 (2026B) &nbsp;|&nbsp; <b>Organización:</b> 2026B-Sof-Jueg-Gr3
</p>

---

### 🌐 Enlaces del Proyecto
- **Juego en Vivo (GitHub Pages):** [Enlace pendiente]()
- **Juego en Vivo (itch.io):** [Enlace pendiente]()

---

</div>

## 📖 1. Visión General y Narrativa

**Mi Perrito: La Promesa de Pochis** es un videojuego web de simulación y cuidado de mascotas virtuales (estilo *Pou* y *Tamagotchi*), diseñado bajo un enfoque emocional de rescate animal y vínculo humano-canino.

La protagonista es una recreación artística y técnica de la perrita real de la autora: una pequeña mestiza de tonalidad beige/arena claro, pelaje desgreñado y alborotado (*scruffy*), orejitas caídas y tiernos ojos vivaces de gran expresividad. 

El juego transporta al jugador a través de una experiencia íntima de superación y amor en 3 actos: desde el momento vulnerable en que es rescatada de las calles, desnutrida y asustadiza, hasta transformarse en una perrita radiante, sana y amada que celebra su primer cumpleaños en un hogar lleno de alegría.

```
       [ Rescate Callejero ] ---> [ Sanación & Vacunas ] ---> [ Vínculo & Juegos ] ---> [ ¡Fiesta de Cumpleaños! ]
         (Capítulo 1: Tímida)       (Higiene y Salud)          (Capítulo 2: Feliz)         (Capítulo 3: Inseparables)
```

---

## 🛠️ 2. Arquitectura de Software y Stack Tecnológico

El proyecto está estructurado con una arquitectura modular desacoplada basada en el patrón **Observador (Event-Driven PubSub)** y una máquina de estados visuales por capas dibujada proceduralmente en HTML5 Canvas 2D:

```
┌────────────────────────────────────────────────────────────────────────┐
│                          index.html (Viewport)                         │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
       ┌────────────────────────────┼────────────────────────────┐
       ▼                            ▼                            ▼
┌──────────────┐           ┌──────────────────┐         ┌─────────────────┐
│ SceneManager │           │    GameState     │         │   ModalQueue    │
│  (Canvas 2D) │ ◄─────────┤ (Observer Pattern│────────►│  (FIFO Modals)  │
└──────┬───────┘           │  & LocalStorage) │         └─────────────────┘
       │                   └────────┬─────────┘
       ▼                            ▼
┌──────────────┐           ┌──────────────────┐
│  Puppy Core  │           │   AudioManager   │
│  (State FSM) │           │ (Web Audio API)  │
└──────────────┘           └──────────────────┘
```

### Tecnologías Clave:
- **Vite 5:** Bundler de ultra alto rendimiento con soporte ES Modules nativo y HMR (Hot Module Replacement) instantáneo.
- **Phaser 4 Engine (v4.2.1):** Coordinador de escenas (`Scene`), integración con el pipeline de renderizado y transformaciones espaciales.
- **Canvas 2D Procedural Renderer:** Renderizado vectorial y capas 2.5D en tiempo real a 60 FPS con sombreado de volumen, iluminación difusa y física de oscilación.
- **Web Audio API Sintetizado:** Efectos de sonido (ladridos, masticación, burbujas de jabón, ronroneos, clicks de interfaz y fanfarrias) generados por código mediante osciladores, moduladores de frecuencia y filtros paso bajo, garantizando cero latencia y total independencia de archivos de audio externos.
- **StorageManager:** Persistencia automática del progreso en `localStorage` con validación de integridad de esquema y migraciones seguras.
- **ModalQueue:** Controlador FIFO estricto para ventanas modales emergentes que previene colisiones visuales entre diálogos narrativos, carnet de vacunas y victorias de minijuegos.

---

## 🐶 3. Máquina de Estados Visuales de la Perrita (FSM)

El renderizador de la perrita evalúa continuamente el estado interno de vitalidad en cada frame para transicionar de forma fluida entre 5 estados emocionales prioritarios:

| Prioridad | Estado | Condición de Activación | Manifestación Visual y Física |
| :---: | :--- | :--- | :--- |
| **P1** | **Cansada / Somnolienta** | `Energía < 35%` | Párpados entrecerrados, respiración lenta y pesada, emisión de partículas `"Zzz"` procedurales flotantes. |
| **P2** | **Hambrienta** | `Hambre < 40%` | Mirada decaída, pancita encogida y burbuja de pensamiento dinámica flotando sobre su cabeza con un huesito. |
| **P3** | **Tímida / Sucia** | `Higiene < 60%` | Manchas y salpicaduras de barro orgánicas en su pelaje, postura encogida, pelaje desgreñado y orejitas agachadas. |
| **P4** | **Feliz / Radiante** | `Todas las barras ≥ 75%` | Sonrisa brillante con rubor en mejillas, movimiento rápido y eufórico de colita (*wagging*), destellos estelares dorados flotantes. |
| **P5** | **Base / Idle** | Estado Equilibrado | Respiración armónica mediante onda senoidal (`sin(time)`), parpadeo natural aleatorio y orejitas flexibles con física secundaria. |

---

## 📊 4. Sistema de Necesidades Vitales y Progresión Narrativa

### 4.1. Necesidades Vitales (Mecánicas tipo *Pou*)
El sistema de cuidados se compone de 4 pilares con degradación en tiempo real calibrada:
- 🍖 **Hambre:** Se satisface en la **Cocina** suministrando croquetas balanceadas o premios caninos. Incluye animaciones de masticación y rechazo tierno cuando está satisfecha.
- 🛁 **Higiene:** Se restaura en el **Baño** mediante esponja interactiva y agua espumosa. La suciedad desaparece progresivamente por frotamiento táctil.
- ⚡ **Energía:** Se regenera en la **Habitación / Dormir**. Permite apagar las luces para una siesta reparadora nocturna que recupera la energía al 100% y da paso a un nuevo día.
- 💖 **Diversión:** Se nutre jugando en los minijuegos del parque y recibiendo caricias interactivas con el cursor o el dedo.

### 4.2. Árbol de Progresión en 3 Capítulos
El juego implementa una progresión secuencial estricta donde cada logro narrativo desbloquea nuevas mecánicas:

```
[ CAPÍTULO 1: SANAR Y CONFIAR ]
 │  • Condición de entrada: Rescate de la perrita (sucia y asustadiza).
 │  • Restricciones: Minijuegos 2 y 3 bloqueados con candado; sección de pijamas bloqueada.
 │  • Reto de superación: Completar el primer baño + Estampar los 3 sellos del Carnet de Vacunas (Antirrábica, Parvovirus, Polivalente).
 └──► Desbloqueo: Transición celebratoria a Capítulo 2.

[ CAPÍTULO 2: VOLVIENDO A JUGAR ]
 │  • Desbloqueos inmediatos: Acceso a la Biblioteca completa de 3 minijuegos y colección de Pijamas en el vestuario.
 │  • Dinámica: El vínculo inicia en 15% y requiere cuidados constantes y sesiones de juego.
 │  • Reto de superación: Llevar el Vínculo al 100% interactuando y jugando en los 3 minijuegos.
 └──► Desbloqueo: Gran Transición al Acto Final.

[ CAPÍTULO 3: INSEPARABLES (EL CUMPLEAÑOS) ]
    • Clímax narrativo: La perrita cumple su primer año en familia.
    • Evento: Escena de cumpleaños con tarta festiva, gorrito de cono rosa brillante, lluvia de confeti y fuegos artificiales.
```

---

## 🕹️ 5. Biblioteca de Minijuegos Arcade

Para solventar la alimentación y las vacunas, el jugador gana **Huellitas** (moneda oficial del juego) en una biblioteca de minijuegos con mecánicas arcade completas:

```
┌─────────────────────────┬─────────────────────────┬─────────────────────────┐
│   1. Atrapa la Pelota   │  2. Huellitas Memoria   │   3. Paseo en Parque    │
├─────────────────────────┼─────────────────────────┼─────────────────────────┤
│ Atrapa pelotas y huesos │ Encuentra las parejas   │ Esquiva charcos y salta │
│ que caen del cielo.     │ de accesorios y comida  │ obstáculos mientras     │
│ ¡Cuidado con las rocas  │ contra reloj.           │ recoges premios a toda  │
│ con lodo que restan vida!│ Bonificaciones x combo. │ velocidad.              │
└─────────────────────────┴─────────────────────────┴─────────────────────────┘
```

---

## 👗 6. Camerino y Sistema de Anclaje de Coordenadas 2.5D

Para erradicar la ropa desalineada o flotante, el sistema de vestuario opera mediante **Puntos de Anclaje Dinámicos (Anchor Points)** calculados con relación al hueso y ciclo de respiración de la perrita:

- 🎩 **Head Anchor (`x, y - radio * 0.95`):** Posiciona con precisión gorras deportivas y el cono de fiesta rosa en la coronilla, entre sus orejas caídas.
- 🕶️ **Eyes Anchor (`x, y - radio * 0.1`):** Centra las gafas y lentes de sol exactamente sobre sus pupilas expresivas.
- 🎀 **Neck Anchor (`x, y + radio * 0.45`):** Ajusta corbatines y pañuelos triangulares ajustados al cuello sin solaparse con la barbilla.
- 👕 **Torso Anchor (`x, y + radio * 0.95`):** Viste suéteres y pijamas enterizas respetando la postura sentada y el volumen de sus patitas delanteras. Las pijamas otorgan un bono de descanso en el modo noche.

---

## 🧠 7. Heurísticas de Usabilidad Nielsen Aplicadas

El diseño de interfaz (UI) y experiencia de usuario (UX) se rige rigurosamente por los 10 principios de usabilidad de Jakob Nielsen:

1. **Visibilidad del estado del sistema:** Barras de progreso en tiempo real con porcentajes, contadores de huellitas, indicador del capítulo actual y sellos en el carnet médico.
2. **Correspondencia entre el sistema y el mundo real:** Metáforas cotidianas caninas (esponja para bañar, croquetas para alimentar, cama para dormir y carnet de vacunas veterinario).
3. **Control y libertad del usuario:** Botón para pausar el juego en cualquier momento, selector libre de pestañas y botón destacado de *"Quitar todo el vestuario"*.
4. **Consistencia y estándares:** Iconografía intuitiva, paleta de colores pastel cálida (#FFF9F5, #FFE4E6, #D4EDDA, #BEE3F8) y comportamiento coherente en todos los modales.
5. **Prevención de errores:** Diálogos modales gestionados por `ModalQueue` (FIFO) para evitar solapamiento de ventanas o bloqueos de eventos táctiles.
6. **Reconocimiento antes que recuerdo:** Tienda de vestuario organizada por pestañas categóricas claras (*Pijamas, Lazos, Gorros, Gafas*) con badges de *"Equipado"* y costo visible.
7. **Flexibilidad y eficiencia de uso:** Soporte completo e híbrido para pantallas táctiles (móviles/tablets) y ratón/teclado en navegadores de escritorio.
8. **Diseño estético y minimalista:** Contenedor responsivo centrado (proporción 430 × 840 px) libre de distracciones visuales o elementos sobrantes.
9. **Ayuda a los usuarios a reconocer, diagnosticar y recuperarse de errores:** Mensajes contextuales tiernos cuando la perrita está llena, cansada o rechaza una acción inválida.
10. **Ayuda y documentación:** Modal de instrucciones accesible en todo momento desde el HUD superior mediante el botón `?`.

---

## 📂 8. Estructura del Proyecto

```text
betancourt-alison-jueg-gr3/
├── .github/
│   └── workflows/
│       └── deploy.yml              # Pipeline de integración continua (CI/CD)
├── assets/                         # Sprites vectoriales SVG originales
│   ├── clothes/                    # Ropa, accesorios, lazos y sombreros
│   └── puppy/                      # Bocetos y siluetas base
├── css/
│   └── style.css                   # Hoja de estilos pastel, layout responsivo y animaciones
├── public/                         # Archivos estáticos servidos directamente por Vite
│   └── assets/                     # Copia de recursos para el pipeline de build
├── src/                            # Código fuente modular (ES6+)
│   ├── core/                       # Núcleo de lógica y arquitectura
│   │   ├── AudioManager.js         # Sintetizador procedural con Web Audio API
│   │   ├── GameState.js            # Máquina de estado global y patrón Observador
│   │   └── StorageManager.js       # Persistencia segura con localStorage
│   ├── game/                       # Lógica de juego y simulación de la perrita
│   │   ├── scenes/                 # Escenas interactivas especializadas
│   │   │   ├── BathScene.js        # Minijuego de baño, esponja y burbujas
│   │   │   ├── BootScene.js        # Precarga y verificación de recursos
│   │   │   ├── CatchGameScene.js   # Minijuego: Atrapa la Pelota
│   │   │   ├── KitchenScene.js     # Alimentación y animaciones de masticación
│   │   │   ├── MemoryGameScene.js  # Minijuego: Huellitas de Memoria
│   │   │   ├── ParkRunnerScene.js  # Minijuego: Carrera en el Parque
│   │   │   ├── PlayScene.js        # Parque de recreo principal
│   │   │   ├── RoomScene.js        # Habitación y caricias
│   │   │   ├── SleepScene.js       # Modo noche y descanso
│   │   │   └── WardrobeScene.js    # Camerino y probador de ropa
│   │   ├── AssetDefinitions.js     # Catálogo de vestuario y coordenadas
│   │   ├── Puppy.js                # Renderizado procedural 2.5D y FSM de 5 estados
│   │   └── SceneManager.js         # Coordinador maestro de escenas y ciclo a 60 FPS
│   ├── ui/                         # Sistema de interfaz de usuario y modales
│   │   ├── BirthdayVictoryModal.js # Celebración épica de cumpleaños (Capítulo 3)
│   │   ├── ChapterTransitionModal.js# Anuncio de nuevo capítulo desbloqueado
│   │   ├── CriticalDefeatModal.js  # Notificación de agotamiento
│   │   ├── InstructionsModal.js    # Manual de juego in-game
│   │   ├── ModalQueue.js           # Cola FIFO anti-superposición
│   │   ├── MorningSummaryModal.js  # Resumen de descanso al amanecer
│   │   ├── NameModal.js            # Asignación de nombre a la perrita
│   │   ├── PauseModal.js           # Pausa de partida
│   │   ├── PrologueModal.js        # Historia interactiva del rescate
│   │   ├── ResultsModal.js         # Marcador y recompensa de minijuegos
│   │   └── VaccinationCardModal.js # Carnet veterinario interactivo con sellos
│   └── main.js                     # Punto de entrada de la aplicación
├── .gitignore                      # Reglas de exclusión de Git para grado industrial
├── index.html                      # Contenedor HTML5 principal
├── package.json                    # Manifiesto de dependencias y scripts de ejecución
├── README.md                       # Documentación técnica integral
└── vite.config.js                  # Configuración de compilación con base relativa './'
```

---

## 💻 9. Ejecución y Compilación Local

Para ejecutar el proyecto en tu entorno local de desarrollo, asegúrate de contar con [Node.js](https://nodejs.org/) instalado (versión 18 o superior recomendada):

### 1. Clonar el repositorio
```bash
git clone https://github.com/2026B-Sof-Jueg-Gr3/betancourt-alison-jueg-gr3.git
cd betancourt-alison-jueg-gr3
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Iniciar el servidor local de desarrollo
```bash
npm run dev
```
> Abre tu navegador en la URL indicada en la consola (usualmente `http://localhost:5173/`).

### 4. Compilar para producción (Build)
```bash
npm run build
```
> Genera los archivos estáticos empaquetados y optimizados dentro del directorio `dist/`.

### 5. Previsualizar la compilación de producción
```bash
npm run preview
```

---

## 👩‍💻 10. Créditos y Autoría

- **Desarrolladora & Artista Técnica:** Alison Betancourt
- **Asignatura:** ISWD823 - Desarrollo de Videojuegos Web
- **Inspiración:** Basado con mucho cariño en su perrita real, rescatada y adoptada para llenarle la vida de felicidad.
- **Licencia:** MIT License &middot; Libre para fines formativos y académicos.
