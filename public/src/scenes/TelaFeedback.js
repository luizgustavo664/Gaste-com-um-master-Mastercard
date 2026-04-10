import GameState from '../utils/GameState.js'; // Gerencia estado global do jogo (dias, saldo, resultados)

export default class TelaFeedback extends Phaser.Scene {
    constructor() {
        super({ key: 'TelaFeedback' }); // Define a chave da cena
    }

    preload() {
        // Carrega todos os assets visuais da tela de feedback
        this.load.image('feedbackBg', 'assets/images/feedback/fundo.png');
        this.load.image('feedbackPersonagem', 'assets/images/feedback/personagem.png');
        this.load.image('feedbackPranchetaVerde', 'assets/images/feedback/pranchetaVerde.png');
        this.load.image('feedbackPranchetaVermelha', 'assets/images/feedback/pranchetaVermelha.png');
        this.load.image('feedbackBotaoContinuar', 'assets/images/feedback/BotaoContinuar.png');
    }

    create() {
        this.transitionLocked = false; // Evita múltiplos cliques no botão

        // Obtém dados do estado atual do jogo
        this.resumo = GameState.getResumo();
        this.resultado = this.resumo.ultimoResultado || {}; // Resultado do último caso
        this.percentualFinal = this.resumo.barraProgressoDia?.percentual ?? 0; // Progresso do dia

        // Criação das seções da tela
        this.criarFundo();
        this.criarCabecalho();
        this.criarPersonagem();
        this.criarPranchetas();
        this.criarBotaoContinuar();
    }

    criarFundo() {
        const { width, height } = this.scale;

        // Fundo ocupa toda a tela
        this.add.image(width / 2, height / 2, 'feedbackBg')
            .setDisplaySize(width, height);
    }

    criarCabecalho() {
        const { width } = this.scale;

        // Verifica se é tutorial ou dia normal
        const isTutorial = this.resumo.dia === 0;

        // Define textos dinamicamente
        const titulo = isTutorial ? 'Resumo do Tutorial' : `Resumo do Dia ${this.resumo.dia}`;
        const subtitulo = isTutorial && this.resultado.acertou
            ? 'Voce concluiu o caso e registrou sua decisao.'
            : 'Voce concluiu o caso. Veja onde pode melhorar.';

        // Título principal
        this.add.text(width / 2, 90, titulo, {
            fontFamily: 'Arial Black',
            fontSize: '42px',
            color: '#fff6d7',
            stroke: '#4c2319',
            strokeThickness: 7
        }).setOrigin(0.5);

        // Subtítulo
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

        // Personagem decorativo na lateral
        this.add.image(210, height / 2, 'feedbackPersonagem')
            .setScale(1.5)
            .setDepth(2);
    }

    criarPranchetas() {
        const { width, height } = this.scale;

        // Cálculos e formatações auxiliares
        const pedidosDia = this.resumo.acertosDia + this.resumo.errosDia;
        const escolhaCorreta = this.resultado.opcaoCorreta === 'green' ? 'Verde' : 'Vermelho';
        const escolhaJogador = this.resultado.opcaoSelecionada === 'green' ? 'Verde' : 'Vermelho';
        const ganhoPorAcerto = this.formatarMoeda(this.resumo.ganhoPorAcerto);
        const perdaPorErro = this.formatarMoeda(this.resumo.perdaPorErro);
        const salarioBase = this.formatarMoeda(this.resumo.salarioBase);

        // Prancheta verde (resultado do caso)
        this.add.image(width * 0.45, height * 0.49, 'feedbackPranchetaVerde')
            .setScale(0.58)
            .setDepth(1);

        // Prancheta vermelha (resumo geral)
        this.add.image(width * 0.73, height * 0.47, 'feedbackPranchetaVermelha')
            .setScale(0.5)
            .setDepth(1);

        // Título da prancheta de resultado
        this.add.text(width * 0.45, height * 0.3, 'Resultado do Caso', {
            fontFamily: 'Arial Black',
            fontSize: '26px',
            color: '#2c3f1b',
            align: 'center'
        }).setOrigin(0.5).setDepth(2);

        // Informações do resultado do caso
        this.add.text(width * 0.45, height * 0.42,
            `Status: ${this.resultado.acertou ? 'Acerto' : 'Erro'}\nEscolha: ${escolhaJogador}\nOpcao correta: ${escolhaCorreta}`,
            {
                fontFamily: 'Arial',
                fontSize: '22px',
                color: '#2f3324',
                align: 'center',
                lineSpacing: 10
            }
        ).setOrigin(0.5).setDepth(2);

        // Título do resumo geral
        this.add.text(width * 0.735, height * 0.275, 'Resumo Geral', {
            fontFamily: 'Arial Black',
            fontSize: '25px',
            color: '#5c1f1a',
            align: 'center'
        }).setOrigin(0.5).setDepth(2);

        // Informações gerais do dia/jogo
        this.add.text(width * 0.73, height * 0.475,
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
        const escalaNormal = 0.45;

        // Botão para avançar
        this.botao = this.add.image(width / 2, height * 0.9, 'feedbackBotaoContinuar')
            .setScale(escalaNormal)
            .setInteractive({ cursor: 'pointer' });

        // Hover (animação pulsante)
        this.botao.on('pointerover', () => {
            if (this.tweenHover) this.tweenHover.stop();

            this.tweenHover = this.tweens.add({
                targets: this.botao,
                scaleX: escalaNormal * 1.2,
                scaleY: escalaNormal * 1.2,
                duration: 400,
                yoyo: true,
                repeat: -1
            });
        });

        // Sai do hover
        this.botao.on('pointerout', () => {
            if (this.tweenHover) {
                this.tweenHover.stop();
                this.tweenHover = null;
            }
            this.botao.setScale(escalaNormal);
        });

        // Clique para continuar
        this.botao.on('pointerdown', () => {
            if (this.transitionLocked) return;
            this.transitionLocked = true;

            this.botao.disableInteractive();

            if (this.cache.audio.exists('somBotoes')) {
                this.sound.play('somBotoes');
            }

            // Fade out da tela
            this.cameras.main.fadeOut(400, 0, 0, 0);

            this.cameras.main.once('camerafadeoutcomplete', () => {
                // Verifica se é fim do jogo
                if (this.ehFimDaPartida()) {
                    this.scene.start(this.percentualFinal > 0.5 ? 'TelaParabens' : 'TelaGameOver');
                    return;
                }

                // Avança para próximo dia
                GameState.proximoDia();
                this.scene.start('FimDoDia');
            });
        });
    }

    ehFimDaPartida() {
        // Define condição de término do jogo
        return this.resumo.dia >= 2;
    }

    formatarMoeda(valor) {
        // Formata número para padrão monetário brasileiro
        return `R$ ${Number(valor).toFixed(2).replace('.', ',')}`;
    }
}