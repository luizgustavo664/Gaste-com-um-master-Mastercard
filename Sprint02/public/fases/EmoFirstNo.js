
class EmoFirstNo extends Phaser.Scene {

    constructor() {
        super({ key: 'EmoFirstNo' })
    }

    preload() {
        // Assets comuns carregados em Boot.js

        //Elementos específicos desta cena
        this.load.image('dadosBancariosEmo', 'assets/npcs/Emo/dadosBancariosEmo.png');
        this.load.image('lupa', 'assets/MecPrincipal/lupa.png');
    }

    create() {
        // o que acontece aqui?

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
        this.blipEmo = new DialogueBox(this, 500, 150, 600, {
            velocidade: 40,
            som: 'blipEmo'
        });
        this.blipEmo.iniciar("Nossa, mas por que você reprovou a compra? Parecia uma escolha tão boa...");
        this.time.delayedCall(5000, () => {
            //animação dos botoes e settings deles
            
            this.buttonTouch = this.add.image(larguraJogo - 100, alturaJogo - 100, 'buttonTouch').setScale(10);
            this.buttonTouch.setInteractive();

            // Tween: pulso de escala para chamar atenção
            this.tweens.add({
                targets: this.buttonTouch,
                scaleX: 5,
                scaleY: 5,
                duration: 600,
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut'
            });

            this.buttonTouch.on('pointerdown', () => {
                this.scene.start('EmoGratidao');
            });

            this.add.image(800, 650, 'dadosBancariosEmo').setScale(0.35); 

            // Draggable
            this.lupa = new Draggable(this, 470, 440, 'lupa').setScale(0.25);

            // Esse comando eu fiz para achar a posição da lupa ; loga quando clicada.
            this.lupa.on('pointerdown', () => {
                console.log("X:", this.lupa.x, "Y:", this.lupa.y);
            });

            this.erroCirculo = this.add.image(667, 654, 'erroCirculo').setScale(0.25);
            // inicialmente oculto; ficará visível enquanto a lupa for arrastada
            this.erroCirculo.setVisible(false);

            // mostra o círculo enquanto a lupa estiver sendo arrastada
            this.input.on('dragstart', (pointer, gameObject) => {
                if (gameObject === this.lupa) this.erroCirculo.setVisible(true);
            });

            // oculta o círculo ao terminar o arraste
            this.input.on('dragend', (pointer, gameObject) => {
                if (gameObject === this.lupa) this.erroCirculo.setVisible(false);
            });

            // handler seguro: apenas loga o clique (não reinicia a cena)

        }, [], this);
            


        // Sequencia de ações: handler registrado após criação do botão

    }

    update() {
        // atualizações por frame, se necessário
    }

}