// Cena da primeira resposta 'sim'; Emo duvida da escolha do jogador e mostra notificação
import DialogueBox from '../../objects/DialogueBox.js';
import { createBaseScene } from '../../utils/sceneHelpers.js';

export default class EmoFirstYes extends Phaser.Scene {
    constructor() {
        super({ key: 'EmoFirstYes' });
    }

    preload() {
        // Assets comuns carregados em Boot.js
    }

    create() {
        this.notificacaoMostrada = false;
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
        const { width, height } = this.scale;
        this.ideia = this.add.image(width - 100, height - 100, 'ideia').setScale(10);
        this.ideia.setInteractive().on('pointerdown', () => this.scene.start('EmoFirstNo'));
        this.add.image(width * 0.625, 200, 'caixaDialogo').setScale(1.25);
    }

    iniciarDialogo() {
        this.blipEmo = new DialogueBox(this, 500, 150, 600, { velocidade: 40, som: 'blipEmo' });
        this.blipEmo.iniciar("Nossa, acho que seu celular apitou, você tem certeza que essa decisão está certa?", () => this.mostrarNotificacao());
    }

    mostrarNotificacao() {
        if (this.notificacaoMostrada) return;
        this.notificacaoMostrada = true;

        const { width } = this.scale;
        this.notificacao = this.add.image(width * 0.625, 650, 'notificacao').setScale(1);
        this.notificacao.setInteractive().on('pointerdown', () => this.scene.start('EmoBotoesTutorial'));
        this.tweens.add({
            targets: this.notificacao,
            scaleX: 1.3,
            scaleY: 1.3,
            duration: 600,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
    }

    update() {}
}
