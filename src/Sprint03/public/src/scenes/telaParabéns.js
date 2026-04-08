import GameState from '../utils/GameState.js';

export default class TelaParabens extends Phaser.Scene {
    constructor() {
        super({ key: 'TelaParabens' });
    }

    preload() {
        this.load.image('telaParabensFundo', 'assets/images/telaParabens/fundoParabens.png');
        this.load.image('telaParabensTitulo', 'assets/images/telaParabens/parabens.png');
        this.load.image('telaParabensMensagem', 'assets/images/telaParabens/obrigado.png');
        this.load.image('telaParabensBotaoVoltar', 'assets/images/Botões m1/botão voltar 1.png');
    }

    create() {
        const { width, height } = this.scale;

        this.cameras.main.fadeIn(350, 0, 0, 0);

        this.add.image(width / 2, height / 2, 'telaParabensFundo')
            .setDisplaySize(width, height);

        this.add.image(width / 2, height * 0.24, 'telaParabensTitulo')
            .setScale(1.3)
            .setDepth(2);

        this.add.image(width / 2, height * 0.47, 'telaParabensMensagem')
            .setScale(0.98)
            .setDepth(2);

        this.criarAnimacoesDecorativas();

        this.criarBotaoReinicio();
    }

    criarAnimacoesDecorativas() {
        const { width, height } = this.scale;

        this.tweens.add({
            targets: this.children.list.filter((item) =>
                item.texture?.key === 'telaParabensTitulo' || item.texture?.key === 'telaParabensMensagem'
            ),
            y: '-=6',
            duration: 1800,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        for (let i = 0; i < 8; i++) {
            const brilho = this.add.star(
                Phaser.Math.Between(width * 0.12, width * 0.88),
                Phaser.Math.Between(height * 0.2, height * 0.78),
                4,
                6,
                14,
                0xfff3a1,
                0.9
            ).setDepth(1);

            this.tweens.add({
                targets: brilho,
                alpha: 0.2,
                scale: 1.35,
                duration: Phaser.Math.Between(700, 1300),
                yoyo: true,
                repeat: -1,
                delay: i * 120
            });
        }
    }

    criarBotaoReinicio() {
        const { width, height } = this.scale;
        const escalaNormal = 0.30;

        this.botao = this.add.image(width / 2, height * 0.74, 'telaParabensBotaoVoltar')
            .setScale(escalaNormal)
            .setDepth(2)
            .setInteractive({ cursor: 'pointer' });

        this.botao.on('pointerover', () => {
            this.botao.setScale(escalaNormal * 1.05);
        });

        this.botao.on('pointerout', () => {
            this.botao.setScale(escalaNormal);
        });

        this.botao.on('pointerdown', () => {
            this.botao.disableInteractive();
            GameState.resetar();
            this.cameras.main.fadeOut(350, 0, 0, 0);
            this.cameras.main.once('camerafadeoutcomplete', () => {
                this.scene.start('MenuInicial');
            });
        });
    }
}
