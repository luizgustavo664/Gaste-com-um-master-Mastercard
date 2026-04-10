import GameState from '../utils/GameState.js'; // Gerencia o estado global do jogo

export default class TelaParabens extends Phaser.Scene {
    constructor() {
        super({ key: 'TelaParabens' }); // Define a chave da cena
    }

    preload() {
        // Carrega imagens apenas se ainda não estiverem no cache

        if (!this.textures.exists('telaParabensFundo')) {
            this.load.image('telaParabensFundo', 'assets/images/telaParabens/fundoParabens.png');
        }

        if (!this.textures.exists('telaParabensTitulo')) {
            this.load.image('telaParabensTitulo', 'assets/images/telaParabens/parabens.png');
        }

        if (!this.textures.exists('telaParabensObrigado')) {
            this.load.image('telaParabensObrigado', 'assets/images/telaParabens/obrigado.png');
        }

        if (!this.textures.exists('buttonBack')) {
            this.load.image('buttonBack', 'assets/images/botoesM1/botaoVoltar.png');
        }
    }

    create() {
        this.criarFundo(); // Cria fundo da tela
        this.criarConteudo(); // Cria título e subtítulo animados
        this.criarBotaoVoltar(); // Cria botão de retorno
    }

    criarFundo() {
        const { width, height } = this.scale;

        // Fundo ocupa toda a tela
        this.add.image(width / 2, height / 2, 'telaParabensFundo')
            .setDisplaySize(width, height);
    }

    criarConteudo() {
        const { width, height } = this.scale;

        // Título "Parabéns"
        const titulo = this.add.image(width / 2, height * 0.30, 'telaParabensTitulo')
            .setScale(1.5);

        // Subtítulo "Obrigado"
        const subtitulo = this.add.image(width / 2, height * 0.60, 'telaParabensObrigado')
            .setScale(1.0);

        // Animação leve de flutuação do título
        this.tweens.add({
            targets: titulo,
            y: titulo.y - 16,
            duration: 1400,
            ease: 'Sine.easeInOut',
            yoyo: true,
            repeat: -1
        });

        // Animação leve de flutuação do subtítulo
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
        const escalaBase = 0.20;

        // Botão de voltar ao menu
        const botao = this.add.image(width / 2, height * 0.70, 'buttonBack')
            .setScale(escalaBase)
            .setInteractive({ cursor: 'pointer' });

        // Hover: aumenta levemente
        botao.on('pointerover', () => {
            this.tweens.add({
                targets: botao,
                scaleX: escalaBase * 1.08,
                scaleY: escalaBase * 1.08,
                duration: 150
            });
        });

        // Sai do hover: volta ao normal
        botao.on('pointerout', () => {
            this.tweens.add({
                targets: botao,
                scaleX: escalaBase,
                scaleY: escalaBase,
                duration: 150
            });
        });

        // Clique: reseta jogo e volta ao menu
        botao.on('pointerdown', () => {
            this.cameras.main.fadeOut(350, 0, 0, 0);

            this.cameras.main.once('camerafadeoutcomplete', () => {
                GameState.resetar(); // Reinicia progresso do jogo
                this.scene.start('MenuInicial'); // Volta ao menu inicial
            });
        });
    }

}