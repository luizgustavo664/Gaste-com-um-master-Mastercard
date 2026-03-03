class EmoGratidao extends Phaser.Scene {

    constructor() {
        super({ key: 'EmoGratidao' })
    }

    preload() {
        // Assets comuns carregados em Boot.js

        //Elementos específicos desta cena
        this.load.image('erroCirculo', 'assets/MecPrincipal/erroCirculo.png');
        this.load.image('ideia', 'assets/MecPrincipal/lightbulb.png');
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

        //dialogo
        this.add.image(800, 200, 'caixaDialogo').setScale(1.25);

        //audio do dialogo
        this.blipEmo = new DialogueBox(this, 500, 120, 600, {
            velocidade: 40,
            som: 'blipEmo'
        });
        this.blipEmo.iniciar("Hmm, entendi! Muito obrigado, agora irei esperar para comprar o amplificador de sinal, para não correr o risco de ficar sem dinheiro para pagar minhas contas. Agradeço muito por me ajudar a perceber isso!");
        
        this.time.delayedCall(5000, () => {
            //animação dos botoes e settings deles
            
            this.buttonHome = this.add.image(800, 650, 'buttonHome').setScale(10);
            this.buttonHome.setInteractive();
                  this.buttonHome.on('pointerdown', () => {
                this.scene.start('EmDesenvolvimento');
            });
            // Tween: pulso de escala para chamar atenção
            this.tweens.add({
                targets: this.buttonHome,
                scaleX: 8,
                scaleY: 8,
                duration: 600,
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut'
            });

        }, [], this);

        /*
        this.time.delayedCall(12000, () => {
            this.scene.start('EmDesenvolvimento', this.game);



        }, [], this); */


        // Sequencia de ações: handler registrado após criação do botão

    }

    update() {
        // atualizações por frame, se necessário
    }

}