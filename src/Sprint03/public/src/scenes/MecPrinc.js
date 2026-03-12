// Cena principal de jogo: jogador pratica usar a maquininha com o Emo
import DialogueBox from '../objects/DialogueBox.js';
import { createBaseScene } from '../utils/sceneHelpers.js';

export default class MecPrinc extends Phaser.Scene {

    constructor() {
        super({ key: 'MecPrinc' }); // identifica esta cena para chamar com scene.start()
    }

    preload() {
        // carrega apenas assets exclusivos desta cena; o resto vem de Boot.js
        this.load.image('quadroDados', 'assets/images/ui/quadroDados.png');
    }

    create() {
        this.criarCenario();
        this.criarNPC();
        this.criarUI();
        this.iniciarDialogo();
    }

    criarCenario() {
        createBaseScene(this);
        this.maquininha = this.add.image(115, 790, 'maquininha').setScale(0.09);
    }

    criarNPC() {
        // NPC já incluído em createBaseScene
    }

    criarUI() {
        const { width } = this.scale;
        this.add.image(width * 0.625, 200, 'caixaDialogo').setScale(1.25);
    }

    iniciarDialogo() {
        this.blipEmo = new DialogueBox(this, 500, 150, 600, {
            velocidade: 40,
            som: 'blipEmo'
        });
        this.blipEmo.iniciar([
            "Ei, você deve ser o novo consultor. Bem-vindo à empresa, eu sou sua chefe, me chamo Kátia.",
            "Nosso trabalho é simples: os clientes vêm até você com um problema, e você precisa analisar as informações antes de tomar uma decisão.",
            "Parece fácil… mas um pequeno erro pode custar caro.",
        ], () => {
            this.scene.start('EmoBotoesTutorial');
        });
    }

    update() { }



}
