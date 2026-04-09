// Cena placeholder para conteúdo ainda em desenvolvimento.
// Mostra uma imagem "EmDesenvolvimento" e um botão para voltar ao menu inicial.
export default class EmDesenvolvimento extends Phaser.Scene {
    constructor() {
        super({ key: 'EmDesenvolvimento' });
    }

    preload() {
        // Único asset usado nesta cena (imagem de "em desenvolvimento").
        this.load.image('EmDesenvolvimento', 'assets/images/ui/EmDesenvolvimento.jpeg');
    }

    create() {
        const { width } = this.scale;

        // Exibe a imagem de placeholder no centro da tela.
        this.add.image(640, 426, 'EmDesenvolvimento').setScale(1);

        // Botão de voltar (canto superior direito) para retornar ao menu inicial.
        this.buttonBack = this.add.image(width - 4, 4, 'buttonBack')
            .setOrigin(1, 0)
            .setScale(0.13)
            .setDepth(10)
            .setInteractive({ cursor: 'pointer' })
            .on('pointerdown', () => {
                if (this.cache.audio.exists('somBotoes')) {
                    this.sound.play('somBotoes');
                }
                this.scene.start('MenuInicial');
            });

        // Ao passar o mouse, cria um tween em loop para dar feedback visual.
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

        // Ao tirar o mouse, para o tween e restaura a escala original.
        this.buttonBack.on('pointerout', () => {
            if (this.tweenHover) {
                this.tweenHover.stop();
                this.tweenHover = null;
            }

            this.buttonBack.setScale(0.13);
        });
    }

    update() { }
}
