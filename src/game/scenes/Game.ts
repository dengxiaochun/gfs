import { Scene,GameObjects,Actions,Geom } from 'phaser';
import { Reel } from '../prefabs/Reel';
// import { Reel } from '../prefabs/Reel';

export class Game extends Scene
{
    btn_spin: GameObjects.Image;
    btn_stop: GameObjects.Image;
    betScore: GameObjects.Text;
    scoreText: GameObjects.Text;
    private holdTimer: Phaser.Time.TimerEvent | null = null;
    private isHolding: boolean = false;
    reels: Reel[] = [];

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
        this.reels[0] = new Reel(this, -322, -300 - 70);
        machine.add(this.reels[0]);

        this.reels[1] = new Reel(this, 322, -300 - 70);
        machine.add(this.reels[1]);

        Actions.AddMaskShape(this.reels[0], {
            shape: 'rectangle',
            useInternal: true,
            region: new Geom.Rectangle(877 - 644, 108, 170, 488)
        })

        Actions.AddMaskShape(this.reels[1], {
            shape: 'rectangle',
            useInternal: true,
            region: new Geom.Rectangle(877, 108, 170, 488)
        })

        // this.reel.startSpin()
        // return;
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
            this.betTier ++;
            updateBetBtn()
         });
         let btnSub = this.add.image(-100,0,"image_jian");
         btnSub.setInteractive({ useHandCursor: true });
         btnSub.on('pointerup', () => {
            console.log('sub');
            this.betTier --;
            updateBetBtn()
         });
         bottom.add(btnAdd);
         bottom.add(btnSub);

         let updateBetBtn = ()=> {
            if (this.betTier == 0) {
                btnSub.disableInteractive()
                btnSub.alpha = 0.7
            } else if (this.betTier == this.betList.length - 1) {
                btnAdd.alpha = 0.7
                btnAdd.disableInteractive()
            } else {
                btnSub.setInteractive({ useHandCursor: true });
                btnAdd.setInteractive({ useHandCursor: true });
                btnAdd.alpha = 1
                btnSub.alpha = 1
            }
            this.betScore.text = this.betList[this.betTier].toString();
        }

        

        this.betScore = this.add.text(0,0, this.betList[this.betTier].toString(),{
            color: "#ffd409",
            fontSize: 36,
            fontStyle: "bold",
         }).setOrigin(0.5)
         bottom.add(this.betScore)

         bottom.add(this.add.image(-1280 / 2 + 100,0,"image_txdk"))
         bottom.add(this.add.image(-1280 / 2 + 100,0,"image_tx"))
         bottom.add(this.add.image(-1280 / 2 + 230,0,"image_jbdk"))

         this.scoreText = this.add.text(-1280 / 2 + 250,0, this.score.toString(),{
            color: "#ffffff",
            fontSize: 30,
            fontStyle: "bold",
         }).setOrigin(0.5)
         bottom.add(this.scoreText)

         updateBetBtn()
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

    score = 5000;
    betList = [10,20,50,100,200,500];
    betTier = 0;

    isAuto = false;
    onLongPressSpin() {
        console.log('long press spin');
    }

    update()
    {
        // this.reel.update();
    }

}
