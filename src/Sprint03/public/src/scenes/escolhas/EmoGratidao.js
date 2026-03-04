// Cena de gratidão mostrada após caminho 'não' onde Emo agradece o jogador
import DialogueBox from '../../objects/DialogueBox.js';
import { createBaseScene } from '../../utils/sceneHelpers.js';

export default class EmoGratidao extends Phaser.Scene {
    constructor() {
        super({ key: 'EmoGratidao' });
    }

    preload() {
        // Assets comuns carregados em Boot.js
        //Elementos específicos desta cena
        this.load.image('erroCirculo', 'assets/images/ui/erroCirculo.png');
        this.load.image('ideia', 'assets/images/ui/lightbulb.png');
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

    criarNPC() {}

    criarUI() {
        const { width } = this.scale;
        this.add.image(width * 0.625, 200, 'caixaDialogo').setScale(1.25);
    }

    iniciarDialogo() {
        this.blipEmo = new DialogueBox(this, 500, 120, 600, {
            velocidade: 40,
            som: 'blipEmo'
        });
        this.blipEmo.iniciar("Hmm, entendi! Muito obrigado, agora irei esperar para comprar o amplificador de sinal, para não correr o risco de ficar sem dinheiro para pagar minhas contas. Agradeço muito por me ajudar a perceber isso!");
        this.time.delayedCall(5000, () => this.mostrarBotaoHome());
    }

    mostrarBotaoHome() {
        const { width, height } = this.scale;
        this.buttonHome = this.add.image(width * 0.625, 650, 'buttonHome').setScale(1);
        this.buttonHome.setInteractive().on('pointerdown', () => this.scene.start('EmDesenvolvimento'));
        this.tweens.add({
            targets: this.buttonHome,
            scaleX: 1.2,
            scaleY: 1.2,
            duration: 600,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
    }

    update() {}

    update() {}
}
