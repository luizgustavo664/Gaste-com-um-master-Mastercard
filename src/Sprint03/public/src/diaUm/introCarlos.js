// Cena principal de jogo: jogador pratica usar a maquininha com o Emo

// importa o sistema de caixa de diálogo
import DialogueBox from '../objects/DialogueBox.js';

// importa função auxiliar que cria o cenário base da cena
import { createBaseScene } from '../utils/sceneHelpers.js';

// Importa os dados dos NPCs
import NpcData from '../utils/NpcData.js';

export default class IntroCarlos extends Phaser.Scene {

    constructor() {
        // define o identificador da cena (usado para trocar de cena)
        super({ key: 'IntroCarlos' });
    }

    preload() {
        // carrega assets usados apenas nesta cena
        // (outros assets são carregados em Boot.js)
        this.load.image('quadroDados', 'assets/images/ui/quadroDados.png');

        // Carrega o NPC e seu quadro específico com as chaves corretas do NpcData
        this.load.image('carlos', 'assets/images/personagens/carlos.png');
        this.load.image('quadroDadosCarlos', 'assets/images/ui/quadroDadosCarlos.png');
    }

    create() {
        // Suaviza a entrada da cena
        this.cameras.main.fadeIn(500, 0, 0, 0);

        // funções separadas para organizar a criação da cena
        this.criarCenario();  // cria fundo e elementos do cenário
        this.criarNPC();      // cria NPCs
        this.criarUI();       // cria elementos de interface
        this.iniciarDialogo();// inicia o diálogo inicial
        // Adiciona o sprite do Carlos (ajustado para a escala correta do jogo)
        this.add.image(this.scale.width / 6, this.scale.height / 1.75, 'npcCarlos').setScale(1);
    }

    criarCenario() {
        // cria o cenário padrão usando função utilitária
        createBaseScene(this);

        // adiciona a imagem da maquininha na tela
        // posição (x, y) e escala reduzida
        this.maquininha = this.add.image(115, 790, 'maquininha').setScale(0.09);
    }

    criarNPC() {
        // NPC já é criado dentro de createBaseScene
        // esta função existe apenas para manter organização
    }

    criarUI() {
        // pega a largura da tela
        const { width } = this.scale;

        // adiciona a caixa visual onde o diálogo aparece
        this.add.image(width * 0.625, 200, 'caixaDialogo').setScale(1.25);
    }

    iniciarDialogo() {
        // cria a caixa de diálogo do personagem Emo
        this.blipEmo = new DialogueBox(this, 500, 150, 600, {
            velocidade: 40, // velocidade de aparecimento do texto
            som: 'blipEmo'  // som que toca enquanto o texto aparece
        });

        // inicia a sequência de falas
        // Pegamos a introdução do Carlos diretamente do NpcData
        const dadosCarlos = NpcData.carlos;

        this.blipEmo.iniciar(dadosCarlos.intro, () => {
            // Quando o diálogo terminar, vai para a SimularCli passando o ID 'carlos'
            // Isso fará com que a SimularCli carregue os dados, falas e decisões do Carlos automaticamente
            this.scene.start('SimularCli', { npc: 'carlos' });
        });
    }

    update() {
        // função chamada a cada frame do jogo
        // atualmente não está sendo usada
    }

}