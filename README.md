# Mi Perrito - Mascota Virtual | Phaser 4 (ISWD823) 🐶

**Reto Individual:** Setup, Desarrollo y Despliegue con Phaser  
**Asignatura:** ISWD823  
**Estudiante:** Alison Betancourt  
**Organización:** 2026B-Sof-Jueg-Gr3  
**Repositorio:** betancourt-alison-jueg-gr3  

---

## 🎮 Descripción del Juego

¡Bienvenido a **Mi Perrito**! Una mascota virtual interactiva desarrollada desde cero combinando **HTML5, CSS3, JavaScript y el motor de videojuegos Phaser 4 (v4.2.1)**.

El juego implementa:
- **Motor Phaser 4:** Renderizado en Canvas/WebGL con físicas **Arcade**, sistema de cámara con seguimiento (`cameras.main.startFollow`), animaciones por **Tweens** y sistemas de partículas.
- **Controles Híbridos (Teclado + Ratón/Touch):**
  - **Flechas del teclado (`←` y `→`):** Mueven al perrito a la izquierda y derecha tanto en la habitación como en el parque.
  - **Flecha arriba (`↑`) / Barra espaciadora:** Hace saltar al perrito y activa caricias/chispas.
  - **Ratón / Pantalla táctil:** Interactúa con los accesorios, esponja de baño, botones de actividad y permite lanzar/arrastrar la pelota de tenis.
- **Escenas Interactivas (`Phaser.Scene`):**
  1. `BootScene`: Carga de recursos vectoriales y texturas procedurales.
  2. `RoomScene` (Habitación): Acaricia y pasea a tu perrito, con partículas de corazones flotantes y reacciones.
  3. `BathScene` (Baño): Frota con la esponja interactiva para generar espuma de jabón y haz clic en las burbujas para explotarlas.
  4. `WardrobeScene` (Vestuario): Prueba gorras, gafas y corbatines en tiempo real en la pasarela.
  5. `PlayScene` (Parque de Juegos): Pelota de tenis con físicas y rebotes reales donde el perrito corre a buscarla y la trae de regreso.
  6. `SleepScene` (Dormir): Modo nocturno con luna, cielo estrellado y partículas "Zzz" para regenerar energía.

---

## 🚀 Cómo Probar el Proyecto

### 1. Con Live Server (Requisito Paso 5 de la Guía)
1. Abre esta carpeta en **VS Code**.
2. Asegúrate de tener la extensión **Live Server** instalada.
3. Haz clic derecho sobre el archivo `index.html` y selecciona **"Open with Live Server"**.
4. ¡El juego abrirá en tu navegador en `http://127.0.0.1:5500/index.html`!
5. Usa las **flechas del teclado** para mover a tu perrito y el ratón para interactuar con todas las actividades.

### 2. Apertura Directa Local
Simplemente haz doble clic en el archivo `index.html`. Funciona de forma 100% autónoma y sin dependencias externas.

---

## 🌐 Despliegue en GitHub Pages (Paso 7 de la Guía)

El proyecto está preparado para funcionar directamente en la raíz `/(root)` de tu repositorio:

1. Ve a tu repositorio en GitHub: `https://github.com/2026B-Sof-Jueg-Gr3/betancourt-alison-jueg-gr3`.
2. Haz clic en **Settings** (Configuración) ⚙️.
3. En el menú lateral izquierdo, selecciona la sección **Pages**.
4. En **Source**, selecciona **Deploy from a branch**.
5. En **Branch**, selecciona tu rama **main** y la carpeta `/(root)`.
6. Haz clic en **Save** (Guardar).
7. Espera unos minutos y tu juego estará público en:  
   `https://2026b-sof-jueg-gr3.github.io/betancourt-alison-jueg-gr3/`

---

## 📋 Formato de Entrega para Microsoft Teams (Paso 8)

Copia y pega el siguiente mensaje en el canal de Teams de la asignatura:

```text
Mi Proyecto Phaser - Alison Betancourt
Link al juego: https://2026b-sof-jueg-gr3.github.io/betancourt-alison-jueg-gr3/
Link al código: https://github.com/2026B-Sof-Jueg-Gr3/betancourt-alison-jueg-gr3
```
