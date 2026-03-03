// Cena de espaço reservado para conteúdo ainda em desenvolvimento
export default class EmDesenvolvimento extends Phaser.Scene {

    constructor() {
        super({ key: 'EmDesenvolvimento' });
    }

    preload() {
        // único asset usado nesta cena de espaço reservado
        this.load.image('EmDesenvolvimento', 'assets/images/ui/EmDesenvolvimento.jpeg');
    }

    create() {
        // simply show the "under development" image
        this.add.image(640, 426, 'EmDesenvolvimento').setScale(1);
    }

    update() {

    }
}