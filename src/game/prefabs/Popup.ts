import * as Phaser from 'phaser';

export interface PopupConfig {
    topKey: string;
    midKey: string;
    bottomKey: string;
    closeBtnKey: string;
    width: number;
    contentHeight: number;
    closeBtnOffset?: { x: number; y: number };
}

export class Popup extends Phaser.GameObjects.Container {
    private config: PopupConfig;
    private topImg: Phaser.GameObjects.Image;
    private midImg: Phaser.GameObjects.Image;
    private bottomImg: Phaser.GameObjects.Image;
    private closeBtn: Phaser.GameObjects.Image;
    private contentEl: HTMLDivElement;
    private domElement: Phaser.GameObjects.DOMElement;
    private isOpen: boolean = false;

    constructor(scene: Phaser.Scene, config: PopupConfig) {
        const gameWidth = scene.scale.width;
        const gameHeight = scene.scale.height;
        super(scene, gameWidth / 2, gameHeight / 2);

        this.config = config;
        const { topKey, midKey, bottomKey, closeBtnKey, width, contentHeight, closeBtnOffset } = config;

        // Top image
        this.topImg = scene.add.image(0, 0, topKey);
        this.topImg.setDisplaySize(width, this.topImg.height).setOrigin(0.5, 1);

        // Mid image (stretched to content height)
        this.midImg = scene.add.image(0, 0, midKey);
        this.midImg.setDisplaySize(width, contentHeight).setOrigin(0.5, 0);

        // Bottom image
        this.bottomImg = scene.add.image(0, 0, bottomKey);
        this.bottomImg.setDisplaySize(width, this.bottomImg.height).setOrigin(0.5, 0);

        // Position vertically: stack top → mid → bottom
        this.midImg.setPosition(0, this.topImg.y + this.topImg.displayHeight / 2);
        this.bottomImg.setPosition(0, this.midImg.y + this.midImg.displayHeight);

        // Close button (top-right corner)
        const offsetX = closeBtnOffset?.x ?? 0;
        const offsetY = closeBtnOffset?.y ?? 0;
        this.closeBtn = scene.add.image(
            width / 2 - this.closeBtn.width / 2 + offsetX,
            -(this.topImg.displayHeight / 2) + offsetY,
            closeBtnKey
        );
        this.closeBtn.setInteractive({ useHandCursor: true });
        this.closeBtn.on('pointerdown', () => this.close());

        // Scrollable content (DOM)
        this.contentEl = document.createElement('div');
        this.contentEl.style.cssText = `
            width: ${width - 40}px;
            height: ${contentHeight - 20}px;
            overflow-y: auto;
            color: #333;
            font-size: 16px;
            line-height: 1.6;
            padding: 10px 20px;
            pointer-events: auto;
        `;

        this.domElement = scene.add.dom(0, this.midImg.y, this.contentEl);
        this.domElement.setOrigin(0.5, 0);

        // Add all children
        this.add([this.topImg, this.midImg, this.bottomImg, this.closeBtn, this.domElement]);

        // Start invisible (for open animation)
        this.setScale(0);
        this.setDepth(100);

        scene.add.existing(this);
    }

    setContent(html: string): this {
        this.contentEl.innerHTML = html;

        // Style all images inside content to be responsive
        this.contentEl.querySelectorAll('img').forEach(img => {
            img.style.maxWidth = '100%';
            img.style.height = 'auto';
        });

        return this;
    }

    open(): void {
        if (this.isOpen) return;
        this.isOpen = true;
        this.setScale(0);
        this.setVisible(true);

        this.scene.tweens.add({
            targets: this,
            scaleX: 1,
            scaleY: 1,
            duration: 300,
            ease: 'Back.easeOut',
        });
    }

    close(): void {
        if (!this.isOpen) return;
        this.isOpen = false;

        this.scene.tweens.add({
            targets: this,
            scaleX: 0,
            scaleY: 0,
            duration: 200,
            ease: 'Back.easeIn',
            onComplete: () => {
                this.destroy();
            },
        });
    }
}
