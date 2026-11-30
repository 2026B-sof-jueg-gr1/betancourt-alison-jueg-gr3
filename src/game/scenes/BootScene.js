import * as Phaser from 'phaser';
import { SVG_ASSETS, svgToDataUri, generateProceduralTextures } from '../AssetDefinitions.js';

export class BootScene extends Phaser.Scene {
    constructor() {
        super({ key: 'BootScene' });
    }

    preload() {
        // Cargar texturas vectoriales desde Data URIs limpios (funciona en local, GitHub Pages e itch.io)
        for (const [key, svg] of Object.entries(SVG_ASSETS)) {
            this.load.image(key, svgToDataUri(svg));
        }
    }

    create() {
        generateProceduralTextures(this);
        this.scene.start('RoomScene');
    }
}
