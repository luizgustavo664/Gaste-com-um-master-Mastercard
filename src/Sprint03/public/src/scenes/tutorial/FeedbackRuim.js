import DialogueBox from '../../objects/DialogueBox.js';
import { createBaseScene } from '../../utils/sceneHelpers.js';

export default class SimularCli extends Phaser.Scene {

    constructor() {
        super({ key: 'feedbackRuim' });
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
            "Muito bem! O Dante pode até querer investir na banda dele, mas se ele fizer isso vai ficar basicamente sem dinheiro.",
            "Ele provavelmente não vai conseguir pagar as contas dele, e isso pode acabar prejudicando ele no futuro.",
            "Amanhã é seu primeiro dia de trabalho e eu quero ver você arrasando igual teria feito com o dante, então aproveite para descansar e se preparar."
        ], () => {

            // quando terminar o diálogo
            this.cameras.main.fadeOut(500, 0, 0, 0);

            this.cameras.main.once("camerafadeoutcomplete", () => {
                this.scene.start("EmDesenvolvimento");
            });

        });
    }
}
