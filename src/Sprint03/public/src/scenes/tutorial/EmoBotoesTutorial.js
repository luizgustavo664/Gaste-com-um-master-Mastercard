import DialogueBox from '../../objects/DialogueBox.js';
import Draggable from '../../objects/Draggable.js';
import { createBaseScene } from '../../utils/sceneHelpers.js';
import ZoomableImageComponent from '../../objects/ZoomOutsideToggle.js';

// Tutorial: ensina o jogador a arrastar o cartão até a maquininha, abrir/fechar o zoom
// dos dados do cliente e, por fim, escolher aprovar (verde) ou rejeitar (vermelho).
export default class EmoBotoesTutorial extends Phaser.Scene {
    constructor() {
        super({ key: 'EmoBotoesTutorial' });
    }

    preload() {
        // Assets comuns carregados em Boot.js.
        // Esta cena só usa assets já disponíveis no cache.
    }

    create() {
        // Estado inicial da cena.
        this.cartao = null;
        this.buttonsShown = false;
        this.seta = null;
        this.quadro = null;
        this.quadroAberto = false;

        // Monta cenário, UI e inicia o fluxo de diálogo do tutorial.
        this.criarCenario();
        this.criarNPC();
        this.criarUI();
        this.iniciarDialogo();
    }

    criarCenario() {
        // Cria o cenário base (mesa, fundo, etc.) e posiciona a maquininha.
        createBaseScene(this);
        this.maquininha = this.add.image(115, 790, 'maquininha').setScale(0.09);
    }

    // NPCs desta cena são representados pelo diálogo; não há sprite específico aqui.
    criarNPC() { }

    criarUI() {
        // Caixa de diálogo fixa na parte superior da tela.
        const { width, height } = this.scale;
        this.add.image(width * 0.625, 200, 'caixaDialogo').setScale(1.25);
    }

    iniciarDialogo() {
        // Instancia o componente de diálogo e inicia as falas introdutórias.
        this.blipEmo = new DialogueBox(this, 500, 150, 600, {
            velocidade: 40,
            som: 'blipEmo'
        });

        this.blipEmo.iniciar([
            "Para começar dê uma olhada na sua mesa de trabalho, aqui é onde tudo acontece.",
            "Quando um cliente chegar, ele vai apresentar o pedido dele.",
            "Você deve analisar os documentos e verificar se tudo está correto.",
            "Para isso pegue o cartão dele e encoste na maquininha."
        ], () => {
            // Após o diálogo inicial, o tutorial entrega o cartão ao jogador.
            this.criarCartao();

            this.blipEmo.iniciar([
                "Arraste o cartão até a maquininha para analisar os dados, após isso clique sobre os dados do cliente para ter uma melhor visualização.",
            ], () => {
                // A partir daqui, o próximo passo acontece no `update()` quando o cartão
                // chega perto da maquininha.
            });
        });
    }

    explicarMecanica() {
        // Explica o significado dos botões (aprovar/rejeitar) e libera a escolha.
        this.blipEmo.iniciar([
            "Antes de aprovar qualquer coisa, confira se os dados estão corretos.",
            "Compare as informações e veja se não há inconsistências.",
            "Se estiver tudo certo, pressione o botão verde para aprovar.",
            "Se encontrar algum problema, pressione o botão vermelho para rejeitar.",
            "Selecione qualquer um dos botões para continuar, não se preocupe, isso é só um tutorial!"
        ], () => {
            this.showButtons();
        });
    }

    criarCartao() {
        // Exibe uma seta pulsando para guiar o jogador até a ação esperada.
        // Seta primeiro (camada abaixo).
        this.seta = this.add.image(145, 675, 'seta')
            .setScale(0.05)
            .setDepth(1);

        this.tweens.add({
            targets: this.seta,
            scale: 0.06,
            duration: 500,
            ease: 'Sine.easeInOut',
            yoyo: true,
            repeat: -1
        });

        // Cartão acima da seta: o jogador pode arrastar (Draggable).
        this.cartao = new Draggable(this, 200, 650, 'cartao')
            .setScale(0.12)
            .setDepth(2);

        this.cartao.angle = 90;

        // Controla se o quadro de dados já foi mostrado/aberto (evita repetir).
        this.quadroAberto = false;
    }

    showButtons() {
        // Mostra os botões apenas uma vez, após a explicação da mecânica.
        if (this.buttonsShown) return;
        this.buttonsShown = true;

        const { width, height } = this.scale;

        this.buttonNoRed = this.add.image(width - 130, height - 100, 'buttonNoRed')
            .setScale(0)
            .setDepth(5);

        this.buttonYesGreen = this.add.image(width - 130, height - 400, 'buttonYesGreen')
            .setScale(0)
            .setDepth(5);

        // Anima a entrada dos botões (efeito "pop").
        this.tweens.add({
            targets: [this.buttonNoRed, this.buttonYesGreen],
            scale: 0.7,
            duration: 300,
            ease: 'Back.Out'
        });

        this.buttonNoRed.setInteractive().on('pointerdown', () => {
            // Neste tutorial, ambas as escolhas levam para a mesma próxima cena.
            this.scene.start('SimularCli');
        });
        this.buttonYesGreen.setInteractive().on('pointerdown', () => {
            this.scene.start('SimularCli');
        });
    }

    mostrarQuadroDados() {
        // Exibe o quadro (imagem) com os dados do cliente e habilita o zoom.
        this.quadro = this.add.image(800, 650, 'KatiaDados')
            .setScale(0.35)
            .setAlpha(0);

        // Fade-in do quadro.
        this.tweens.add({
            targets: this.quadro,
            alpha: 1,
            scale: 0.35,
            duration: 400,
            ease: 'Back.Out'
        });

        // Componente responsável por abrir/fechar zoom e emitir `zoomClosed` ao finalizar.
        new ZoomableImageComponent(this, this.quadro, {
            zoomFactor: 1.5
        });

        // Espera o jogador fechar o zoom para continuar o diálogo automaticamente.
        this.events.once('zoomClosed', () => {
            // Avança o diálogo (pula para a próxima fala do DialogueBox).
            this.blipEmo.advance();

            // Inicia a explicação da mecânica e libera os botões.
            this.explicarMecanica();
        });
    }

    update() {
        // Enquanto o cartão não existir, não há nada a verificar.
        if (!this.cartao) return;

        // Só dispara o quadro de dados uma vez.
        if (this.quadroAberto) return;

        // Mede a distância do cartão até a maquininha para detectar quando o jogador "encosta".
        const distanciaCartaoMaquininha = Phaser.Math.Distance.Between(
            this.cartao.x,
            this.cartao.y,
            this.maquininha.x,
            this.maquininha.y
        );

        if (distanciaCartaoMaquininha < 70) {
            this.mostrarQuadroDados();
            this.quadroAberto = true;
            this.sound.play('bipMaquininha');

            // Ajusta a posição do cartão para "encaixar" na maquininha.
            this.tweens.add({
                targets: this.cartao,
                x: this.maquininha.x,
                y: this.maquininha.y,
                duration: 200
            });

            // Remove a seta-guia após completar a ação.
            if (this.seta) this.seta.destroy();
        }
    }
}
