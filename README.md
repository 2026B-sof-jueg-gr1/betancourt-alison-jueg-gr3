# Mi Perrito - Mascota Virtual con Phaser 4 🐶

¡Bienvenido a **Mi Perrito**! Una adorable mascota virtual interactiva desarrollada con **HTML5, CSS3, JavaScript y el motor de videojuegos 2D Phaser 4 (v4.2.1)**.

El proyecto utiliza exclusivamente los gráficos y assets vectoriales SVG originales, aprovechando la potencia del nuevo motor de renderizado de Phaser 4 para brindar animaciones fluidas, físicas reales, sistemas de partículas y una experiencia visual de alta calidad.

---

## 🎮 Características con Phaser 4

- **Motor Phaser 4:**
  - Renderizado automático de última generación en **WebGL** y **Canvas**.
  - Escalado responsivo adaptado a dispositivos móviles y escritorio (`Phaser.Scale.FIT`).
  - Sistema de física **Arcade Physics** para colisiones y gravedad.
  - Animaciones avanzadas mediante **Tweens** (rebotes elásticos, respiración, giros).
  - Efectos visuales con **partículas interactivas** (corazones flotantes, burbujas de jabón irisadas, estrellas brillantes, polvo de pasto, Zzz de descanso).

- **Gestión de Escenas (`Phaser.Scene`):**
  1. `BootScene`: Inicialización de assets SVG y generación de texturas procedurales (pelota de tenis con costuras, esponja, corazones, estrellas).
  2. `RoomScene` (Habitación): Pared pastel, suelo de madera, alfombra suave y ventana con luz solar. Acaricia a tu perrito directamente en pantalla para hacerlo saltar de felicidad y soltar corazones.
  3. `BathScene` (Baño): Azulejos, bañera de porcelana y agua. Puedes frotar al perrito con la esponja interactiva (arrastrándola o mediante botón) para crear espuma, y hacer clic en las burbujas flotantes para reventarlas. ¡Al secarlo brillará de limpio!
  4. `WardrobeScene` (Vestuario): Pasarela con tarima redonda e iluminación de camerino. Pruébale gorras, lentes y corbatines en tiempo real con efectos de estrellas mágicas.
  5. `PlayScene` (Parque de Juegos): Pradera con colinas y nubes en movimiento. Lanza la pelota de tenis con físicas y rebotes reales; tu perrito correrá, la atrapará en el aire y la traerá de vuelta.
  6. `SleepScene` (Dormir): Habitación nocturna con cielo estrellado interactivo y luna creciente. Cuando duerme, la luz se atenúa suavemente y flotan letras "Zzz" mientras recupera energía.

---

## 🛠️ Tecnologías Utilizadas

- **Phaser 4 (`phaser.min.js` v4.2.1):** Motor de videojuegos 2D para renderizado, físicas, partículas, tweens y escenas.
- **HTML5 & CSS3:** Estructura de la aplicación, paleta kawaii, diseño responsive y barra de estado.
- **JavaScript Moderno:** Lógica del juego, interacción de interfaz y almacenamiento persistente en `localStorage`.
- **Gráficos SVG:** Assets vectoriales originales para el cuerpo del perrito y su ropa/accesorios (`assets/puppy/` y `assets/clothes/`).

---

## 🚀 Cómo Jugar y Ejecutar el Proyecto con Vite

### 1. Iniciar en modo desarrollo local:
Abre una terminal en la carpeta del proyecto y ejecuta:
```bash
npm run dev
```
Vite iniciará instantáneamente un servidor local (por defecto en `http://localhost:8080/`) y abrirá el juego en tu navegador web. Cada cambio que guardes se actualizará automáticamente en tiempo real (*Hot Module Replacement*).

### 2. Generar versión para producción / GitHub Pages:
Para compilar y empaquetar el juego optimizado para subirlo a GitHub Pages:
```bash
npm run build
```
Esto creará la carpeta `dist/` con todo el juego empaquetado, minificado y listo para desplegar.

### 3. Previsualizar la versión compilada:
```bash
npm run preview
```

---

¡Disfruta mucho jugando y cuidando a tu nueva mascota virtual! 🐾
