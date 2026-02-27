// Cena para o primeiro "sim" do Emo, onde ele questiona a decisão do jogador
class EmoFirstYes extends Phaser.Scene {

    constructor() {
        super({ key: 'EmoFirstYes' })
    }

    preload() {
        // Assets comuns carregados em Boot.js

    }

    create() {
        // Acrescentando o cenário base

        this.add.image(200, 410, 'cabine').setScale(0.4);
        this.add.image(larguraJogo / 2, alturaJogo / 4.8, 'fundoBanco').setScale(1.3);

        //Npcs
        this.add.image(larguraJogo / 6, alturaJogo / 1.75, 'npcEmo').setScale(0.7);
        this.add.image(larguraJogo / 2, alturaJogo / 1.40, 'desk').setScale(2.25);

        this.maquininha = this.add.image(115, 790, 'maquininha').setScale(0.09);

        //botoes
        this.ideia = this.add.image(larguraJogo - 100, alturaJogo - 100, 'ideia').setScale(10);
        this.ideia.setInteractive();
        this.ideia.on('pointerdown', () => {
            this.scene.start('EmoFirstNo');
        }, this);

        //dialogo
        this.add.image(800, 200, 'caixaDialogo').setScale(1.25);

        //audio do dialogo
        this.blipEmo = new DialogueBox(this, 500, 150, 600, {
            velocidade: 40,
            som: 'blipEmo'
        });
        this.blipEmo.iniciar("Nossa, acho que seu celular apitou, você tem certeza que essa decisão está certa?");
        this.time.delayedCall(5000, () => {
            //animação dos botoes e settings deles
            
            this.notificacao = this.add.image(800, 650, 'notificacao').setScale(1);
            this.notificacao.setInteractive();
                  this.notificacao.on('pointerdown', () => {
                this.scene.start('EmoBotoesTutorial');
            });
            // Tween: pulso de escala para chamar atenção
            this.tweens.add({
                targets: this.notificacao,
                scaleX: 1.2,
                scaleY: 1.2,
                duration: 600,
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut'
            });

        }, [], this);

            


        // Sequencia de ações: handler registrado após criação do botão

    }

    update() {
        // atualizações por frame, se necessário
    }

}