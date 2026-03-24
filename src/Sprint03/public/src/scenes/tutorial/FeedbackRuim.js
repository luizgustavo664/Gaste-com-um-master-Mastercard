import DialogueBox from '../../objects/DialogueBox.js';
import { createBaseScene } from '../../utils/sceneHelpers.js';
import GameState from '../../utils/GameState.js';

// Cena de feedback apos a simulacao.
// Mostra um dialogo e, no fim, encaminha para a tela de resumo do tutorial.
export default class FeedbackRuim extends Phaser.Scene {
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
        const { width } = this.scale;
        this.add.image(width * 0.625, 200, 'caixaDialogo').setScale(1.25);
    }

    iniciarDialogo() {
        const resultado = GameState.getUltimoResultado();
        const mensagens = resultado?.feedback?.length ? resultado.feedback : [
            'Olha voce nao fez uma boa escolha.',
            'Na proxima vez, tente analisar melhor os dados do cliente para tomar a melhor decisao possivel.',
            'Amanha e seu primeiro dia de trabalho, entao aproveite para descansar e se preparar.'
        ];

        this.blipEmo = new DialogueBox(this, 500, 150, 600, {
            velocidade: 40,
            som: 'blipEmo'
        });

        this.blipEmo.iniciar(mensagens, () => {
            this.cameras.main.fadeOut(500, 0, 0, 0);

            this.cameras.main.once('camerafadeoutcomplete', () => {
                this.scene.start('TelaFeedback');
            });
        });
    }
}
