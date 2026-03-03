// Cena da mecânica principal, onde o jogador irá interagir com o cliente e aprender a usar a maquininha
class Mecprinc extends Phaser.Scene {

    constructor() {
        // Define a chave da cena, que é usada para referenciá-la em transições.
        super({ key: 'Mecprinc' })
    }

    preload() {
        // Assets comuns carregados em Boot.js

        
    }

    create() {
        // criando cenário base

        this.add.image(200, 410, 'cabine').setScale(0.4);
        this.add.image(larguraJogo / 2, alturaJogo / 4.8, 'fundoBanco').setScale(1.3);

        //Npcs
        this.add.image(larguraJogo / 6, alturaJogo / 1.75, 'npcEmo').setScale(0.7);
        this.add.image(larguraJogo / 2, alturaJogo / 1.40, 'desk').setScale(2.25);

        //maquininha
        this.maquininha = this.add.image(115, 790, 'maquininha').setScale(0.09);

        //dialogo
        this.add.image(800, 200, 'caixaDialogo').setScale(1.25);

        //audio do dialogo, peguei uma classe que fiz em DialogueBox.js, que facilita a criação de dialogos com efeitos de texto e som
        this.blipEmo = new DialogueBox(this, 500, 150, 600, {
            velocidade: 40,
            som: 'blipEmo'
        });

        //Dialogo + transição para a próxima cena
        this.blipEmo.iniciar("Olá, consultor, preciso comprar um amplificador, aqui estão meus dados.");
        this.time.delayedCall(5000, () => {
            //animação dos botoes e settings deles
            this.scene.start('EmoBotoesTutorial', this.game);



        }, [], this);

    }
    update() {
    }



}