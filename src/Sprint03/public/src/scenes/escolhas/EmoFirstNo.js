
// Cena acionada quando o jogador escolhe "não"; exibe dados e permite interação adicional
import DialogueBox from '../../objects/DialogueBox.js';
import Draggable from '../../objects/Draggable.js';
import { createBaseScene } from '../../utils/sceneHelpers.js';
import ZoomableImageComponent from '../../objects/ZoomOutsideToggle.js';

export default class EmoFirstNo extends Phaser.Scene {
    constructor() {
        super({ key: 'EmoFirstNo' });
    }

    preload() {
        // Assets comuns carregados em Boot.js
        //Elementos específicos desta cena
        this.load.image('dadosBancariosEmo', 'assets/images/personagens/dadosBancariosEmo.png');
        this.load.image('lupa', 'assets/images/ui/lupa.png');
    }

    create() {
        this.opcoesMostradas = false;
        this.criarCenario();
        this.criarNPC();
        this.criarUI();
        this.iniciarDialogo();
    }

    criarCenario() {
        createBaseScene(this);
        this.maquininha = this.add.image(115, 790, 'maquininha').setScale(0.09);
    }

    criarNPC() { }

    criarUI() {
        const { width, height } = this.scale;
        this.add.image(width * 0.625, 200, 'caixaDialogo').setScale(1.25);
    }

    iniciarDialogo() {
        this.blipEmo = new DialogueBox(this, 500, 150, 600, {
            velocidade: 40,
            som: 'blipEmo'
        });
        this.blipEmo.iniciar("Nossa, mas por que você reprovou a compra? Parecia uma escolha tão boa...", () => this.mostrarOpcoes());
    }

    mostrarOpcoes() {
        if (this.opcoesMostradas) return;
        this.opcoesMostradas = true;

        const { width, height } = this.scale;

        this.buttonTouch = this.add.image(width - 100, height - 100, 'buttonTouch').setScale(10);
        this.buttonTouch.setInteractive().on('pointerdown', () => this.scene.start('EmoGratidao'));
        this.input.keyboard.once('keydown-SPACE', () => this.scene.start('EmoGratidao'));

        this.tweens.add({
            targets: this.buttonTouch,
            scaleX: 5,
            scaleY: 5,
            duration: 600,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        // imagem dos dados
        this.dadosBancarios = this.add.image(width * 0.625, 650, 'dadosBancariosEmo')
            .setScale(0.35)
            .setDepth(1);

        new ZoomableImageComponent(this, this.dadosBancarios, {
            zoomFactor: 1.5
        });

        this.lupa = this.add.image(470, 440, 'lupa')
            .setScale(0.25)
            .setDepth(2)
            .setInteractive({ cursor: 'pointer' });

        // animação constante da lupa
        this.tweens.add({
            targets: this.lupa,
            scale: 0.28,
            duration: 600,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        // clique apenas mostra o círculo
        this.lupa.on('pointerdown', () => {
            this.erroCirculo.setVisible(true);
        });
    }

    update() { }
}
