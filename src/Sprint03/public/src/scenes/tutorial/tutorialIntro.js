export default class WelcomeScene extends Phaser.Scene {
    constructor() {
        super({ key: 'WelcomeScene' });
    }

    preload() {
        // TODO: load assets for welcome screen
    }

    create() {
        this.add.text(this.scale.width / 2, this.scale.height / 2, 'Tutorial', { fontSize: '32px', fill: '#fff' }).setOrigin(0.5);
        this.input.once('pointerdown', () => {
            this.scene.start('MecPrinc');
        });
    }
}