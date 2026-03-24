// importa a caixa de dialogo usada para mostrar falas
import DialogueBox from '../../objects/DialogueBox.js';

// importa o objeto arrastavel (cartao que o jogador move)
import Draggable from '../../objects/Draggable.js';

// funcao que cria o cenario base do jogo
import { createBaseScene } from '../../utils/sceneHelpers.js';

// componente que permite dar zoom em uma imagem
import ZoomableImageComponent from '../../objects/ZoomOutsideToggle.js';
import Celular from '../../objects/celular.js';

export default class SimularCli extends Phaser.Scene {
    constructor() {
        super({ key: 'SimularCli' });
    }

    preload() {
        // carrega assets usados apenas nesta cena
         this.load.image('npcEmo', 'assets/images/personagens/npcEmo.png');
    }

    // Prepara o estado inicial da cena e inicia o fluxo principal.
    create() {
        this.initializeState();

        this.criarCenario();
        this.criarUI();
        this.iniciarDialogo();

        this.add.image(this.scale.width / 6, this.scale.height / 1.75, 'npcEmo').setScale(4.0);


    }

    }

    // Centraliza as propriedades mutaveis da cena.
    initializeState() {
        this.cartao = null;
        this.buttonsShown = false;
        this.quadroAberto = false;
        this.quadro = null;
        this.celular = null;
    }

    // Cria os elementos fixos do cenario.
    criarCenario() {
        createBaseScene(this);
        this.maquininha = this.add.image(115, 790, 'maquininha').setScale(0.09);
    }

    // Monta os elementos de interface exibidos ao jogador.
    criarUI() {
        const { width, height } = this.scale;

        this.add.image(width * 0.625, 200, 'caixaDialogo').setScale(1.25);
        this.criarCelular(width, height);
    }

    // Instancia o componente do celular com os callbacks da cena.
    criarCelular(width, height) {
        this.celular = new Celular(this, width * 0.39, height - 250, {
            onCredito: () => this.onCelularCredito(),
            onDebito: () => this.onCelularDebito(),
            onJuros: () => this.onCelularJuros(),
            onPrePago: () => this.onCelularPrePago()
        });
    }

    // Inicia a primeira sequencia de falas do tutorial.
    iniciarDialogo() {
        this.blipEmo = new DialogueBox(this, 500, 150, 600, {
            velocidade: 40,
            som: 'blipEmo'
        });

        this.blipEmo.iniciar([
            'Agora vamos fazer um teste.',
            'Eu vou simular um cliente para voce analisar.',
            'Imagine que estou no lugar dele.'
        ], () => {
            this.simularDante();
        });
    }

    // Exibe a fala do cliente simulado antes do jogador interagir.
    simularDante() {
        this.blipEmo.iniciar([
            'Ola meu nome e Dante',
            'Cara... a minha banda finalmente conseguiu uma gig legal...',
            'So que eu nao sei se devo gastar com isso agora',
            'Me de sua opiniao, por favor.'
        ]);

        this.time.delayedCall(500, () => {
            this.criarCartao();
        });
    }

    // Cria o cartao arrastavel usado na mecanica principal da cena.
    criarCartao() {
        this.cartao = new Draggable(this, 200, 650, 'cartao')
            .setScale(0.12)
            .setDepth(2);

        this.cartao.angle = 90;
        this.quadroAberto = false;
    }

    // Mostra os botoes finais de decisao depois que o quadro foi fechado.
    showButtons() {
        if (this.buttonsShown) return;
        this.buttonsShown = true;

        const { width, height } = this.scale;

        this.buttonNoRed = this.createDecisionButton(width - 130, height - 100, 'buttonNoRed');
        this.buttonYesGreen = this.createDecisionButton(width - 130, height - 400, 'buttonYesGreen');

        this.tweens.add({
            targets: [this.buttonNoRed, this.buttonYesGreen],
            scale: 0.7,
            duration: 300,
            ease: 'Back.Out'
        });

        this.addButtonHover(this.buttonNoRed);
        this.addButtonHover(this.buttonYesGreen);

        this.buttonNoRed.setInteractive().on('pointerdown', () => {
            this.scene.start('feedbackRuim');
        });

        this.buttonYesGreen.setInteractive().on('pointerdown', () => {
            this.scene.start('feedbackBom');
        });
    }

    // Cria um botao de decisao com a configuracao visual padrao da cena.
    createDecisionButton(x, y, key) {
        return this.add.image(x, y, key)
            .setScale(0)
            .setDepth(5);
    }

    // Adiciona feedback visual aos botoes de decisao.
    addButtonHover(button) {
        button.on('pointerover', () => {
            this.tweens.killTweensOf(button);
            this.tweens.add({
                targets: button,
                scale: 0.76,
                duration: 120,
                ease: 'Sine.easeOut'
            });
        });

        button.on('pointerout', () => {
            this.tweens.killTweensOf(button);
            this.tweens.add({
                targets: button,
                scale: 0.7,
                duration: 120,
                ease: 'Sine.easeOut'
            });
        });
    }

    // Callbacks reservados para futuras reacoes especificas de cada app.
    onCelularCredito() {}

    onCelularDebito() {}

    onCelularJuros() {}

    onCelularPrePago() {}

    // Exibe o quadro com os dados e libera o fluxo final apos o zoom.
    mostrarQuadroDados() {
        this.quadro = this.add.image(800, 650, 'quadroDados')
            .setScale(0.35)
            .setAlpha(0);

        this.tweens.add({
            targets: this.quadro,
            alpha: 1,
            scale: 0.35,
            duration: 400,
            ease: 'Back.Out'
        });

        new ZoomableImageComponent(this, this.quadro, {
            zoomFactor: 1.5
        });

        this.events.once('zoomClosed', () => {
            this.showButtons();
        });
    }

    // Monitora a distancia entre o cartao e a maquininha para disparar o quadro.
    update() {
        if (!this.cartao) return;

        const distancia = Phaser.Math.Distance.Between(
            this.cartao.x,
            this.cartao.y,
            this.maquininha.x,
            this.maquininha.y
        );

        if (!this.quadroAberto && distancia < 70) {
            this.quadroAberto = true;
            this.mostrarQuadroDados();
            this.sound.play('bipMaquininha');

            this.tweens.add({
                targets: this.cartao,
                x: this.maquininha.x,
                y: this.maquininha.y,
                duration: 200
            });

            if (this.seta) this.seta.destroy();
        }
    }
}
