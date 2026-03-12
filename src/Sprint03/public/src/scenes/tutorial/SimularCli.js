import DialogueBox from '../../objects/DialogueBox.js';
import { createBaseScene } from '../../utils/sceneHelpers.js';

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
            "Cara... a minha banda finalmente conseguiu uma gig legal mês que vem num festival na cidade.",
            "O problema é que o meu amplificador começou a chiar e tá quase pifando.",
            "Vi um seminovo na internet que é perfeito pro meu som.",
            "Mas se eu raspar minha conta pra comprar ele agora, vou ficar sem margem nenhuma de erro para pagar as contas essenciais do mês.",
            "Vale a pena arriscar tudo e investir no show ou é melhor consertar o velho e não passar aperto financeiro?"
        ]);

    }

}