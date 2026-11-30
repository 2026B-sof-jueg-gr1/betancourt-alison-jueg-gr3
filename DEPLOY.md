# 🚀 Guía de Despliegue: GitHub Pages e itch.io

Este proyecto está construido con **Vite**, **HTML5 Canvas** y **Phaser 4**, configurado con rutas relativas estrictas (`base: './'`) y audio Web Audio API procedural sin dependencias externas. Esto garantiza que funcione de inmediato tanto en un subdirectorio (GitHub Pages) como dentro de un iframe con CDN cruzado (itch.io).

---

## 🛠️ Paso 1: Compilar el Proyecto Localmente

Abre tu terminal en la carpeta del proyecto y ejecuta:

```powershell
# 1. Instalar dependencias (solo si no lo has hecho)
npm install

# 2. Compilar el juego para producción
npm run build
```

Esto generará la carpeta `dist/` con todos los archivos minificados y optimizados:
```text
dist/
├── index.html
├── assets/
│   ├── index-xxxx.js
│   ├── index-xxxx.css
│   └── ...
└── ...
```

### Probar la compilación antes de publicar:
```powershell
npm run preview
```
Abre la URL indicada (habitualmente `http://localhost:4173`) para verificar que el juego compilado cargue perfecto.

---

## 🌐 Paso 2: Publicar en GitHub Pages

Tienes dos opciones para GitHub Pages:

### Opción A (Recomendada: Automática con GitHub Actions)
El repositorio ya incluye el flujo configurado en `.github/workflows/deploy.yml`:
1. Sube tus cambios a GitHub:
   ```powershell
   git add .
   git commit -m "feat: Preparar juego para GitHub Pages e itch.io"
   git push origin main
   ```
2. En tu repositorio en GitHub, ve a **Settings** ➔ **Pages** (en el menú lateral izquierdo).
3. En **Build and deployment** ➔ **Source**, selecciona **GitHub Actions**.
4. ¡Listo! En la pestaña **Actions** verás cómo se compila y publica automáticamente. Tu juego estará disponible en:
   `https://<tu-usuario>.github.io/<nombre-del-repo>/`

---

### Opción B (Manual por rama `gh-pages`)
Si prefieres subir la carpeta `dist/` directamente a una rama `gh-pages`:
```powershell
# 1. Compilar
npm run build

# 2. Desplegar la carpeta dist a la rama gh-pages
npx gh-pages -d dist
```
En **Settings** ➔ **Pages** en GitHub, selecciona la rama `gh-pages` y la carpeta `/ (root)`.

---

## 🕹️ Paso 3: Publicar en itch.io

Itch.io aloja juegos web ejecutándolos en un iframe seguro.

### 1. Crear el archivo `.zip`
> [!IMPORTANT]
> **REGLA DE ORO DE ITCH.IO:** El archivo `index.html` debe estar en la **raíz del archivo .zip**, NO dentro de una subcarpeta `dist/`.

#### En Windows (PowerShell):
Ejecuta este comando en la terminal para crear el ZIP empaquetando el contenido de `dist/`:
```powershell
Compress-Archive -Path dist/* -DestinationPath juego-itch.zip -Force
```
*(O también puedes entrar a la carpeta `dist/`, seleccionar todos los archivos que están adentro, hacer clic derecho y elegir **Comprimir en archivo ZIP**).*

---

### 2. Configurar la Ficha en itch.io
1. Entra a tu cuenta en [itch.io](https://itch.io) y haz clic en **Create new project** (Crear nuevo proyecto).
2. Completa los datos básicos:
   * **Title:** Mi Perrito (o el título que prefieras).
   * **Classification:** **Games**.
   * **Kind of project:** Selecciona **HTML** (*You have a ZIP or HTML file that will be played in the browser*).
3. En la sección **Uploads**:
   * Haz clic en **Upload files** y sube el archivo `juego-itch.zip`.
   * Marca la casilla: **This file will be played in the browser**.
4. En la sección **Embed options**:
   * **Viewport dimensions:** 
     * Width: **430** px
     * Height: **840** px
     *(Estas son las dimensiones exactas del contenedor móvil de nuestra app)*.
   * Marca la casilla: **Mobile friendly** (Orientation: **Portrait**).
   * Marca la casilla: **Automatically start on page load**.
   * Marca la casilla: **Fullscreen button** (opcional, pero recomendado).
5. En la sección **Visibility & access**:
   * Selecciona **Draft** o **Restricted** para probarlo primero, o **Public** cuando desees que todos jueguen.
6. Haz clic en **Save & view page** para probar el juego en vivo dentro de itch.io.
