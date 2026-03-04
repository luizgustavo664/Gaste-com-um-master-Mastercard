export default class WelcomeScene extends Phaser.Scene {
    constructor() {
        super({ key: 'WelcomeScene' });
    }

    preload() {
        // TODO: load assets for welcome screen
    }

    create() {
        this.add.text(this.scale.width / 2, this.scale.height / 2, 'Tutorial', { fontSize: '32px', fill: '#fff' }).setOrigin(0.5);
        this.time.delayedCall(2000, () => {

            this.cameras.main.fadeOut(500, 0, 0, 0);

            this.cameras.main.once("camerafadeoutcomplete", () => {

                this.scene.start("MecPrinc");

            });

        });
    }
}