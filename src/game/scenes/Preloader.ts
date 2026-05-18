import { Scene } from 'phaser';

export class Preloader extends Scene
{
    private bar: Phaser.GameObjects.Graphics;
    private progress: number = 0;
    private barWidth: number = 464;
    private barHeight: number = 20;
    private barX: number = 1280 / 2;
    private barY: number = 720 - 80;

    constructor ()
    {
        super('Preloader');
    }

    preload ()
    {
        this.load.setPath('assets');
        this.load.image('btn_close', 'btn_close.png');
        this.load.image('title_pp', 'title_pp.png');
        this.load.image('title_tc', 'title_tc.png');
        this.load.image('title_Rule', 'title_Rule.png');
        this.load.image('popup_bg', 'popup_bg.png');
        this.load.image('popup_content', 'popup_content.png');

        this.load.image('image_navbar', 'image_navbar.png');
        this.load.image('image_slot_dk', 'image_slot_dk.png');
        this.load.image('image_superwin', 'image_superwin.png');
        this.load.image('image_txdk', 'image_txdk.png');
        this.load.image('image_tx', 'image_tx.png');
        this.load.image('image_rule_nr', 'image_rule_nr.png');
        this.load.image('image_jian', 'image_jian.png');
        this.load.image('image_jia', 'image_jia.png');
        this.load.image('btn_mask', 'btn_mask.png');
        this.load.image('image_jbdk', 'image_jbdk.png');
        this.load.image('icon_rule', 'icon_rule.png');
        this.load.image('btn_spin', 'btn_spin.png');
        this.load.image('btn_stop', 'btn_stop.png');
        this.load.image('image_777', 'image_777.png');
        this.load.spritesheet('icon', 'icon.png', { frameWidth: 170, frameHeight: 150 });

    
        // this.add.image(x, y, 'icon', 0);  // 第1帧
    }

    init ()
    {
        this.add.image(1280/2, 720/2, 'bg');
        this.add.image(1280/2, 720/2 - 100, 'logo');

        // 进度条外框（圆角）
        const outline = this.add.graphics();
        outline.lineStyle(2, 0xcc4444);
        outline.strokeRoundedRect(
            this.barX - this.barWidth / 2 - 4,
            this.barY - this.barHeight / 2 - 4,
            this.barWidth + 8,
            this.barHeight + 8,
            (this.barHeight + 8) / 2
        );

        // 进度条填充
        this.bar = this.add.graphics();
    }

    

    create ()
    {
        // 启动假进度条，2秒走完
        this.fakeProgress(500, () => {
            this.scene.start('Login');
        });
    }

    /**
     * 假进度条动画
     * @param duration 总时长（毫秒）
     * @param onComplete 进度走完后的回调
     */
    fakeProgress(duration: number, onComplete: () => void)
    {
        this.progress = 0;

        this.tweens.addCounter({
            from: 0,
            to: 1,
            duration: duration,
            ease: 'Linear',
            onUpdate: (tween) => {
                this.progress = tween.getValue() ?? 0;
                this.drawBar();
            },
            onComplete: () => {
                onComplete();
            },
        });
    }

    private drawBar()
    {
        this.bar.clear();
        this.bar.fillStyle(0xe84040, 1);
        const w = this.barWidth * this.progress;
        if (w > 0) {
            this.bar.fillRoundedRect(
                this.barX - this.barWidth / 2,
                this.barY - this.barHeight / 2,
                w,
                this.barHeight,
                this.barHeight / 2
            );
        }
    }
}
