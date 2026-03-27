// Cena principal de jogo: jogador pratica usar a maquininha com o Emo

// importa o sistema de caixa de diálogo
import DialogueBox from '../objects/DialogueBox.js';

// importa função auxiliar que cria o cenário base da cena
import { createBaseScene, createUserProgressBar } from '../utils/sceneHelpers.js';


export default class MecPrinc extends Phaser.Scene {

    constructor() {
        // define o identificador da cena (usado para trocar de cena)
        super({ key: 'MecPrinc' });
    }

    preload() {
        // carrega assets usados apenas nesta cena
        // (outros assets são carregados em Boot.js)
        this.load.image('quadroDados', 'assets/images/ui/quadroDados.png');
        this.load.image('npcEmo', 'assets/images/personagens/npcEmo.png');
    }

    create() {
        // funções separadas para organizar a criação da cena
        this.criarCenario();  // cria fundo e elementos do cenário
        this.criarNPC();      // cria NPCs
        this.criarUI();       // cria elementos de interface
        this.iniciarDialogo();// inicia o diálogo inicial
        this.add.image(this.scale.width / 6, this.scale.height / 1.75, 'npcEmo').setScale(4.0);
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

        this.barraProgresso = createUserProgressBar(this, {
            x: 28,
            y: 38,
            width: 46,
            height: 306,
            depth: 7
        });
    }

    iniciarDialogo() {
        // cria a caixa de diálogo do personagem Emo
        this.blipEmo = new DialogueBox(this, 500, 150, 600, {
            velocidade: 40, // velocidade de aparecimento do texto
            som: 'blipEmo'  // som que toca enquanto o texto aparece
        });

        // inicia a sequência de falas
        this.blipEmo.iniciar([
            "Ei, você deve ser o novo consultor. Bem-vindo à empresa, eu sou sua chefe, me chamo Kátia.",
            "Nosso trabalho é simples: os clientes vêm até você com um problema, e você precisa analisar as informações antes de tomar uma decisão.",
            "Parece fácil… mas um pequeno erro pode custar caro.",
        ], () => {
            // quando o diálogo terminar, troca para a próxima cena
            this.scene.start('EmoBotoesTutorial');
            
        });
    }

    update() {
        // função chamada a cada frame do jogo
        // atualmente não está sendo usada
    }

}
