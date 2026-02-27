class Draggable extends Phaser.GameObjects.Image {
    constructor(scene, x, y, texture, frame) {
        super(scene, x, y, texture, frame);
        // adiciona o objeto à cena antes de torná-lo interativo
        scene.add.existing(this);
        this.setInteractive();
        scene.input.setDraggable(this);
        this.scene = scene

        scene.input.on('drag', (pointer, obj, dragX, dragY) => {
            obj.x = dragX;
            obj.y = dragY;
        });
    }
    // ...

    // preUpdate(time, delta) {}
}