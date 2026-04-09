import GameState from '../utils/GameState.js';

export default class TelaGameOver extends Phaser.Scene {
    constructor() {
        super({ key: 'TelaGameOver' });
    }

    preload() {
        if (!this.textures.exists('telaGameOverFundo')) {
            this.load.image('telaGameOverFundo', 'assets/images/telaGameover/fundo_liso.png');
        }

        if (!this.textures.exists('telaGameOverTitulo')) {
            this.load.image('telaGameOverTitulo', 'assets/images/telaGameover/gameover.png');
        }

        if (!this.textures.exists('telaGameOverSubtitulo')) {
            this.load.image('telaGameOverSubtitulo', 'assets/images/telaGameover/tenteNovamente.png');
        }

        if (!this.textures.exists('buttonBack')) {
            this.load.image('buttonBack', 'assets/images/botoesM1/botaoVoltar.png');
        }
    }

    create() {
        this.criarFundo();
        this.criarConteudo();
        this.criarBotaoVoltar();
    }

    criarFundo() {
        const { width, height } = this.scale;

        this.add.image(width / 2, height / 2, 'telaGameOverFundo')
            .setDisplaySize(width, height);
    }

    criarConteudo() {
        const { width, height } = this.scale;

        const titulo = this.add.image(width / 2, height * 0.30, 'telaGameOverTitulo')
            .setScale(1.5);

        const subtitulo = this.add.image(width / 2, height * 0.50, 'telaGameOverSubtitulo')
            .setScale(1.0);

        this.tweens.add({
            targets: titulo,
            y: titulo.y - 16,
            duration: 1400,
            ease: 'Sine.easeInOut',
            yoyo: true,
            repeat: -1
        });

        this.tweens.add({
            targets: subtitulo,
            y: subtitulo.y - 12,
            duration: 1600,
            ease: 'Sine.easeInOut',
            yoyo: true,
            repeat: -1
        });
    }

    criarBotaoVoltar() {
        const { width, height } = this.scale;
        const escalaBase = 0.30;

        const botao = this.add.image(width / 2, height * 0.70, 'buttonBack')
            .setScale(escalaBase)
            .setInteractive({ cursor: 'pointer' });

        botao.on('pointerover', () => {
            this.tweens.add({
                targets: botao,
                scaleX: escalaBase * 1.08,
                scaleY: escalaBase * 1.08,
                duration: 150
            });
        });

        botao.on('pointerout', () => {
            this.tweens.add({
                targets: botao,
                scaleX: escalaBase,
                scaleY: escalaBase,
                duration: 150
            });
        });

        botao.on('pointerdown', () => {
            this.cameras.main.fadeOut(350, 0, 0, 0);
            this.cameras.main.once('camerafadeoutcomplete', () => {
                GameState.resetar();
                this.scene.start('MenuInicial');
            });
        });
    }
}
