import DialogueBox from '../../objects/DialogueBox.js';
import { createBaseScene, createUserProgressBar } from '../../utils/sceneHelpers.js';
import GameState from '../../utils/GameState.js';

// Cena de feedback apÃ³s a simulaÃ§Ã£o.
// Mostra um diÃ¡logo e, no fim, faz fade-out para a cena "EmDesenvolvimento".
export default class FeedbackBom extends Phaser.Scene {
    constructor() {
        super({ key: 'feedbackBom' });
    }

    preload() {
        // Carrega assets específicos desta cena, se necessário.
        // (Outros assets comuns já estão disponíveis no cache.)
        this.load.image('npcEmo', 'assets/images/personagens/npcEmo.png');
    }

    create() {
        // Propriedades mantidas para consistÃªncia com outras cenas do projeto.
        this.cartao = null;
        this.buttonsShown = false;

        // Monta a cena e inicia o diÃ¡logo final.
        this.criarCenario();
        this.criarUI();
        this.iniciarDialogo();
        this.add.image(this.scale.width / 6, this.scale.height / 1.75, 'npcEmo').setScale(4.0);
    }

    criarCenario() {
        // Cria o cenÃ¡rio base e posiciona a maquininha (elemento comum no jogo).
        createBaseScene(this);
        this.maquininha = this.add.image(115, 790, 'maquininha').setScale(0.09);
    }

    criarUI() {
        // Caixa de diÃ¡logo fixa na parte superior.
        const { width, height } = this.scale;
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
            "Muito bem! Voce tomou a decisao correta.",
            "Continue analisando os dados do cliente antes de aprovar ou recusar um pedido.",
            "Amanha e seu primeiro dia de trabalho, entao aproveite para descansar e se preparar."
        ];

        // Configura o diÃ¡logo e, ao terminar, faz fade-out e avanÃ§a para a prÃ³xima cena.
        this.blipEmo = new DialogueBox(this, 500, 150, 600, {
            velocidade: 40,
            som: 'blipEmo'
        });

        this.blipEmo.iniciar(mensagens, () => {
            // Quando terminar o ultimo dialogo, mostra a tela de resumo do tutorial.
            this.cameras.main.fadeOut(500, 0, 0, 0);

            this.cameras.main.once('camerafadeoutcomplete', () => {
                this.scene.start('TelaFeedback');
            });
        });
    }
}
