/**
 * Motor de Juego Phaser 4 para "Mi Perrito"
 * Desarrollado para renderizar gráficos 2D avanzados, físicas arcade,
 * sistema de partículas, animaciones tweens y gestión de escenas.
 */

// =============================================================================
// CLASE PUPPY (Contenedor interactivo del perrito y sus accesorios)
// =============================================================================
class PuppyContainer extends Phaser.GameObjects.Container {
    constructor(scene, x, y, isSleeping = false) {
        super(scene, x, y);
        this.scene = scene;
        this.isSleepingState = isSleeping;
        this.originalY = y;
        this.originalX = x;
        this.isBusy = false;

        // 1. Sombra bajo el perrito
        this.shadow = scene.add.ellipse(0, 56, 96, 22, 0x000000, 0.18);
        this.add(this.shadow);

        // 2. Sprite base del cuerpo
        const texture = isSleeping ? 'puppy_sleep' : 'puppy_base';
        this.bodySprite = scene.add.image(0, 0, texture);
        this.bodySprite.setDisplaySize(150, 150);
        this.add(this.bodySprite);

        // 3. Capas de accesorios (Orden: Cuello -> Cara -> Cabeza)
        this.neckAcc = scene.add.image(0, 0, 'neck_bowtie').setDisplaySize(150, 150).setVisible(false);
        this.faceAcc = scene.add.image(0, 0, 'glasses_sun').setDisplaySize(150, 150).setVisible(false);
        this.headAcc = scene.add.image(0, 0, 'hat_cap').setDisplaySize(150, 150).setVisible(false);

        this.add(this.neckAcc);
        this.add(this.faceAcc);
        this.add(this.headAcc);

        // Configurar tamaño interactivo
        this.setSize(140, 140);
        this.setInteractive({ useHandCursor: true });

        scene.add.existing(this);
        this.updateAccessories();

        if (isSleeping) {
            this.startSleepAnimation();
        } else {
            this.startIdleAnimation();
        }
    }

    updateAccessories() {
        const acc = window.gameState ? window.gameState.accessories : {};
        
        // Cuello
        if (acc && acc.neck && this.scene.textures.exists(acc.neck)) {
            this.neckAcc.setTexture(acc.neck).setVisible(true);
        } else {
            this.neckAcc.setVisible(false);
        }

        // Cara
        if (acc && acc.face && this.scene.textures.exists(acc.face)) {
            this.faceAcc.setTexture(acc.face).setVisible(true);
        } else {
            this.faceAcc.setVisible(false);
        }

        // Cabeza
        if (acc && acc.head && this.scene.textures.exists(acc.head)) {
            this.headAcc.setTexture(acc.head).setVisible(true);
        } else {
            this.headAcc.setVisible(false);
        }
    }

