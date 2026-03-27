import DialogueBox from '../../objects/DialogueBox.js';
import { createBaseScene, createUserProgressBar } from '../../utils/sceneHelpers.js';
import GameState from '../../utils/GameState.js';

// Cena de feedback apos a simulacao.
// Mostra um dialogo e, no fim, encaminha para a tela de resumo do tutorial.
export default class FeedbackRuim extends Phaser.Scene {
    constructor() {
        super({ key: 'feedbackRuim' });
    }

    preload() {
        // Carrega assets específicos desta cena, se necessário.
        // (Outros assets comuns já estão disponíveis no cache.)
        this.load.image('npcEmo', 'assets/images/personagens/npcEmo.png');
    }

    create() {
        this.cartao = null;
        this.buttonsShown = false;

        this.criarCenario();
        this.criarUI();
        this.iniciarDialogo();
        this.add.image(this.scale.width / 6, this.scale.height / 1.75, 'npcEmo').setScale(4.0);
    }

    criarCenario() {
        createBaseScene(this);
        this.maquininha = this.add.image(115, 790, 'maquininha').setScale(0.09);
    }

    criarUI() {
        const { width } = this.scale;
        this.add.image(width * 0.625, 200, 'caixaDialogo').setScale(1.25);

        this.barraProgresso = createUserProgressBar(this, {
            x: 28,
            y: 38,
            width: 46,
            height: 306,
            depth: 7
        });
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
