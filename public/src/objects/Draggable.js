// Classe simples reutilizável de imagem arrastável
export default class Draggable extends Phaser.GameObjects.Image {
    /**
     * @param {Phaser.Scene} scene - parent scene
     * @param {number} x - start x coordinate
     * @param {number} y - start y coordinate
     * @param {string} texture - texture key
     * @param {string|number} [frame] - optional frame
     */
    constructor(scene, x, y, texture, frame) {
        super(scene, x, y, texture, frame);
        scene.add.existing(this);
        this.setInteractive();
        scene.input.setDraggable(this);
        this.scene = scene;
        scene.input.on('drag', (pointer, obj, dragX, dragY) => {
            obj.x = dragX;
            obj.y = dragY;
        });
    }
}