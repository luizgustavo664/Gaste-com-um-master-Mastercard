// Cena principal de jogo: jogador pratica usar a maquininha com o Emo
import DialogueBox from '../objects/DialogueBox.js';
import { createBaseScene } from '../utils/sceneHelpers.js';

export default class MecPrinc extends Phaser.Scene {

    constructor() {
        super({ key: 'MecPrinc' }); // identifica esta cena para chamar com scene.start()
    }

    preload() {
        // carrega apenas assets exclusivos desta cena; o resto vem de Boot.js
        this.load.image('quadroDados', 'assets/images/ui/quadro-dados.png');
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
        this.blipEmo.iniciar("Olá, consultor, preciso comprar um amplificador, aqui estão meus dados.");
        this.time.delayedCall(5000, () => {
            this.scene.start('EmoBotoesTutorial');
        });
    }

    update() {}



}