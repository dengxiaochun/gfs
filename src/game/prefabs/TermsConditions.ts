import * as Phaser from 'phaser';

export class TermsConditions extends Phaser.GameObjects.Container {

    constructor(scene: Phaser.Scene) {
        super(scene, scene.scale.width / 2, scene.scale.height / 2);

        // 半透明遮罩
        const overlay = scene.add.rectangle(0, 0, scene.scale.width, scene.scale.height, 0x000000, 0.5);
        overlay.setInteractive();
        this.add(overlay);

        // 弹窗背景
        const bg = scene.add.image(0, 0, 'popup_bg');
        this.add(bg);

        // 弹窗的实际显示尺寸（从 bg 图片取）
        const popupW = bg.width * bg.scaleX;
        const popupH = bg.height * bg.scaleY;
        const topArea = 80;

        // 标题图片
        const title = scene.add.image(0, -(popupH / 2) + topArea / 2, 'title_tc');
        this.add(title);

        

        // 内容区域背景图
        const contentBg = scene.add.image(0, 0, 'popup_content');

        // 内容区域尺寸
        const contentW = contentBg.width * contentBg.scaleX - 40;
        const contentH = contentBg.height * contentBg.scaleY - 10;
        const contentY = -(popupH / 2) + topArea + 30 + contentH / 2;

        contentBg.setPosition(0, contentY);
        this.add(contentBg);

        // 关闭按钮 (右上角)
        const closeBtn = scene.add.image(popupW / 2 - 60, -(popupH / 2) + 80, 'btn_close');
        closeBtn.setInteractive({ useHandCursor: true });
        closeBtn.on('pointerdown', () => this.close());
        this.add(closeBtn);

        const contentEl = document.createElement('div');
        contentEl.style.cssText = `
            width: ${contentW}px;
            height: ${contentH}px;
            overflow-y: auto;
            color: #fff;
            font-size: 14px;
            line-height: 1.8;
            padding: 0 10px;
            pointer-events: auto;
            scrollbar-width: none;
            -ms-overflow-style: none;
        `;
        const contentId = 'tc-content-' + Date.now();
        contentEl.id = contentId;
        contentEl.innerHTML = this.getContent();

        // 隐藏 webkit 滚动条
        const styleTag = document.createElement('style');
        styleTag.textContent = `#${contentId}::-webkit-scrollbar{display:none}`;
        contentEl.appendChild(styleTag);

        const domEl = scene.add.dom(0, contentY, contentEl);
        domEl.setOrigin(0.5, 0.5);
        this.add(domEl);

        // 初始缩放为 0（等 open 动画弹出）
        this.setScale(0);
        this.setDepth(100);

        scene.add.existing(this);
    }

    private getContent(): string {
        return `
            <p>Welcome to Royal Gems Spin. By downloading, installing, accessing, or using the game, you agree to comply with and be bound by the following Terms & Conditions. If you do not agree with these terms, please do not use the game.</p>

            <h3>1. Eligibility</h3>
            <p>Users must be at least 18 years old or meet the legal age requirement in their local jurisdiction.</p>
            <p>By using this game, you confirm that you are legally permitted to access and use online gaming services in your region.</p>
            <p>The game may not be available in certain countries or regions where such services are restricted by law.</p>

            <h3>2. Entertainment Purpose</h3>
            <p>Royal Gems Spin is intended for entertainment purposes only.</p>
            <p>Virtual items, coins, rewards, and in-game assets may have no real-world monetary value unless otherwise stated by applicable local regulations.</p>
            <p>The game does not guarantee winnings, profits, or financial returns.</p>

            <h3>3. User Account</h3>
            <p>Users are responsible for maintaining the confidentiality of their account information.</p>
            <p>You agree not to share, sell, transfer, or lend your account to others.</p>
            <p>We reserve the right to suspend or terminate accounts involved in fraud, abuse, cheating, exploitation, or suspicious activities.</p>

            <h3>4. Payments and Purchases</h3>
            <p>In-game purchases are optional.</p>
            <p>All purchases are processed through official platform providers such as Google Play.</p>
            <p>Except where required by law, completed purchases are non-refundable.</p>
            <p>Users are responsible for any taxes or transaction fees required in their region.</p>

            <h3>5. Fair Usage</h3>
            <p>Users agree not to:</p>
            <p>Use cheats, bots, scripts, or unauthorized third-party tools.</p>
            <p>Exploit bugs or vulnerabilities.</p>
            <p>Engage in fraudulent payment behavior.</p>
            <p>Harass, threaten, or abuse other users.</p>
            <p>Upload illegal, harmful, or offensive content.</p>
            <p>Violation of these rules may result in account suspension or permanent banning.</p>

            <h3>6. Intellectual Property</h3>
            <p>All game content, including but not limited to: Logos, Artwork, UI designs, Audio, Animations, Game systems, Text and graphics are owned by Royal Gems Spin or its licensors and are protected by applicable intellectual property laws.</p>

            <h3>7. Limitation of Liability</h3>
            <p>The game is provided on an "as is" and "as available" basis.</p>
            <p>We do not guarantee uninterrupted or error-free service.</p>
            <p>To the maximum extent permitted by law, we are not liable for indirect, incidental, or consequential damages arising from the use of the game.</p>

            <h3>8. Updates and Modifications</h3>
            <p>We reserve the right to: Modify game content, Adjust gameplay systems, Change reward structures, Update these Terms & Conditions, Suspend or discontinue services at any time.</p>
            <p>Continued use of the game after updates constitutes acceptance of the revised terms.</p>

            <h3>9. Account Suspension or Termination</h3>
            <p>We reserve the right to suspend or permanently terminate accounts that violate these Terms & Conditions without prior notice.</p>

            <h3>10. Contact Us</h3>
            <p>If you have any questions regarding these Terms & Conditions, please contact us through the in-game support system or official contact channels.</p>
        `;
    }

    open(): void {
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
