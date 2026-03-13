import DialogueBox from '../../objects/DialogueBox.js';
import Draggable from '../../objects/Draggable.js';
import { createBaseScene } from '../../utils/sceneHelpers.js';
import ZoomableImageComponent from '../../objects/ZoomOutsideToggle.js';

export default class SimularCli extends Phaser.Scene {

    constructor() {
        super({ key: 'SimularCli' });
    }

    create() {

        this.cartao = null;
        this.buttonsShown = false;
        this.criarCenario();
        this.criarUI();
        this.iniciarDialogo();

    }

    criarCenario() {
        createBaseScene(this);
        this.maquininha = this.add.image(115, 790, 'maquininha').setScale(0.09);
    }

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
            "Agora vamos fazer um teste.",
            "Eu vou simular um cliente para você analisar.",
            "Imagine que estou no lugar dele."
        ], () => {

            this.simularDante();

        });
    }

    simularDante() {

        this.blipEmo.iniciar([
            "Olá meu nome é Dante",
            "Cara... a minha banda finalmente conseguiu uma gig legal...",
            "Só que eu não sei se devo gastar com isso agora",
            "Me de sua opinião, por favor.",
        ]);

        this.time.delayedCall(500, () => {
            this.criarCartao();
        });

    }

    criarCartao() {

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

        this.buttonNoRed.setInteractive().on('pointerdown', () => {
            this.scene.start('feedbackRuim');
        });
        this.buttonYesGreen.setInteractive().on('pointerdown', () => {
            this.scene.start('feedbackBom');
        });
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
            if (this.blipEmo) {
            }
            this.showButtons(); // ← ADICIONAR
        });

    }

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
