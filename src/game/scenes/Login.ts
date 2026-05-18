import { Scene } from 'phaser';
import { TermsConditions } from '../prefabs/TermsConditions';

export class Login extends Scene
{
    constructor ()
    {
        super('Login');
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
    }

    create ()
    {
        this.add.image(1280/2, 720/2, 'bg');
        this.add.image(1280/2, 720/2 - 100, 'logo');
        const btnStart = this.add.image(1280/2, 720/2 + 100, 'btn_start');
        btnStart.setInteractive({ useHandCursor: true });
        btnStart.on('pointerdown', () => {
            this.tweens.add({
                targets: btnStart,
                scaleX: 0.9,
                scaleY: 0.9,
                duration: 100,
                ease: 'Quad.easeOut',
                onComplete: () => {
                    console.log('btn_start clicked');

                    this.scene.start('Game');
                },
            });
        });

        const el = document.createElement('div');
        el.innerHTML = `By logging in, you confirm that you are 18+ and agree to our
            <a href="#" data-terms style="color:#f8ff60;text-decoration:underline">Terms &amp; Conditions</a> and
            <a href="#" data-privacy style="color:#f8ff60;text-decoration:underline">Privacy Policy</a>`;
        el.style.cssText = 'font-family:Arial;font-size:20px;color:#fff;text-align:center;pointer-events:auto;';
        this.add.dom(1280/2, 720 - 40, el).setOrigin(0.5);

        el.querySelector('[data-terms]')!.addEventListener('click', (e) => {
            e.preventDefault();
            new TermsConditions(this).open();
        });

        el.querySelector('[data-privacy]')!.addEventListener('click', (e) => {
            e.preventDefault();
            new TermsConditions(this).open();
        });
    }
}
