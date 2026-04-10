import DialogueBox from '../objects/DialogueBox.js';
import { createBaseScene } from '../utils/sceneHelpers.js';
import GameState from '../utils/GameState.js';

export default class Intro02 extends Phaser.Scene {
    constructor() {
        super({ key: 'Intro02' });
    }

    create() {
        this.cameras.main.fadeIn(500, 0, 0, 0);
        
        // Monta o cenário com a Kátia (escala 4.0 como definido antes)
        createBaseScene(this, { spriteCliente: 'katianpc', escalaNPC: 4.0 });

        const { width } = this.scale;
        this.add.image(width * 0.625, 200, 'caixaDialogo').setScale(1.25);
        this.maquininha = this.add.image(115, 790, 'maquininha').setScale(0.09);

        this.blipEmo = new DialogueBox(this, 500, 150, 600, {
            velocidade: 40,
            som: 'blipEmo'
        });

        this.blipEmo.iniciar([
            "Bom dia! Ontem você se saiu muito bem.",
            "Hoje teremos casos um pouco mais variados.",
            "O Alex está na dúvida sobre uma compra, e a Júlia quer falar sobre investimentos no negócio dela.",
            "Lembre-se: use o celular se precisar conferir termos como 'Juros' ou 'Investimento'.",
            "Pode começar os atendimentos!"
        ], () => {
            this.cameras.main.fadeOut(500, 0, 0, 0);
            this.cameras.main.once("camerafadeoutcomplete", () => {
                // Pega o Alex (primeiro da fila) e inicia a simulação
                const proximo = GameState.getProximoNpc();
                if (!proximo) {
                    console.warn('Nenhum NPC disponivel para iniciar o Dia 2.');
                    this.scene.start('TelaFeedback');
                    return;
                }
                this.scene.start("SimularCli", { npc: proximo });
            });
        });
    }
}
