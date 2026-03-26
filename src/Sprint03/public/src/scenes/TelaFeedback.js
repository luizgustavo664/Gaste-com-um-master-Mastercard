import GameState from '../utils/GameState.js';

export default class TelaFeedback extends Phaser.Scene {
    constructor() {
        super({ key: 'TelaFeedback' });
    }

    preload() {
        this.load.image('feedbackBg', 'assets/images/feedback/fundo.png');
        this.load.image('feedbackPersonagem', 'assets/images/feedback/personagem.png');
        this.load.image('feedbackPranchetaVerde', 'assets/images/feedback/pranchetaVerde.png');
        this.load.image('feedbackPranchetaVermelha', 'assets/images/feedback/pranchetaVermelha.png');
        this.load.image('feedbackBotaoContinuar', 'assets/images/feedback/BotaoContinuar.png');
    }

    create() {
        this.resumo = GameState.getResumo();
        this.resultado = this.resumo.ultimoResultado || {};

        this.criarFundo();
        this.criarCabecalho();
        this.criarPersonagem();
        this.criarPranchetas();
        this.criarBotaoContinuar();
    }

    criarFundo() {
        const { width, height } = this.scale;

        this.add.image(width / 2, height / 2, 'feedbackBg')
            .setDisplaySize(width, height);
    }

    criarCabecalho() {
        const { width } = this.scale;
        const titulo = this.resultado.acertou ? 'Resumo do Tutorial' : 'Feedback do Tutorial';
        const subtitulo = this.resultado.acertou
            ? 'Voce concluiu o caso e registrou sua decisao.'
            : 'Voce concluiu o caso. Veja onde pode melhorar.';

        this.add.text(width / 2, 90, titulo, {
            fontFamily: 'Arial Black',
            fontSize: '42px',
            color: '#fff6d7',
            stroke: '#4c2319',
            strokeThickness: 7
        }).setOrigin(0.5);

        this.add.text(width / 2, 138, subtitulo, {
            fontFamily: 'Arial',
            fontSize: '22px',
            color: '#fff9ef',
            stroke: '#4c2319',
            strokeThickness: 4
        }).setOrigin(0.5);
    }

    criarPersonagem() {
        const { height } = this.scale;

        this.add.image(210, height * 0.63, 'feedbackPersonagem')
            .setScale(0.9)
            .setDepth(2);
    }

    criarPranchetas() {
        const { width, height } = this.scale;
        const pedidosDia = this.resumo.acertosDia + this.resumo.errosDia;
        const escolhaCorreta = this.resultado.opcaoCorreta === 'green' ? 'Verde' : 'Vermelho';
        const escolhaJogador = this.resultado.opcaoSelecionada === 'green' ? 'Verde' : 'Vermelho';
        const ganhoPorAcerto = this.formatarMoeda(this.resumo.ganhoPorAcerto);
        const perdaPorErro = this.formatarMoeda(this.resumo.perdaPorErro);
        const salarioBase = this.formatarMoeda(this.resumo.salarioBase);

        this.add.image(width * 0.40, height * 0.40, 'feedbackPranchetaVerde')
            .setScale(0.30)
            .setDepth(1);

        this.add.image(width * 0.50, height * 0.40, 'feedbackPranchetaVermelha')
            .setScale(0.30)
            .setDepth(1);

        this.add.text(width * 0.67, height * 0.37, 'Resultado do Caso', {
            fontFamily: 'Arial Black',
            fontSize: '26px',
            color: '#2c3f1b',
            align: 'center'
        }).setOrigin(0.5).setDepth(2);

        this.add.text(width * 0.67, height * 0.46,
            `Status: ${this.resultado.acertou ? 'Acerto' : 'Erro'}\nEscolha: ${escolhaJogador}\nOpcao correta: ${escolhaCorreta}`,
            {
                fontFamily: 'Arial',
                fontSize: '22px',
                color: '#2f3324',
                align: 'center',
                lineSpacing: 10
            }
        ).setOrigin(0.5).setDepth(2);

        this.add.text(width * 0.79, height * 0.62, 'Resumo Geral', {
            fontFamily: 'Arial Black',
            fontSize: '25px',
            color: '#5c1f1a',
            align: 'center'
        }).setOrigin(0.5).setDepth(2);

        this.add.text(width * 0.79, height * 0.72,
            `Salario base: ${salarioBase}\nGanho por acerto: +${ganhoPorAcerto}\nPerda por erro: -${perdaPorErro}\nPedidos hoje: ${pedidosDia}\nAcertos: ${this.resumo.acertos}\nErros: ${this.resumo.erros}\nSaldo atual: ${this.formatarMoeda(this.resumo.saldo)}`,
            {
                fontFamily: 'Arial',
                fontSize: '19px',
                color: '#442523',
                align: 'center',
                lineSpacing: 6
            }
        ).setOrigin(0.5).setDepth(2);
    }

    criarBotaoContinuar() {
        const { width, height } = this.scale;

        const botao = this.add.image(width / 2, height * 0.9, 'feedbackBotaoContinuar')
            .setScale(0.9)
            .setInteractive({ cursor: 'pointer' });

        botao.on('pointerover', () => {
            botao.setScale(0.96);
        });

        botao.on('pointerout', () => {
            botao.setScale(0.9);
        });

        botao.on('pointerdown', () => {
            GameState.proximoDia();
            this.cameras.main.fadeOut(400, 0, 0, 0);
            this.cameras.main.once('camerafadeoutcomplete', () => {
                this.scene.start('EmDesenvolvimento');
            });
        });
    }

    formatarMoeda(valor) {
        return `R$ ${Number(valor).toFixed(2).replace('.', ',')}`;
    }
}
