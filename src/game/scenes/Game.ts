import { Scene,GameObjects } from 'phaser';
import { Reel } from '../prefabs/Reel';

export class Game extends Scene
{
    btn_spin: GameObjects.Image;
    btn_stop: GameObjects.Image;
    betScore: GameObjects.Text;
    score: GameObjects.Text;
    private holdTimer: Phaser.Time.TimerEvent | null = null;
    private isHolding: boolean = false;

    constructor ()
    {
        super('Game');
    }

    create ()
    {
        this.add.image(1280/2, 720/2, 'bg');
        let btn_ruel = this.add.image(1280 - 50, 50, 'icon_rule');
        btn_ruel.setInteractive({ useHandCursor: true });
        btn_ruel.on('pointerup', () => {
            console.log("btn_ruel")
        });
        const machine = this.add.container(1280/2, 720/2 - 44);
        machine.add(this.add.image(0,0,"image_slot_dk"));
        machine.add(this.add.image(0,34,"image_777"));
        const reel = new Reel(this, 200, -300);
        machine.add(reel);

        return;
        const bottom = this.add.container(1280/2, 720 - 102 / 2)

        bottom.add(this.add.image(0,0,"image_navbar"));
        this.btn_spin = this.add.image(1280 / 2 - 140,0,"btn_spin")
        this.btn_spin.setInteractive({ useHandCursor: true });
        this.btn_spin.on('pointerdown', () => {
            this.isHolding = false;
            this.holdTimer = this.time.delayedCall(500, () => {
                this.isHolding = true;
                this.onLongPressSpin();
            });
        });
        this.btn_spin.on('pointerup', () => {
            if (this.holdTimer) this.holdTimer.remove();
            if (!this.isHolding) this.onClickSpin();
            this.isHolding = false;
        });
        this.btn_spin.on('pointerout', () => {
            if (this.holdTimer) this.holdTimer.remove();
            this.isHolding = false;
        });
        bottom.add(this.btn_spin)

        this.btn_stop = this.add.image(1280 / 2 - 140,0,"btn_stop")
        this.btn_stop.setInteractive({ useHandCursor: true });
        this.btn_stop.on('pointerup', () => this.onClickStop());
        bottom.add(this.btn_stop)
        this.btn_stop.visible = false;

         const btnMask = this.add.nineslice(0, 0, 'btn_mask', undefined, 200, 60, 20, 20, 20, 20);
         bottom.add(btnMask);
         let btnAdd = this.add.image(100,0,"image_jia");
         btnAdd.setInteractive({ useHandCursor: true });
         btnAdd.on('pointerup', () => {
            console.log('add');
         });
         let btnSub = this.add.image(-100,0,"image_jian");
         btnSub.setInteractive({ useHandCursor: true });
         btnSub.on('pointerup', () => {
            console.log('sub');
         });
         bottom.add(btnAdd);
         bottom.add(btnSub);

        this.betScore = this.add.text(0,0,"600",{
            color: "#ffd409",
            fontSize: 36,
            fontStyle: "bold",
         }).setOrigin(0.5)
         bottom.add(this.betScore)

         bottom.add(this.add.image(-1280 / 2 + 100,0,"image_txdk"))
         bottom.add(this.add.image(-1280 / 2 + 100,0,"image_tx"))
         bottom.add(this.add.image(-1280 / 2 + 230,0,"image_jbdk"))

         this.score = this.add.text(-1280 / 2 + 250,0,"200",{
            color: "#ffffff",
            fontSize: 30,
            fontStyle: "bold",
         }).setOrigin(0.5)
         bottom.add(this.score)
        // this.add.image(1280/2, 720/2 - 40, 'image_777');


        // this.add.image(1280/2, 720/2 - 40, 'image_slot_dk');
    }

    onClickSpin() {
        this.btn_spin.visible = false;
        this.btn_stop.visible = true;
    }

    onClickStop() {
        this.btn_spin.visible = true;
        this.btn_stop.visible = false;
    }

    onClickAdd() {
        
    }

    onClickSub() {
        console.log('sub');
    }

    onLongPressSpin() {
        console.log('long press spin');
    }

}
