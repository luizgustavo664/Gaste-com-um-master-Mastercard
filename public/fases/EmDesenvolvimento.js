class EmDesenvolvimento extends Phaser.Scene {

    constructor() {
        super({ key: 'EmDesenvolvimento' })
    }

    preload() {
        //Mecprinc

        //construindo cenario base
        this.load.image('EmDesenvolvimento', 'assets/EmDesenvolvimento.jpeg')

    }

    create() {
        // o que acontece aqui?

        this.add.image(640, 426, 'EmDesenvolvimento').setScale(1);
        
    }

    update() {


    }
}