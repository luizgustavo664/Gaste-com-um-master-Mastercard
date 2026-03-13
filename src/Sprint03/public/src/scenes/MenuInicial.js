// Cena do menu principal: apresenta ao jogador as opções jogar/configuração
export default class MenuInicial extends Phaser.Scene {
    constructor() {
        // chave da cena usada em outros lugares ao trocar de cena
        super({ key: 'MenuInicial' });
    }

    // preload assets that only the menu needs
    preload() {
        //Elementos específicos desta cena
        this.load.image('fundo', 'assets/images/ui/telaInicialSemMenu.jpeg');
        this.load.image('botao', 'assets/images/ui/botaoJogar.png');
        this.load.image('config', 'assets/images/ui/botaoConfig.png');
    }

    create() {
        const { width, height } = this.scale;

        //musica
        this.menuMusic = this.sound.get('musicaFundo');
        if (!this.menuMusic) {
            this.menuMusic = this.sound.add('musicaFundo', { loop: true, volume: 0.5 });
        }
        if (!this.menuMusic.isPlaying) {
            this.menuMusic.play();
        }

        // Adiciona o fundo do menu inicial
        this.add.image(width / 2, height / 2, 'fundo').setScale(1);

        //clicar em jogar
        this.clicarMenu = this.add.image(width / 2, height / 1.5, 'botao').setScale(1);
        this.clicarMenu.setInteractive();
        this.clicarMenu.on('pointerover', () => {
            if (this.tweenHover) this.tweenHover.stop();
            this.tweenHover = this.tweens.add({
                targets: this.clicarMenu,
                scaleX: 1.2,
                scaleY: 1.2,
                duration: 400,
                yoyo: true,
                repeat: -1
            });
        });

        this.clicarMenu.on('pointerout', () => {
            if (this.tweenHover) {
                this.tweenHover.stop();
                this.tweenHover = null;
            }
            this.clicarMenu.setScale(1);
        });
        this.clicarMenu.on('pointerdown', () => {

            this.cameras.main.fadeOut(500, 0, 0, 0);

            this.cameras.main.once("camerafadeoutcomplete", () => {

                this.scene.start("CutsceneInicial");

            });

        });

        //clicar no config
        this.clicarConfig = this.add.image(width / 2, height / 1.25, 'config').setScale(1);
        this.clicarConfig.setInteractive();
        this.clicarConfig.on('pointerover', () => {
            if (this.tweenHover) this.tweenHover.stop();
            this.tweenHover = this.tweens.add({
                targets: this.clicarConfig,
                scaleX: 1.2,
                scaleY: 1.2,
                duration: 400,
                yoyo: true,
                repeat: -1
            });
        });

        this.clicarConfig.on('pointerout', () => {
            if (this.tweenHover) {
                this.tweenHover.stop();
                this.tweenHover = null;
            }
            this.clicarConfig.setScale(1);
        });
        this.clicarConfig.on('pointerdown', () => {
            this.scene.start('EmDesenvolvimento');
        });
    }
    update() { }

}

