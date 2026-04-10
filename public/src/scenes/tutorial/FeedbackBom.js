import DialogueBox from '../../objects/DialogueBox.js';
import { createBaseScene, createUserProgressBar } from '../../utils/sceneHelpers.js';
import GameState from '../../utils/GameState.js';
import NpcData from '../../utils/NpcData.js';

// Cena de feedback positivo exibida apos o jogador concluir a escolha correta.
export default class FeedbackBom extends Phaser.Scene {
    constructor() {
        super({ key: 'FeedbackBom' });
    }

    init(data = {}) {
        this.npcId = data.npc || data.npcId || 'dante';
    }

    preload() {
        if (!this.textures.exists('katianpc')) {
            this.load.image('katianpc', 'assets/images/npcs/katiaNpc.png');
        }
    }

    create() {
        this.criarCenario();
        this.criarUI();
        this.iniciarDialogo();
    }

    criarCenario() {
        const dados = NpcData[this.npcId] || NpcData.dante;
        dados.spriteCliente = dados.spriteCliente || 'katianpc';
        dados.escalaNPC = dados.escalaNPC || 4.0;

        createBaseScene(this, {
            spriteCliente: dados.spriteCliente,
            escalaNPC: dados.escalaNPC
        });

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
            'Boa! Você analisou os dados corretamente e ajudou o cliente.',
            'Continue assim e mantenha o foco nos detalhes.',
            'Vamos para o próximo atendimento agora.'
        ];

        this.blipEmo = new DialogueBox(this, 500, 150, 600, {
            velocidade: 40,
            som: 'blipEmo'
        });

        this.blipEmo.iniciar(mensagens, () => {
            this.cameras.main.fadeOut(500, 0, 0, 0);
            this.cameras.main.once('camerafadeoutcomplete', () => {
                if (GameState.temMaisNpc()) {
                    const proximo = GameState.getProximoNpc();
                    this.scene.start('SimularCli', { npc: proximo });
                } else {
                    this.scene.start('TelaFeedback');
                }
            });
        });
    }
}