    startIdleAnimation() {
        if (this.idleTween) this.idleTween.stop();
        this.idleTween = this.scene.tweens.add({
            targets: this,
            scaleY: 1.03,
            scaleX: 0.98,
            duration: 1200,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
    }

    startSleepAnimation() {
        if (this.idleTween) this.idleTween.stop();
        this.idleTween = this.scene.tweens.add({
            targets: this,
            scaleY: 1.05,
            scaleX: 0.96,
            duration: 1800,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
    }

    pet() {
        if (this.isBusy) return;
        this.isBusy = true;

        if (this.idleTween) this.idleTween.pause();

        // Squash & Jump
        this.scene.tweens.add({
            targets: this,
            scaleX: 1.15,
            scaleY: 0.85,
            duration: 100,
            ease: 'Quad.easeOut',
            onComplete: () => {
                // Sube sombra
                this.scene.tweens.add({
                    targets: this.shadow,
                    scaleX: 0.65,
                    alpha: 0.08,
                    duration: 250,
                    yoyo: true
                });

                // Salto arriba
                this.scene.tweens.add({
                    targets: this,
                    y: this.originalY - 45,
                    scaleX: 0.92,
                    scaleY: 1.15,
                    duration: 250,
                    ease: 'Quad.easeOut',
                    yoyo: true,
                    onComplete: () => {
                        // Aterrizaje con rebote elástico
                        this.scene.tweens.add({
                            targets: this,
                            y: this.originalY,
                            scaleX: 1,
                            scaleY: 1,
                            duration: 150,
                            ease: 'Back.easeOut',
                            onComplete: () => {
                                this.isBusy = false;
                                if (this.idleTween) this.idleTween.resume();
                            }
                        });
                    }
                });
            }
        });

        // Partículas de corazones flotantes
        this.emitHearts();
    }

    emitHearts() {
        for (let i = 0; i < 6; i++) {
            const h = this.scene.add.image(
                this.x + Phaser.Math.Between(-35, 35),
                this.y - 20,
                'heart'
            );
            h.setScale(Phaser.Math.FloatBetween(0.5, 0.9));
            h.setAlpha(1);

            this.scene.tweens.add({
                targets: h,
                y: h.y - Phaser.Math.Between(70, 130),
                x: h.x + Phaser.Math.Between(-30, 30),
                alpha: 0,
                scale: 0.3,
                duration: Phaser.Math.Between(900, 1400),
                ease: 'Cubic.easeOut',
                onComplete: () => h.destroy()
            });
        }
    }

    playSparkles() {
        for (let i = 0; i < 8; i++) {
            const s = this.scene.add.image(
                this.x + Phaser.Math.Between(-40, 40),
                this.y + Phaser.Math.Between(-40, 20),
                'star'
            );
            s.setScale(Phaser.Math.FloatBetween(0.4, 0.8));
            s.setAlpha(1);

            this.scene.tweens.add({
                targets: s,
                scale: 0,
                alpha: 0,
                angle: Phaser.Math.Between(-90, 90),
                duration: Phaser.Math.Between(500, 900),
                ease: 'Quad.easeOut',
                onComplete: () => s.destroy()
            });
        }
    }

    setPoseSleeping(isSleeping) {
        this.isSleepingState = isSleeping;
        const texture = isSleeping ? 'puppy_sleep' : 'puppy_base';
        this.bodySprite.setTexture(texture);
        if (isSleeping) {
            this.startSleepAnimation();
        } else {
            this.startIdleAnimation();
        }
    }
}

// =============================================================================
// 1. BOOT SCENE: Carga y generación de texturas
// =============================================================================
class BootScene extends Phaser.Scene {
    constructor() {
        super({ key: 'BootScene' });
    }

    preload() {
        // Carga de SVGs usando Data URIs generados desde los assets oficiales
        if (window.SVG_ASSETS) {
            for (const [key, svg] of Object.entries(window.SVG_ASSETS)) {
                this.load.image(key, window.svgToDataUri(svg));
            }
        }
    }

    create() {
        this.generateProceduralTextures();
        this.scene.start('RoomScene');
    }

    generateProceduralTextures() {
        // 1. Pelota de Tenis
        if (!this.textures.exists('ball')) {
            const cv = this.textures.createCanvas('ball', 64, 64);
            const ctx = cv.getContext();
            const grad = ctx.createRadialGradient(24, 20, 4, 32, 32, 28);
            grad.addColorStop(0, '#f9ff85');
            grad.addColorStop(0.7, '#c2e600');
            grad.addColorStop(1, '#8fa800');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(32, 32, 28, 0, Math.PI * 2);
            ctx.fill();

            // Costuras curvas blancas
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
        if (!this.textures.exists('bubble')) {
            const cv = this.textures.createCanvas('bubble', 64, 64);
            const ctx = cv.getContext();
            const grad = ctx.createRadialGradient(26, 22, 2, 32, 32, 28);
            grad.addColorStop(0, 'rgba(255, 255, 255, 0.2)');
            grad.addColorStop(0.6, 'rgba(168, 220, 255, 0.35)');
            grad.addColorStop(0.9, 'rgba(255, 182, 220, 0.55)');
            grad.addColorStop(1, 'rgba(255, 255, 255, 0.85)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(32, 32, 28, 0, Math.PI * 2);
            ctx.fill();

            // Brillo blanco
            ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
            ctx.beginPath();
            ctx.ellipse(22, 18, 7, 4, -Math.PI / 4, 0, Math.PI * 2);
            ctx.fill();
            cv.refresh();
        }

        // 3. Corazón kawaii
        if (!this.textures.exists('heart')) {
            const cv = this.textures.createCanvas('heart', 48, 48);
            const ctx = cv.getContext();
            ctx.fillStyle = '#ff477e';
            ctx.beginPath();
            ctx.moveTo(24, 40);
            ctx.bezierCurveTo(8, 26, 4, 16, 4, 10);
            ctx.bezierCurveTo(4, 2, 14, 0, 24, 8);
            ctx.bezierCurveTo(34, 0, 44, 2, 44, 10);
            ctx.bezierCurveTo(44, 16, 40, 26, 24, 40);
            ctx.fill();

            // Brillo
            ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
            ctx.beginPath();
            ctx.ellipse(14, 10, 4, 2, -Math.PI / 4, 0, Math.PI * 2);
            ctx.fill();
            cv.refresh();
        }

        // 4. Estrella de brillo
        if (!this.textures.exists('star')) {
            const cv = this.textures.createCanvas('star', 48, 48);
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
        if (!this.textures.exists('sponge')) {
            const cv = this.textures.createCanvas('sponge', 64, 48);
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

            // Poros de la esponja
            ctx.fillStyle = '#e58e26';
            [[16, 16, 3], [28, 14, 2.5], [44, 18, 3.5], [20, 28, 2], [36, 26, 4], [48, 32, 2.5], [26, 36, 3]].forEach(([x, y, r]) => {
                ctx.beginPath();
                ctx.arc(x, y, r, 0, Math.PI * 2);
                ctx.fill();
            });
            cv.refresh();
        }

        // 6. Nube suave
        if (!this.textures.exists('cloud')) {
            const cv = this.textures.createCanvas('cloud', 120, 60);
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
        if (!this.textures.exists('zzz')) {
            const cv = this.textures.createCanvas('zzz', 40, 40);
            const ctx = cv.getContext();
            ctx.fillStyle = '#9aaabf';
            ctx.font = 'bold 28px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('Z', 20, 20);
            cv.refresh();
        }
    }
}

// =============================================================================
// 2. ROOM SCENE: Habitación principal, caricias y juego libre
// =============================================================================
class RoomScene extends Phaser.Scene {
    constructor() {
        super({ key: 'RoomScene' });
    }

    create() {
        const { width, height } = this.scale;

        // 1. Pared de fondo pastel
        const bg = this.add.graphics();
        bg.fillGradientStyle(0xfff3dc, 0xfff3dc, 0xfce8d5, 0xfce8d5, 1);
        bg.fillRect(0, 0, width, height);

        // Patrón suave en la pared
        bg.lineStyle(1, 0xc69c78, 0.15);
        for (let x = 20; x < width; x += 40) {
            bg.lineBetween(x, 0, x, height - 120);
        }

        // Zócalo de madera
        bg.fillStyle(0xc69c78, 1);
        bg.fillRect(0, height - 128, width, 14);

        // Suelo de madera cálida
        bg.fillStyle(0xe2be9b, 1);
        bg.fillRect(0, height - 114, width, 114);
        bg.lineStyle(2, 0xb88863, 0.4);
        for (let y = height - 114; y < height; y += 28) {
            bg.lineBetween(0, y, width, y);
        }

        // Alfombra ovalada suave
        const rug = this.add.ellipse(width / 2, height - 65, 280, 80, 0xf8c8dc, 0.85);
        rug.setStrokeStyle(3, 0xf3a8c4, 0.8);

        // Ventana con luz solar
        const win = this.add.graphics();
        win.fillStyle(0xffffff, 0.9);
        win.fillRoundedRect(60, 40, 100, 110, 12);
        win.fillStyle(0xc8e7f5, 1);
        win.fillRoundedRect(66, 46, 88, 98, 8);
        win.lineStyle(3, 0xffffff, 1);
        win.lineBetween(110, 46, 110, 144);
        win.lineBetween(66, 95, 154, 95);

        // Maceta con planta kawaii
        const plant = this.add.graphics();
        plant.fillStyle(0xe17055, 1);
        plant.fillRoundedRect(350, 120, 36, 32, 4);
        plant.fillStyle(0x00b894, 1);
        plant.fillCircle(360, 110, 12);
        plant.fillCircle(376, 110, 12);
        plant.fillCircle(368, 98, 14);

        // Perrito
        this.puppy = new PuppyContainer(this, width / 2, height - 90);
        this.puppy.on('pointerdown', () => {
            this.puppy.pet();
            if (typeof window.interactWithPuppy === 'function') {
                window.interactWithPuppy();
            }
        });

        // Controles de teclado para mover al perrito y seguimiento de cámara (Paso 4 y 5)
        if (this.input.keyboard) {
            this.cursors = this.input.keyboard.createCursorKeys();
        }
        this.cameras.main.startFollow(this.puppy, true, 0.05, 0.05);

        // Registrar escena activa
        window.activePhaserScene = this;
    }

    update() {
        if (this.cursors && this.puppy && !this.puppy.isBusy) {
            if (this.cursors.left.isDown) {
                this.puppy.x = Phaser.Math.Clamp(this.puppy.x - 3.5, 75, this.scale.width - 75);
                this.puppy.scaleX = -1;
            } else if (this.cursors.right.isDown) {
                this.puppy.x = Phaser.Math.Clamp(this.puppy.x + 3.5, 75, this.scale.width - 75);
                this.puppy.scaleX = 1;
            }
            if (Phaser.Input.Keyboard.JustDown(this.cursors.up) || Phaser.Input.Keyboard.JustDown(this.cursors.space)) {
                this.puppy.pet();
                if (typeof window.interactWithPuppy === 'function') {
                    window.interactWithPuppy();
                }
            }
        }
    }

    updateAccessories() {
        if (this.puppy) this.puppy.updateAccessories();
    }
}

// =============================================================================
// 3. BATH SCENE: Bañera, espuma interactiva, burbujas y esponja
// =============================================================================
class BathScene extends Phaser.Scene {
    constructor() {
        super({ key: 'BathScene' });
        this.bathProgress = 0;
        this.isWashing = false;
    }

    create() {
        const { width, height } = this.scale;
        this.bathProgress = 0;
        this.isWashing = false;

        // Fondo de azulejos celestes
        const bg = this.add.graphics();
        bg.fillStyle(0xc8e7f5, 1);
        bg.fillRect(0, 0, width, height);

        // Líneas de azulejos
        bg.lineStyle(1, 0xffffff, 0.45);
        for (let x = 0; x < width; x += 40) bg.lineBetween(x, 0, x, height);
        for (let y = 0; y < height; y += 40) bg.lineBetween(0, y, width, y);

        // Suelo del baño
        bg.fillStyle(0xaad8ee, 1);
        bg.fillRect(0, height - 80, width, 80);

        // Bañera grande
        const tubX = width / 2;
        const tubY = height - 120;

        // Borde posterior de la bañera
        const tubBack = this.add.graphics();
        tubBack.fillStyle(0xdff2fb, 1);
        tubBack.fillEllipse(tubX, tubY - 20, 300, 70);

        // Perrito dentro de la bañera
        this.puppy = new PuppyContainer(this, tubX, tubY - 35);
        this.puppy.on('pointerdown', () => {
            this.scrubAt(tubX, tubY - 40);
        });

        // Agua de la bañera (frente al perrito)
        const water = this.add.graphics();
        water.fillStyle(0x74b9ff, 0.65);
        water.fillEllipse(tubX, tubY - 10, 270, 50);

        // Frente de la bañera de porcelana
        const tubFront = this.add.graphics();
        tubFront.fillStyle(0xffffff, 1);
        tubFront.fillRoundedRect(tubX - 160, tubY - 15, 320, 80, { tl: 10, tr: 10, bl: 35, br: 35 });
        tubFront.lineStyle(3, 0xb2bec3, 0.6);
        tubFront.strokeRoundedRect(tubX - 160, tubY - 15, 320, 80, { tl: 10, tr: 10, bl: 35, br: 35 });

        // Patas de la bañera
        tubFront.fillStyle(0xdfe6e9, 1);
        tubFront.fillCircle(tubX - 120, tubY + 68, 10);
        tubFront.fillCircle(tubX + 120, tubY + 68, 10);

        // Espuma de jabón en la bañera
        this.foamBubbles = this.add.group();
        this.spawnBathRimFoam(tubX, tubY - 15);

        // Esponja interactiva
        this.sponge = this.add.image(tubX + 120, tubY - 70, 'sponge');
        this.sponge.setInteractive({ draggable: true, useHandCursor: true });

        this.input.setDraggable(this.sponge);

        this.sponge.on('drag', (pointer, dragX, dragY) => {
            this.sponge.x = dragX;
            this.sponge.y = dragY;

            // Si pasa cerca del perrito, generar espuma y limpiar
            const dist = Phaser.Math.Distance.Between(dragX, dragY, this.puppy.x, this.puppy.y);
            if (dist < 80) {
                this.scrubAt(dragX, dragY);
            }
        });

        // Burbujas flotantes periódicas
        this.time.addEvent({
            delay: 1500,
            callback: () => this.spawnFloatingBubble(),
            loop: true
        });

        window.activePhaserScene = this;
    }

    spawnBathRimFoam(tubX, tubY) {
        for (let i = -110; i <= 110; i += 22) {
            const b = this.add.image(tubX + i, tubY + Phaser.Math.Between(-6, 6), 'bubble');
            b.setScale(Phaser.Math.FloatBetween(0.3, 0.55));
            b.setAlpha(0.85);
            this.foamBubbles.add(b);
        }
    }

    spawnFloatingBubble() {
        const { width, height } = this.scale;
        const b = this.add.image(Phaser.Math.Between(80, width - 80), height - 140, 'bubble');
        b.setScale(Phaser.Math.FloatBetween(0.4, 0.8));
        b.setInteractive({ useHandCursor: true });

        // Al hacer clic en la burbuja, ¡explota!
        b.on('pointerdown', () => {
            this.popBubble(b);
        });

        // Flotar hacia arriba con oscilación sinusoidal
        this.tweens.add({
            targets: b,
            y: -50,
            x: b.x + Phaser.Math.Between(-40, 40),
            duration: Phaser.Math.Between(4000, 6000),
            ease: 'Sine.easeOut',
            onComplete: () => b.destroy()
        });
    }

    popBubble(b) {
        // Estrellas / gotas al reventar
        for (let i = 0; i < 4; i++) {
            const star = this.add.image(b.x, b.y, 'star').setScale(0.35);
            this.tweens.add({
                targets: star,
                x: b.x + Phaser.Math.Between(-25, 25),
                y: b.y + Phaser.Math.Between(-25, 25),
                alpha: 0,
                duration: 300,
                onComplete: () => star.destroy()
            });
        }
        b.destroy();
    }

    scrubAt(x, y) {
        // Efecto visual de espuma
        for (let i = 0; i < 3; i++) {
            const foam = this.add.image(x + Phaser.Math.Between(-15, 15), y + Phaser.Math.Between(-15, 15), 'bubble');
            foam.setScale(Phaser.Math.FloatBetween(0.25, 0.45));
            this.tweens.add({
                targets: foam,
                y: foam.y - Phaser.Math.Between(20, 50),
                alpha: 0,
                duration: 600,
                onComplete: () => foam.destroy()
            });
        }

        // Sacudida alegre del perrito
        this.puppy.angle = (this.puppy.angle === 0 || this.puppy.angle < 0) ? 5 : -5;

        // Disparar lógica de baño HTML
        const btnSponge = document.getElementById('btn-sponge');
        if (btnSponge && !btnSponge.classList.contains('hidden')) {
            btnSponge.click();
        }
    }

    washActionFromButton() {
        this.scrubAt(this.puppy.x, this.puppy.y - 20);
        this.tweens.add({
            targets: this.sponge,
            x: this.puppy.x + 30,
            y: this.puppy.y - 15,
            duration: 150,
            yoyo: true,
            repeat: 1
        });
    }

    dryCelebration() {
        this.puppy.angle = 0;
        this.puppy.playSparkles();
        for (let i = 0; i < 15; i++) {
            const s = this.add.image(
                this.puppy.x + Phaser.Math.Between(-80, 80),
                this.puppy.y + Phaser.Math.Between(-60, 40),
                'star'
            );
            s.setScale(Phaser.Math.FloatBetween(0.4, 0.9));
            this.tweens.add({
                targets: s,
                scale: 0,
                alpha: 0,
                duration: 1000,
                ease: 'Quad.easeOut',
                onComplete: () => s.destroy()
            });
        }
    }

    updateAccessories() {
        if (this.puppy) this.puppy.updateAccessories();
    }
}

// =============================================================================
// 4. WARDROBE SCENE: Probador de ropa, accesorios y pasarela
// =============================================================================
class WardrobeScene extends Phaser.Scene {
    constructor() {
        super({ key: 'WardrobeScene' });
    }

    create() {
        const { width, height } = this.scale;

        // Fondo del probador
        const bg = this.add.graphics();
        bg.fillGradientStyle(0xf8c8dc, 0xf8c8dc, 0xddd2f5, 0xddd2f5, 1);
        bg.fillRect(0, 0, width, height);

        // Cortinas laterales suaves
        const curtains = this.add.graphics();
        curtains.fillStyle(0xff85a2, 0.35);
        curtains.fillRect(0, 0, 45, height);
        curtains.fillRect(width - 45, 0, 45, height);

        // Luces de camerino en la parte superior
        for (let x = 60; x <= width - 60; x += 45) {
            this.add.circle(x, 24, 9, 0xffffff, 0.95);
            this.add.circle(x, 24, 14, 0xffe7a3, 0.35);
        }

        // Espejo / Tarima redonda
        const stage = this.add.graphics();
        stage.fillStyle(0xffffff, 0.7);
        stage.fillEllipse(width / 2, height - 70, 240, 65);
        stage.lineStyle(3, 0xffd125, 0.85);
        stage.strokeEllipse(width / 2, height - 70, 240, 65);

        // Perrito en la tarima
        this.puppy = new PuppyContainer(this, width / 2, height - 100);
        this.puppy.on('pointerdown', () => {
            this.puppy.pet();
        });

        window.activePhaserScene = this;
    }

    onAccessoryEquipped() {
        if (this.puppy) {
            this.puppy.updateAccessories();
            this.puppy.playSparkles();
            // Giro alegre
            this.tweens.add({
                targets: this.puppy,
                scaleX: 1.08,
                duration: 150,
                yoyo: true
            });
        }
    }

    updateAccessories() {
        if (this.puppy) this.puppy.updateAccessories();
    }
}

// =============================================================================
// 5. PLAY SCENE: Parque con físicas reales, pelota lanzable y perrito que corre
// =============================================================================
class PlayScene extends Phaser.Scene {
    constructor() {
        super({ key: 'PlayScene' });
        this.isFetching = false;
    }

    create() {
        const { width, height } = this.scale;
        this.isFetching = false;

        // Cielo azul soleado
        const sky = this.add.graphics();
        sky.fillGradientStyle(0x74b9ff, 0x74b9ff, 0x81ecec, 0x81ecec, 1);
        sky.fillRect(0, 0, width, height);

        // Nubes suaves en movimiento
        this.clouds = [
            this.add.image(80, 70, 'cloud').setScale(0.8),
            this.add.image(300, 50, 'cloud').setScale(1.1),
            this.add.image(440, 90, 'cloud').setScale(0.7)
        ];

        // Colinas de fondo
        const hills = this.add.graphics();
        hills.fillStyle(0x55efc4, 0.65);
        hills.fillCircle(120, height - 40, 180);
        hills.fillCircle(380, height - 50, 160);

        // Pradera frontal
        const grass = this.add.graphics();
        grass.fillStyle(0x00b894, 1);
        grass.fillRect(0, height - 110, width, 110);
        grass.fillStyle(0x00a884, 1);
        grass.fillRect(0, height - 40, width, 40);

        // Flores en el pasto
        for (let i = 30; i < width; i += 50) {
            this.add.circle(i, height - 85 + Phaser.Math.Between(-10, 15), 5, 0xffffff);
            this.add.circle(i, height - 85 + Phaser.Math.Between(-10, 15), 2.5, 0xffd125);
        }

        // Perrito
        this.puppy = new PuppyContainer(this, 120, height - 90);
        this.puppy.on('pointerdown', () => this.puppy.pet());

        // Pelota de tenis con Arcade Physics
        this.ball = this.physics.add.image(width - 90, height - 85, 'ball');
        this.ball.setDisplaySize(38, 38);
        this.ball.setCollideWorldBounds(true);
        this.ball.setBounce(0.7);
        this.ball.setDragX(120);

        // Piso invisible de colisión para la física
        this.ground = this.add.rectangle(width / 2, height - 60, width, 10);
        this.physics.add.existing(this.ground, true);
        this.physics.add.collider(this.ball, this.ground);

        // Arrastrar pelota manualmente
        this.ball.setInteractive({ draggable: true, useHandCursor: true });
        this.input.setDraggable(this.ball);

        let dragStartX = 0, dragStartY = 0;
        this.ball.on('dragstart', (pointer) => {
            if (this.isFetching) return;
            this.ball.body.setAllowGravity(false);
            this.ball.body.setVelocity(0, 0);
            dragStartX = pointer.x;
            dragStartY = pointer.y;
        });

        this.ball.on('drag', (pointer, dragX, dragY) => {
            if (this.isFetching) return;
            this.ball.x = dragX;
            this.ball.y = dragY;
        });

        this.ball.on('dragend', (pointer) => {
            if (this.isFetching) return;
            this.ball.body.setAllowGravity(true);
            const vx = (pointer.x - dragStartX) * 8;
            const vy = (pointer.y - dragStartY) * 8;
            this.launchBall(vx, vy);
        });

        // Controles de teclado para mover al perrito y seguimiento de cámara (Paso 4 y 5)
        if (this.input.keyboard) {
            this.cursors = this.input.keyboard.createCursorKeys();
        }
        this.cameras.main.startFollow(this.puppy, true, 0.05, 0.05);

        window.activePhaserScene = this;
    }

    update() {
        // Movimiento lento continuo de nubes
        if (this.clouds) {
            this.clouds.forEach(c => {
                c.x += 0.25;
                if (c.x > this.scale.width + 80) c.x = -80;
            });
        }

        // Control de movimiento del perrito con flechas del teclado (Paso 4 y 5)
        if (this.cursors && !this.isFetching && this.puppy && !this.puppy.isBusy) {
            if (this.cursors.left.isDown) {
                this.puppy.x = Phaser.Math.Clamp(this.puppy.x - 4, 75, this.scale.width - 75);
                this.puppy.scaleX = -1;
            } else if (this.cursors.right.isDown) {
                this.puppy.x = Phaser.Math.Clamp(this.puppy.x + 4, 75, this.scale.width - 75);
                this.puppy.scaleX = 1;
            }
            if (Phaser.Input.Keyboard.JustDown(this.cursors.up) || Phaser.Input.Keyboard.JustDown(this.cursors.space)) {
                this.puppy.pet();
            }
        }
    }

    launchBallFromButton() {
        if (this.isFetching) return;
        this.ball.setPosition(130, this.scale.height - 100);
        this.launchBall(Phaser.Math.Between(260, 360), Phaser.Math.Between(-350, -480));
    }

    launchBall(vx, vy) {
        if (this.isFetching) return;
        this.isFetching = true;

        this.ball.body.setAllowGravity(true);
        this.ball.body.setGravityY(800);
        this.ball.body.setVelocity(vx || 280, vy || -380);

        // El perrito espera un instante y corre a buscar la pelota
        this.time.delayedCall(450, () => {
            this.puppyChaseBall();
        });
    }

    puppyChaseBall() {
        const targetX = Phaser.Math.Clamp(this.ball.x, 70, this.scale.width - 70);

        // Giro del perrito según dirección
        this.puppy.scaleX = targetX > this.puppy.x ? 1 : -1;

        // Carrera del perrito
        this.tweens.add({
            targets: this.puppy,
            x: targetX,
            duration: 850,
            ease: 'Quad.easeInOut',
            onComplete: () => {
                // Perrito atrapa la pelota
                this.ball.body.setVelocity(0, 0);
                this.ball.body.setAllowGravity(false);
                this.ball.setPosition(this.puppy.x + (this.puppy.scaleX * 18), this.puppy.y - 10);

                // Celebración con salto
                this.puppy.pet();

                // Regreso del perrito con la pelota
                this.time.delayedCall(600, () => {
                    this.puppyReturnBall();
                });
            }
        });
    }

    puppyReturnBall() {
        const homeX = 120;
        this.puppy.scaleX = -1; // mirando hacia casa

        // Pelota se mueve junto al perrito
        const moveTween = this.tweens.add({
            targets: this.puppy,
            x: homeX,
            duration: 900,
            ease: 'Quad.easeInOut',
            onUpdate: () => {
                this.ball.x = this.puppy.x - 18;
                this.ball.y = this.puppy.y - 10;
            },
            onComplete: () => {
                this.puppy.scaleX = 1;
                // Dejar la pelota en el suelo
                this.ball.body.setAllowGravity(true);
                this.ball.y = this.scale.height - 85;
                this.ball.body.setVelocity(0, 0);

                this.isFetching = false;
                this.puppy.playSparkles();

                // Actualizar estadísticas del juego
                if (typeof window.updateStat === 'function') {
                    window.updateStat('happiness', 15);
                    window.updateStat('energy', -10);
                    window.updateStat('cleanliness', -5);
                }
                if (typeof window.showPuppyMessage === 'function') {
                    window.showPuppyMessage('¡Qué divertido jugar!');
                }

                const btnThrow = document.getElementById('btn-throw-ball');
                if (btnThrow) btnThrow.disabled = false;
            }
        });
    }

    updateAccessories() {
        if (this.puppy) this.puppy.updateAccessories();
    }
}

// =============================================================================
// 6. SLEEP SCENE: Habitación de noche, luna, estrellas y sueño regenerador
// =============================================================================
class SleepScene extends Phaser.Scene {
    constructor() {
        super({ key: 'SleepScene' });
        this.isNight = false;
    }

    create() {
        const { width, height } = this.scale;
        this.isNight = false;

        // Fondo habitación nocturna
        const bg = this.add.graphics();
        bg.fillGradientStyle(0x1e272e, 0x1e272e, 0x2d3436, 0x2d3436, 1);
        bg.fillRect(0, 0, width, height);

        // Ventana redonda grande con cielo estrellado
        const winX = width / 2;
        const winY = 120;
        const winRadius = 75;

        const winBg = this.add.graphics();
        winBg.fillStyle(0x0a1128, 1);
        winBg.fillCircle(winX, winY, winRadius);

        // Luna creciente brillante
        const moon = this.add.graphics();
        moon.fillStyle(0xf5cd79, 1);
        moon.fillCircle(winX + 25, winY - 20, 24);
        moon.fillStyle(0x0a1128, 1);
        moon.fillCircle(winX + 16, winY - 24, 22);

        // Marco de la ventana
        winBg.lineStyle(4, 0xced6e0, 0.85);
        winBg.strokeCircle(winX, winY, winRadius);

        // Estrellas parpadeantes dentro de la ventana
        for (let i = 0; i < 12; i++) {
            const angle = Phaser.Math.FloatBetween(0, Math.PI * 2);
            const dist = Phaser.Math.Between(10, winRadius - 15);
            const sx = winX + Math.cos(angle) * dist;
            const sy = winY + Math.sin(angle) * dist;
            const star = this.add.circle(sx, sy, Phaser.Math.FloatBetween(1, 2.5), 0xffffff, 0.9);

            this.tweens.add({
                targets: star,
                alpha: 0.2,
                duration: Phaser.Math.Between(800, 1600),
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut'
            });
        }

        // Cama / Cojín suave para dormir
        const bed = this.add.graphics();
        bed.fillStyle(0x57606f, 1);
        bed.fillRoundedRect(winX - 110, height - 115, 220, 55, 25);
        bed.fillStyle(0xffa801, 0.85);
        bed.fillRoundedRect(winX - 95, height - 105, 190, 35, 16);

        // Perrito durmiendo
        this.puppy = new PuppyContainer(this, winX, height - 95, true);

        // Overlay de penumbra nocturna
        this.nightOverlay = this.add.graphics();
        this.nightOverlay.fillStyle(0x000000, 0.45);
        this.nightOverlay.fillRect(0, 0, width, height);
        this.nightOverlay.setAlpha(0);

        window.activePhaserScene = this;
    }

    startSleep() {
        this.isNight = true;
        this.tweens.add({
            targets: this.nightOverlay,
            alpha: 0.55,
            duration: 800
        });

        this.puppy.setPoseSleeping(true);

        // Emisor de partículas Zzz
        this.zzzTimer = this.time.addEvent({
            delay: 1100,
            callback: () => this.spawnZzz(),
            loop: true
        });
    }

    wakeUp() {
        this.isNight = false;
        if (this.zzzTimer) {
            this.zzzTimer.remove();
            this.zzzTimer = null;
        }

        this.tweens.add({
            targets: this.nightOverlay,
            alpha: 0,
            duration: 600
        });

        this.puppy.setPoseSleeping(false);
        this.puppy.pet();
    }

    spawnZzz() {
        if (!this.isNight) return;
        const z = this.add.image(this.puppy.x + 25, this.puppy.y - 25, 'zzz');
        z.setScale(0.5);
        z.setAlpha(0.85);

        this.tweens.add({
            targets: z,
            y: z.y - Phaser.Math.Between(60, 110),
            x: z.x + Phaser.Math.Between(20, 50),
            scale: 1,
            alpha: 0,
            duration: 2200,
            ease: 'Sine.easeOut',
            onComplete: () => z.destroy()
        });
    }

    updateAccessories() {
        if (this.puppy) this.puppy.updateAccessories();
    }
}

// =============================================================================
// INICIALIZACIÓN DEL JUEGO PHASER
// =============================================================================
function initPhaserGame() {
    const parentContainer = document.getElementById('phaser-game-stage');
    if (!parentContainer) {
        console.warn("Contenedor #phaser-game-stage no encontrado");
        return null;
    }

    const config = {
        type: Phaser.AUTO,
        parent: 'phaser-game-stage',
        width: 480,
        height: 520,
        scale: {
            mode: Phaser.Scale.FIT,
            autoCenter: Phaser.Scale.CENTER_BOTH
        },
        physics: {
            default: 'arcade',
            arcade: {
                gravity: { y: 0 },
                debug: false
            }
        },
        scene: [BootScene, RoomScene, BathScene, WardrobeScene, PlayScene, SleepScene],
        backgroundColor: '#fdf6f0'
    };

    window.phaserGame = new Phaser.Game(config);
    return window.phaserGame;
}

// Helper global para cambiar de escena desde la navegación UI
function switchPhaserScene(sceneName) {
    if (!window.phaserGame) return;
    const sceneManager = window.phaserGame.scene;
    
    // Lista de escenas
    const scenes = ['RoomScene', 'BathScene', 'WardrobeScene', 'PlayScene', 'SleepScene'];
    scenes.forEach(s => {
        if (s !== sceneName && sceneManager.isActive(s)) {
            sceneManager.stop(s);
        }
    });

    sceneManager.start(sceneName);
}

window.initPhaserGame = initPhaserGame;
window.switchPhaserScene = switchPhaserScene;

