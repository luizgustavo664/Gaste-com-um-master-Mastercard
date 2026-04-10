import DialogueBox from '../../objects/DialogueBox.js';
import { createBaseScene, createUserProgressBar } from '../../utils/sceneHelpers.js';
import GameState from '../../utils/GameState.js';
import NpcData from '../../utils/NpcData.js';

// Cena de feedback apÃ³s a simulaÃ§Ã£o.
// Mostra um diÃ¡logo e, no fim, faz fade-out para a cena "EmDesenvolvimento".
export default class FeedbackBom extends Phaser.Scene {
    constructor() {
        super({ key: 'feedbackBom' });
    }

    init(data) {
        // Recebe o ID do NPC enviado pela SimularCli
        this.npcId = data.npc || 'dante';
    }

    preload() {
        // Carrega assets específicos desta cena, se necessário.
        // (Outros assets comuns já estão disponíveis no cache.)
        if (!this.textures.exists('katianpc')) {
            this.load.image('katianpc', 'assets/images/npcs/katiaNpc.png');
        }
    }

    create() {
        // Propriedades mantidas para consistÃªncia com outras cenas do projeto.
        this.cartao = null;
        this.buttonsShown = false;

        // Monta a cena e inicia o diÃ¡logo final.
        this.criarCenario();
        this.criarUI();
        this.iniciarDialogo();
    }

    criarCenario() {
        // Cria o cenÃ¡rio base e posiciona a maquininha (elemento comum no jogo).
        const dados = NpcData[this.npcId] || NpcData.dante;
        createBaseScene(this, { 
            spriteCliente: dados.spriteCliente, 
            escalaNPC: dados.escalaNPC 
        });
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
            "Muito bem! Você tomou a decisão correta.",
            "Continue analisando os dados do cliente antes de aprovar ou recusar um pedido.",
            "Amanhã é seu primeiro dia de trabalho, então aproveite para descansar e se preparar."
        ];

        // Configura o diÃ¡logo e, ao terminar, faz fade-out e avanÃ§a para a prÃ³xima cena.
        this.blipEmo = new DialogueBox(this, 500, 150, 600, {
            velocidade: 40,
            som: 'blipEmo'
        });

        this.blipEmo.iniciar(mensagens, () => {
            this.cameras.main.fadeOut(500, 0, 0, 0);
            this.cameras.main.once('camerafadeoutcomplete', () => {
                if (GameState.temMaisNpc()) {
                    // Se ainda houver NPCs, vai para o próximo na SimularCli
                    const proximo = GameState.getProximoNpc();
                    this.scene.start('SimularCli', { npc: proximo });
                } else {
                    // Só vai para a tela de resumo quando a fila acabar
                    this.scene.start('TelaFeedback');
                }
            });
        });
    }
}
