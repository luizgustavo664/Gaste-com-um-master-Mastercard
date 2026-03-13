import DialogueBox from '../../objects/DialogueBox.js';
import Draggable from '../../objects/Draggable.js';
import { createBaseScene } from '../../utils/sceneHelpers.js';
import ZoomableImageComponent from '../../objects/ZoomOutsideToggle.js';

export default class EmoBotoesTutorial extends Phaser.Scene {
    constructor() {
        super({ key: 'EmoBotoesTutorial' });
    }

    preload() {
        // Assets comuns carregados em Boot.js
        this.load.image('quadroDados', 'assets/images/ui/quadroDados.png');
        this.load.image('seta', 'assets/images/ui/seta.png');
    }

    create() {
        this.cartao = null;
        this.cartao = null;
        this.buttonsShown = false;
        this.criarCenario();
        this.criarNPC();
        this.criarUI();
        this.iniciarDialogo();
    }

    criarCenario() {
        createBaseScene(this);
        this.maquininha = this.add.image(115, 790, 'maquininha').setScale(0.09);
    }

    criarNPC() { }

    criarUI() {
        const { width, height } = this.scale;
        this.add.image(width * 0.625, 200, 'caixaDialogo').setScale(1.25);
    }

    iniciarDialogo() {
        this.blipEmo = new DialogueBox(this, 500, 150, 600, {
            velocidade: 40,
            som: 'blipEmo'
        });

        this.blipEmo.iniciar([
            "Para começar dê uma olhada na sua mesa de trabalho, aqui é onde tudo acontece.",
            "Quando um cliente chegar, ele vai apresentar o pedido dele.",
            "Você deve analisar os documentos e verificar se tudo está correto.",
            "Para isso pegue o cartão dele e encoste na maquininha."
        ], () => {

            // CHEFE ENTREGA O CARTÃO
            this.criarCartao();

            this.blipEmo.iniciar([
                "Arraste o cartão até a maquininha para analisar os dados.",
                "Clique sobre os dados do cliente para ter uma melhor visualização."
            ], () => {
            });
        });
    }

    explicarMecanica() {

        this.blipEmo.iniciar([
            "Antes de aprovar qualquer coisa, confira se os dados estão corretos.",
            "Compare as informações e veja se não há inconsistências.",
            "Se estiver tudo certo, você aprova. Se algo parecer errado… você rejeita."
        ], () => {

            this.simularCliente();

        });

    }

    simularCliente() {

        this.blipEmo.iniciar([
            "Certo, vamos fazer um teste rápido.",
            "Vou fingir que sou um cliente.",
            "Analise o pedido dele e tome uma decisão."
        ], () => {

            this.showButtons(); // libera os botões depois da explicação

        });

    }

    criarCartao() {

        // seta primeiro (camada abaixo)
        this.seta = this.add.image(145, 675, 'seta')
            .setScale(0.05)
            .setDepth(1);

        this.tweens.add({
            targets: this.seta,
            scale: 0.06,
            duration: 500,
            ease: 'Sine.easeInOut',
            yoyo: true,
            repeat: -1
        });

        // cartão acima da seta
        this.cartao = new Draggable(this, 200, 650, 'cartao')
            .setScale(0.12)
            .setDepth(2);


        // cartão acima da seta
        this.cartao = new Draggable(this, 200, 650, 'cartao')
            .setScale(0.12)
            .setDepth(2);

        this.cartao.angle = 90;


        this.quadroAberto = false;
    }

    showButtons() {

        if (this.buttonsShown) return;
        this.buttonsShown = true;

        const { width, height } = this.scale;

        this.buttonNoRed = this.add.image(width - 130, height - 100, 'buttonNoRed')
            .setScale(0)
            .setDepth(5);

        this.buttonYesGreen = this.add.image(width - 130, height - 400, 'buttonYesGreen')
            .setScale(0)
            .setDepth(5);

        this.tweens.add({
            targets: [this.buttonNoRed, this.buttonYesGreen],
            scale: 0.7,
            duration: 300,
            ease: 'Back.Out'
        });

        this.buttonNoRed.setInteractive().on('pointerdown', () => this.scene.start('EmoFirstNo'));
        this.buttonYesGreen.setInteractive().on('pointerdown', () => this.scene.start('EmoFirstYes'));

    }

    update() {

        if (!this.cartao) return;

        if (!this.quadroAberto) {
            const distancia = Phaser.Math.Distance.Between(
                this.cartao.x,
                this.cartao.y,
                this.maquininha.x,
                this.maquininha.y
            );

            if (distancia < 70) {
                this.mostrarQuadroDados();
                this.quadroAberto = true;
                this.sound.play('bipMaquininha');

                this.tweens.add({
                    targets: this.cartao,
                    x: this.maquininha.x,
                    y: this.maquininha.y,
                    duration: 200
                });

                this.seta.destroy();
            }
        }
    }
    mostrarQuadroDados() {

        this.quadro = this.add.image(800, 650, 'quadroDados')
            .setScale(0.35)
            .setAlpha(0)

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

        // espera o jogador fechar o zoom
        this.events.once('zoomClosed', () => {

            // avança o diálogo
            this.blipEmo.advance();

            // inicia a explicação da mecânica
            this.explicarMecanica();

        });

    }
}
