import DialogueBox from '../../objects/DialogueBox.js';
import { createBaseScene } from '../../utils/sceneHelpers.js';

export default class SimularCli extends Phaser.Scene {

    constructor() {
        super({ key: 'feedbackBom' });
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
            "Olha você não fez uma boa escolha, acho que o Dante não iria gostar muito disso...",
            "Mas, relaxe, isso é só o começo, na próxima vez tente analisar melhor os dados do cliente para tomar a melhor decisão possível.",
            "Amanhã é seu primeiro dia de trabalho, então aproveite para descansar e se preparar."
        ], () => {

            // quando terminar o último diálogo
            this.cameras.main.fadeOut(500, 0, 0, 0);

            this.cameras.main.once("camerafadeoutcomplete", () => {
                this.scene.start("EmDesenvolvimento");
            });

        });
    }
}
