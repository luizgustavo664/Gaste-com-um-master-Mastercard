export default class WelcomeScene extends Phaser.Scene {
    constructor() {
        super({ key: 'WelcomeScene' });
    }

    preload() {
        // TODO: load assets for welcome screen
    }

    create() {
        this.add.text(this.scale.width / 2, this.scale.height / 2 - 20, 'Tutorial', {
            fontSize: '32px',
            fill: '#fff'
        }).setOrigin(0.5);

        this.add.text(this.scale.width / 2, this.scale.height / 2 + 30,
            'Pressione ESPAÇO para avançar as falas durante o jogo',
            {
                fontSize: '18px',
                fill: '#ccc'
            }
        ).setOrigin(0.5);

        this.time.delayedCall(4000, () => {

            this.cameras.main.fadeOut(500, 0, 0, 0);

            this.cameras.main.once("camerafadeoutcomplete", () => {

                this.scene.start("MecPrinc");

            });

        });
    }
}