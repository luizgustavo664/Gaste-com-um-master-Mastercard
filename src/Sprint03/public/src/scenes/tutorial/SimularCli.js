// importa a caixa de diálogo usada para mostrar falas
import DialogueBox from '../../objects/DialogueBox.js';

// importa o objeto arrastável (cartão que o jogador move)
import Draggable from '../../objects/Draggable.js';

// função que cria o cenário base do jogo
import { createBaseScene } from '../../utils/sceneHelpers.js';

// componente que permite dar zoom em uma imagem
import ZoomableImageComponent from '../../objects/ZoomOutsideToggle.js';

export default class SimularCli extends Phaser.Scene {

    constructor() {
        // define a chave da cena para poder chamá-la com scene.start()
        super({ key: 'SimularCli' });
    }

    create() {

        // variável que guardará o cartão arrastável
        this.cartao = null;

        // controla se os botões de decisão já apareceram
        this.buttonsShown = false;

        // cria partes da cena
        this.criarCenario();
        this.criarUI();
        this.iniciarDialogo();

    }

    criarCenario() {
        // cria o cenário padrão (mesa, npc, etc)
        createBaseScene(this);

        // adiciona a maquininha na tela
        this.maquininha = this.add.image(115, 790, 'maquininha').setScale(0.09);
    }

    criarUI() {
        const { width, height } = this.scale;

        // adiciona a imagem da caixa de diálogo
        this.add.image(width * 0.625, 200, 'caixaDialogo').setScale(1.25);

    }

    iniciarDialogo() {

        // cria o sistema de diálogo
        this.blipEmo = new DialogueBox(this, 500, 150, 600, {
            velocidade: 40, // velocidade de escrita do texto
            som: 'blipEmo'  // som enquanto o texto aparece
        });

        // inicia o primeiro diálogo
        this.blipEmo.iniciar([
            "Agora vamos fazer um teste.",
            "Eu vou simular um cliente para você analisar.",
            "Imagine que estou no lugar dele."
        ], () => {

            // quando o diálogo termina, inicia a simulação do cliente
            this.simularDante();

        });
    }

    simularDante() {

        // falas do cliente Dante
        this.blipEmo.iniciar([
            "Olá meu nome é Dante",
            "Cara... a minha banda finalmente conseguiu uma gig legal...",
            "Só que eu não sei se devo gastar com isso agora",
            "Me de sua opinião, por favor.",
        ]);

        // após meio segundo cria o cartão do cliente
        this.time.delayedCall(500, () => {
            this.criarCartao();
        });

    }

    criarCartao() {

        // cria o cartão que o jogador pode arrastar
        this.cartao = new Draggable(this, 200, 650, 'cartao')
            .setScale(0.12)
            .setDepth(2);

        // gira o cartão 90 graus
        this.cartao.angle = 90;

        // controla se o quadro de dados já foi aberto
        this.quadroAberto = false;
    }

    showButtons() {

        // impede que os botões apareçam mais de uma vez
        if (this.buttonsShown) return;
        this.buttonsShown = true;

        const { width, height } = this.scale;

        // botão de resposta negativa
        this.buttonNoRed = this.add.image(width - 130, height - 100, 'buttonNoRed')
            .setScale(0)
            .setDepth(5);

        // botão de resposta positiva
        this.buttonYesGreen = this.add.image(width - 130, height - 400, 'buttonYesGreen')
            .setScale(0)
            .setDepth(5);

        // animação de entrada dos botões
        this.tweens.add({
            targets: [this.buttonNoRed, this.buttonYesGreen],
            scale: 0.7,
            duration: 300,
            ease: 'Back.Out'
        });

        // ação ao clicar no botão vermelho
        this.buttonNoRed.setInteractive().on('pointerdown', () => {
            this.scene.start('feedbackRuim');
        });

        // ação ao clicar no botão verde
        this.buttonYesGreen.setInteractive().on('pointerdown', () => {
            this.scene.start('feedbackBom');
        });
    }

    mostrarQuadroDados() {

        // cria o quadro com informações do cliente
        this.quadro = this.add.image(800, 650, 'quadroDados')
            .setScale(0.35)
            .setAlpha(0)

        // animação de aparecimento
        this.tweens.add({
            targets: this.quadro,
            alpha: 1,
            scale: 0.35,
            duration: 400,
            ease: 'Back.Out'
        });

        // adiciona sistema de zoom na imagem
        new ZoomableImageComponent(this, this.quadro, {
            zoomFactor: 1.5
        });

        // espera o jogador fechar o zoom
        this.events.once('zoomClosed', () => {

            if (this.blipEmo) {
                // espaço reservado caso queira usar diálogo depois
            }

            // mostra os botões de decisão
            this.showButtons();
        });

    }

    update() {

        // se o cartão ainda não existe, não faz nada
        if (!this.cartao) return;

        // calcula a distância entre o cartão e a maquininha
        const distancia = Phaser.Math.Distance.Between(
            this.cartao.x,
            this.cartao.y,
            this.maquininha.x,
            this.maquininha.y
        );

        // se o cartão estiver perto da maquininha
        if (!this.quadroAberto && distancia < 70) {

            // evita abrir o quadro mais de uma vez
            this.quadroAberto = true;

            // mostra os dados do cliente
            this.mostrarQuadroDados();

            // toca som da maquininha
            this.sound.play('bipMaquininha');

            // move o cartão automaticamente para a maquininha
            this.tweens.add({
                targets: this.cartao,
                x: this.maquininha.x,
                y: this.maquininha.y,
                duration: 200
            });

            // remove a seta de tutorial se existir
            if (this.seta) this.seta.destroy();

        }

    }
}