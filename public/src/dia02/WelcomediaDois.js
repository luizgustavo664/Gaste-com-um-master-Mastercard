import GameState from '../utils/GameState.js';

export default class WelcomeDiaDois extends Phaser.Scene {
    constructor() {
        super({ key: 'WelcomeDiaDois' });
    }

    create() {
        // Inicia com fade-in
        this.cameras.main.fadeIn(500, 0, 0, 0);

        // Prepara a fila de NPCs para o Dia 2
        GameState.adicionarFila(['alex', 'julia']);

        // Título do Dia
        this.add.text(this.scale.width / 2, this.scale.height / 2 - 20, 'Dia 2', {
            fontSize: '48px',
            fontFamily: 'Arial Black',
            fill: '#fff'
        }).setOrigin(0.5);

        this.add.text(
            this.scale.width / 2,
            this.scale.height / 2 + 40,
            'Novos desafios e investimentos te esperam.',
            {
                fontSize: '20px',
                fontFamily: 'Arial',
                fill: '#ccc'
            }
        ).setOrigin(0.5);

        // Espera 3 segundos e vai para a introdução da chefe
        this.time.delayedCall(3000, () => {
            this.cameras.main.fadeOut(500, 0, 0, 0);
            this.cameras.main.once("camerafadeoutcomplete", () => {
                this.scene.start("Intro02");
            });
        });
    }
}