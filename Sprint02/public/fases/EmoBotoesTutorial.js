// Cena de tutorial para a fase do Emo, onde o jogador aprende a usar os botões de aprovação e reprovação
class EmoBotoesTutorial extends Phaser.Scene {

    // O construtor define a chave da cena, que é usada para referenciá-la em transições.
    constructor() {
        super({ key: 'EmoBotoesTutorial' })
    }

    preload() {
        // Assets comuns carregados em Boot.js

        //Elementos específicos desta cena
        this.load.image('seta', 'assets/seta.png');

    }

    create() {
        // criando cenário base

        this.add.image(200, 410, 'cabine').setScale(0.4);
        this.add.image(larguraJogo / 2, alturaJogo / 4.8, 'fundoBanco').setScale(1.3);

        //Npcs
        this.add.image(larguraJogo / 6, alturaJogo / 1.75, 'npcEmo').setScale(0.7);
        this.add.image(larguraJogo / 2, alturaJogo / 1.40, 'desk').setScale(2.25);

        this.maquininha = this.add.image(115, 790, 'maquininha').setScale(0.09);


        //dialogo
        this.add.image(800, 200, 'caixaDialogo').setScale(1.25);

        //audio do dialogo
        this.blipEmo = new DialogueBox(this, 500, 150, 600, {
            velocidade: 40,
            som: 'blipEmo'
        });

        // dialogo + transição para a próxima cena
        this.blipEmo.iniciar("O que acha dessa decisão, consultor? Aprova ou reprova a compra?");
        this.time.delayedCall(5000, () => {
            //animação dos botoes e settings deles
            this.buttonNoRed = this.add.image(1150, 750, 'buttonNoRed').setScale(0.7);
            this.buttonNoRed.setInteractive();

            // só registra o handler depois que o botão existir
            this.buttonNoRed.on('pointerdown', () => {
                this.scene.start('EmoFirstNo');
            });

            this.buttonYesGreen = this.add.image(1150, 450, 'buttonYesGreen').setScale(0.7);
            this.buttonYesGreen.setInteractive();

            // só registra o handler depois que o botão existir
            this.buttonYesGreen.on('pointerdown', () => {
                this.scene.start('EmoFirstYes');
            });

        }, [], this);

        this.seta = this.add.image(145, 675, 'seta').setScale(0.05);

        this.tweens.add({
            targets: this.seta,
            scale: 0.06,
            duration: 500,
            ease: 'Sine.easeInOut',
            yoyo: true,
            repeat: -1
        });


        // Draggable card
        this.cartao = new Draggable(this, 200, 650, 'cartao').setScale(0.12);
        this.cartao.angle = 90;

        this.quadroAberto = false; // impede criar várias vezes 


        // Sequencia de ações: handler adicionado após criação do botão

    }

    update() {

        // Verifica a distância entre o cartão e a maquininha para mostrar o quadro de dados
        if (!this.quadroAberto) {

            const distancia = Phaser.Math.Distance.Between(
                this.cartao.x,
                this.cartao.y,
                this.maquininha.x,
                this.maquininha.y
            );

            if (distancia < 70) { // ajuste fino se precisar
                this.mostrarQuadroDados();
                this.quadroAberto = true;
                this.sound.play('bipMaquininha');


            }
        }

    }

    // Função para mostrar o quadro de dados quando o cartão é aproximado da maquininha
    mostrarQuadroDados() {

        // trava o cartão no lugar da maquininha
        this.tweens.add({
            targets: this.cartao,
            x: this.maquininha.x,
            y: this.maquininha.y,
            duration: 200
        });

        // cria o quadro invisível
        this.quadro = this.add.image(800, 650, 'quadroDados').setScale(0.35);

        // animação de entrada
        this.tweens.add({
            targets: this.quadro,
            alpha: 1,
            scale: 0.35,
            duration: 400,
            ease: 'Back.Out'
        });

    }

}