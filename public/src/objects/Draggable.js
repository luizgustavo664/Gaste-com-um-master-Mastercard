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
        // O listener de drag e compartilhado pela cena, entao cada objeto
        // precisa filtrar o evento para responder apenas ao proprio arraste.
        this.handleDrag = (pointer, obj, dragX, dragY) => {
            if (obj !== this || !this.active) return;

            this.x = dragX;
            this.y = dragY;
        };
        scene.input.on('drag', this.handleDrag);
        // Limpa o listener quando a instancia e destruida para evitar
        // eventos duplicados em novos cartoes criados depois.
        this.once('destroy', () => {
            this.scene?.input?.off('drag', this.handleDrag);
        });
    }
}
