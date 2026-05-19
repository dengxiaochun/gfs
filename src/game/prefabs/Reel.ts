import * as Phaser from 'phaser';

const ICON_WIDTH = 170;
const ICON_HEIGHT = 160;
const ICON_COUNT = 5;
const VISIBLE_COUNT = 3;
const VISIBLE_HEIGHT = ICON_HEIGHT * VISIBLE_COUNT;

export class Reel extends Phaser.GameObjects.Container {
    private frames: number[] = [];
    private icons: Phaser.GameObjects.Image[] = [];
    private offsetY: number = 0;
    private speed: number = 0;

    constructor(scene: Phaser.Scene, x: number, y: number) {
        super(scene, x, y);

        for (let i = 0; i < ICON_COUNT; i++) {
            this.frames.push(i);
        }

        for (let i = 0; i < ICON_COUNT; i++) {
            const icon = scene.add.image(0, i * ICON_HEIGHT, 'icon', this.frames[i]);
            icon.setOrigin(0.5, 0);
            this.icons.push(icon);
            this.add(icon);
        }

        // this.setSize(ICON_WIDTH, VISIBLE_HEIGHT);

        // this.enableFilters()!.filters!.external.addMask('__WHITE');
    }

    setFrames(frames: number[]): this {
        for (let i = 0; i < ICON_COUNT; i++) {
            if (frames[i] !== undefined) {
                this.frames[i] = frames[i];
                this.icons[i].setFrame(frames[i]);
            }
        }
        return this;
    }

    setOffsetY(offset: number): this {
        this.offsetY = offset;
        for (let i = 0; i < ICON_COUNT; i++) {
            this.icons[i].setY(i * ICON_HEIGHT + offset);
        }
        return this;
    }

    getOffsetY(): number {
        return this.offsetY;
    }

    startSpin(speed: number = 10)
    {
        this.speed = speed;
    }

    stopSpin()
    {
        this.speed = 0;
        this.offsetY = 0;
        for (let i = 0; i < ICON_COUNT; i++)
        {
            this.icons[i].setY(i * ICON_HEIGHT);
        }
    }

    update()
    {
        console.log("update")
        if (this.speed === 0) return;

        this.offsetY += this.speed;
        if (this.offsetY >= ICON_HEIGHT)
        {
            this.offsetY -= ICON_HEIGHT;
            // 循环图标帧：最后一个移到最前面
            const lastFrame = this.frames.pop()!;
            this.frames.unshift(lastFrame);
            for (let i = 0; i < ICON_COUNT; i++)
            {
                this.icons[i].setFrame(this.frames[i]);
            }
        }

        for (let i = 0; i < ICON_COUNT; i++)
        {
            this.icons[i].setY(i * ICON_HEIGHT + this.offsetY);
            console.log("icons",i,i * ICON_HEIGHT + this.offsetY)
        }
    }
}
