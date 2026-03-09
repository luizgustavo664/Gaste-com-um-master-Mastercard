// Cena tutorial mostrando Emo com botões sim/não; jogador aprende a aprovar ou reprovar uma compra
import DialogueBox from '../../objects/DialogueBox.js';
import Draggable from '../../objects/Draggable.js';
import { createBaseScene } from '../../utils/sceneHelpers.js';
import ZoomableImageComponent from '../../objects/ZoomOutsideToggle.js';

export default class EmoBotoesTutorial extends Phaser.Scene {
    constructor() {
        super({ key: 'EmoBotoesTutorial' });
    }

    preload() {
        // Assets comuns carregados em Boot.js
        this.load.image('quadroDados', 'assets/images/ui/quadro-dados.png');
        this.load.image('seta', 'assets/images/ui/seta.png');
    }

    create() {
        this.buttonsShown = false;
        this.criarCenario();
        this.criarNPC();
        this.criarUI();
        this.iniciarDialogo();
        this.setupInteractions();
    }

    criarCenario() {
        createBaseScene(this);
        this.maquininha = this.add.image(115, 790, 'maquininha').setScale(0.09);
    }

    criarNPC() { }

    criarUI() {
        const { width, height } = this.scale;
        this.add.image(width * 0.625, 200, 'caixaDialogo').setScale(1.25);
        this.seta = this.add.image(145, 675, 'seta').setScale(0.05);
        this.tweens.add({
            targets: this.seta,
            scale: 0.06,
            duration: 500,
            ease: 'Sine.easeInOut',
            yoyo: true,
            repeat: -1
        });
    }

    iniciarDialogo() {
        this.blipEmo = new DialogueBox(this, 500, 150, 600, {
            velocidade: 40,
            som: 'blipEmo'
        });
        this.blipEmo.iniciar("O que acha dessa decisão, consultor? Aprova ou reprova a compra?", () => {
            this.showButtons();
        });
    }

    setupInteractions() {
        this.cartao = new Draggable(this, 200, 650, 'cartao').setScale(0.12);
        this.cartao.angle = 90;
        this.quadroAberto = false;
    }

    showButtons() {
        if (this.buttonsShown) return;
        this.buttonsShown = true;

        const { width, height } = this.scale;
        this.buttonNoRed = this.add.image(width - 130, height - 100, 'buttonNoRed').setScale(0.7);
        this.buttonNoRed.setInteractive().on('pointerdown', () => this.scene.start('EmoFirstNo'));
        this.buttonYesGreen = this.add.image(width - 130, height - 400, 'buttonYesGreen').setScale(0.7);
        this.buttonYesGreen.setInteractive().on('pointerdown', () => this.scene.start('EmoFirstYes'));
    }

    update() {
        if (!this.quadroAberto) {
            const distancia = Phaser.Math.Distance.Between(
                this.cartao.x,
                this.cartao.y,
                this.maquininha.x,
                this.maquininha.y
            );
            if (distancia < 70) {
                this.mostrarQuadroDados();
                this.quadroAberto = true;
                this.sound.play('bipMaquininha');
                this.tweens.add({
                    targets: this.cartao,
                    x: this.maquininha.x,
                    y: this.maquininha.y,
                    duration: 200
                });
                this.seta.destroy();
            }
        }
    }

    mostrarQuadroDados() {

        this.quadro = this.add.image(800, 650, 'quadroDados')
            .setScale(0.35)
            .setAlpha(0)

        this.tweens.add({
            targets: this.quadro,
            alpha: 1,
            scale: 0.35,
            duration: 400,
            ease: 'Back.Out'
        });

        // comportamento de zoom
        new ZoomableImageComponent(this, this.quadro, {
            zoomFactor: 1.5
        });
    }

}
