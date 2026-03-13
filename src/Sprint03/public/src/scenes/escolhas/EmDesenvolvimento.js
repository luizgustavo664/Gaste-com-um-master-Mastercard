// Cena de espaço reservado para conteúdo ainda em desenvolvimento
export default class EmDesenvolvimento extends Phaser.Scene {

    constructor() {
        super({ key: 'EmDesenvolvimento' });
    }

    preload() {
        // único asset usado nesta cena de espaço reservado
        this.load.image('EmDesenvolvimento', 'assets/images/ui/EmDesenvolvimento.jpeg');
    }

    create() {
        const { width } = this.scale;

        // simply show the "under development" image
        this.add.image(640, 426, 'EmDesenvolvimento').setScale(1);

        this.buttonBack = this.add.image(width - 4, 4, 'buttonBack')
            .setOrigin(1, 0)
            .setScale(0.13)
            .setDepth(10)
            .setInteractive({ cursor: 'pointer' })
            .on('pointerdown', () => this.scene.start('MenuInicial'));

        this.buttonBack.on('pointerover', () => {
            if (this.tweenHover) {
                this.tweenHover.stop();
            }

            this.tweenHover = this.tweens.add({
                targets: this.buttonBack,
                scaleX: 0.15,
                scaleY: 0.15,
                duration: 400,
                yoyo: true,
                repeat: -1
            });
        });

        this.buttonBack.on('pointerout', () => {
            if (this.tweenHover) {
                this.tweenHover.stop();
                this.tweenHover = null;
            }

            this.buttonBack.setScale(0.13);
        });
    }

    update() {

    }
}
