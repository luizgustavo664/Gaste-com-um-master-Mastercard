import GameState from '../utils/GameState.js';

export default class WelcomeDiaUm extends Phaser.Scene {

    constructor() {
        // define a chave da cena para poder chamá-la com scene.start()
        super({ key: 'WelcomeDiaUm' });
    }

    preload() {
        // espaço reservado para carregar assets específicos da tela inicial
        // (atualmente não há nenhum asset sendo carregado aqui)
    }

    create() {
        // Inicia com fade-in para neutralizar o fade-out da cena anterior
        this.cameras.main.fadeIn(500, 0, 0, 0);

        // Define os NPCs que serão atendidos hoje em sequência
        GameState.adicionarFila(['marcos', 'jessica', 'roberto']);

        // adiciona o título "Tutorial" no centro da tela
        this.add.text(this.scale.width / 2, this.scale.height / 2 - 20, 'Dia 1', {
            fontSize: '32px',
            fill: '#fff'
        }).setOrigin(0.5); // centraliza o texto no ponto definido

        // adiciona uma instrução para o jogador
        this.add.text(
            this.scale.width / 2,
            this.scale.height / 2 + 30,
            'Pressione ESPAÇO para avançar as falas durante o jogo',
            {
                fontSize: '18px',
                fill: '#ccc'
            }
        ).setOrigin(0.5); // centraliza o texto

        // espera 4 segundos antes de trocar de cena
        this.time.delayedCall(4000, () => {

            // faz a tela desaparecer com efeito de fade
            this.cameras.main.fadeOut(500, 0, 0, 0);

            // quando o fade terminar, troca para a cena principal
            this.cameras.main.once("camerafadeoutcomplete", () => {

                // Pega o primeiro NPC da fila (Marcos) e inicia a simulação diretamente
                const primeiroNpc = GameState.getProximoNpc();
                if (!primeiroNpc) {
                    console.warn('Nenhum NPC disponivel para iniciar o Dia 1.');
                    this.scene.start('TelaFeedback');
                    return;
                }
                this.scene.start("SimularCli", { npc: primeiroNpc });

            });

        });
    }
}
