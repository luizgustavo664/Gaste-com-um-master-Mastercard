import DialogueBox from '../../objects/DialogueBox.js';
import { createBaseScene } from '../../utils/sceneHelpers.js';

// Cena de feedback após a simulação.
// Mostra um diálogo e, no fim, faz fade-out para a cena "EmDesenvolvimento".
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
        // Propriedades mantidas para consistência com outras cenas do projeto.
        this.cartao = null;
        this.buttonsShown = false;

        // Monta a cena e inicia o diálogo final.
        this.criarCenario();
        this.criarUI();
        this.iniciarDialogo();
        this.add.image(this.scale.width / 6, this.scale.height / 1.75, 'npcEmo').setScale(4.0);
    }

    criarCenario() {
        // Cria o cenário base e posiciona a maquininha (elemento comum no jogo).
        createBaseScene(this);
        this.maquininha = this.add.image(115, 790, 'maquininha').setScale(0.09);
    }

    criarUI() {
        // Caixa de diálogo fixa na parte superior.
        const { width, height } = this.scale;
        this.add.image(width * 0.625, 200, 'caixaDialogo').setScale(1.25);
    }

    iniciarDialogo() {
        // Configura o diálogo e, ao terminar, faz fade-out e avança para a próxima cena.
        this.blipEmo = new DialogueBox(this, 500, 150, 600, {
            velocidade: 40,
            som: 'blipEmo'
        });

        this.blipEmo.iniciar([
            "Muito bem! O Dante pode até pode querer investir na banda dele, mas se ele fizer isso vai ficar basicamente sem dinheiro.",
            "Ele provavelmente não vai conseguir pagar as contas dele, e isso pode acabar prejudicando ele no futuro.",
            "Amanha vai ser seu primeiro dia de trabalho e eu quero ver você arrasando igual teria feito com o dante, então aproveite para descansar e se preparar."
        ], () => {
            // Quando terminar o diálogo, transiciona para o placeholder "EmDesenvolvimento".
            this.cameras.main.fadeOut(500, 0, 0, 0);

            this.cameras.main.once('camerafadeoutcomplete', () => {
                this.scene.start('WelcomeDiaUm');
            });
        });
    }
}
