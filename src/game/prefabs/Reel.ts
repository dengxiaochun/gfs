import * as Phaser from 'phaser';

const ICON_WIDTH = 170;
const ICON_HEIGHT = 150;
const ICON_COUNT = 5;
const VISIBLE_COUNT = 3;
const VISIBLE_HEIGHT = ICON_HEIGHT * VISIBLE_COUNT;

export class Reel extends Phaser.GameObjects.Container {
    private frames: number[] = [];
    private offsetY: number = 0;
    private renderTexture: Phaser.GameObjects.RenderTexture;
    private stamp: Phaser.GameObjects.Image;

    constructor(scene: Phaser.Scene, x: number, y: number) {
        super(scene, x, y);

        for (let i = 0; i < ICON_COUNT; i++) {
            this.frames.push(i);
        }

        this.stamp = scene.add.image(-9999, -9999, 'icon', 0);
        this.stamp.setOrigin(0, 0);

        this.renderTexture = scene.add.renderTexture(0, 0, ICON_WIDTH, VISIBLE_HEIGHT);
        this.renderTexture.setOrigin(0.5, 0);

        this.draw();

        this.add(this.renderTexture);
        scene.add.existing(this);
    }

    private draw()
    {
        this.renderTexture.clear();

        for (let i = 0; i < ICON_COUNT; i++) {
            this.stamp.setFrame(this.frames[i]);
            this.renderTexture.draw(this.stamp, 0, i * ICON_HEIGHT + this.offsetY);
        }
    }

    setFrames(frames: number[]): this {
        for (let i = 0; i < ICON_COUNT; i++) {
            if (frames[i] !== undefined) {
                this.frames[i] = frames[i];
            }
        }
        this.draw();
        return this;
    }

    setOffsetY(offset: number): this {
        this.offsetY = offset;
        this.draw();
        return this;
    }

    getOffsetY(): number {
        return this.offsetY;
    }
}
