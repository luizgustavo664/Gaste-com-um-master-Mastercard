import DialogueBox from '../../objects/DialogueBox.js';
import Draggable from '../../objects/Draggable.js';
import { createBaseScene, createUserProgressBar } from '../../utils/sceneHelpers.js';
import ZoomableImageComponent from '../../objects/ZoomOutsideToggle.js';
import Celular from '../../objects/celular.js';
import NpcData from '../../utils/NpcData.js';

// Tutorial: ensina o jogador a arrastar o cartao ate a maquininha, abrir/fechar o zoom
// dos dados do cliente e, por fim, escolher aprovar (verde) ou rejeitar (vermelho).
export default class EmoBotoesTutorial extends Phaser.Scene {
    constructor() {
        super({ key: 'EmoBotoesTutorial' });
    }

    init(data = {}) {
        const npcKey = data.npc || data.npcId || 'dante';
        this.npcKey = npcKey;

        const npcPorChave = NpcData[npcKey];
        const npcPorObjeto = data.npcDados;
        this.npcDados = npcPorObjeto || npcPorChave || NpcData.katia || NpcData.dante;

        // Defaults para manter compatibilidade com NPCs incompletos.
        this.npcDados.spriteCliente = this.npcDados.spriteCliente || 'katianpc';
        this.npcDados.imagemDados = this.npcDados.imagemDados || 'quadroDados';
        this.npcDados.escalaNPC = this.npcDados.escalaNPC || 4.0;
    }

    preload() {
        // Assets comuns carregados em Boot.js.
        // Esta cena só usa assets já disponíveis no cache.
        if (!this.textures.exists('katianpc')) {
            this.load.image('katianpc', 'assets/images/npcs/katiaNpc.png');
        }

    }

    create() {
        this.cartao = null;
        this.buttonsShown = false;
        this.seta = null;
        this.quadro = null;
        this.quadroAberto = false;

        this.criarCenario();
        this.criarUI();
        this.iniciarDialogo();

    }

    criarCenario() {
        createBaseScene(this, {
            spriteCliente: this.npcDados.spriteCliente,
            escalaNPC: this.npcDados.escalaNPC
        });
        this.maquininha = this.add.image(115, 790, 'maquininha').setScale(0.09);
    }

    criarUI() {
        const { width, height } = this.scale;
        this.add.image(width * 0.625, 200, 'caixaDialogo').setScale(1.25);

        this.barraProgresso = createUserProgressBar(this, {
            x: 28,
            y: 38,
            width: 46,
            height: 306,
            depth: 7
        });

        this.celular = new Celular(this, width * 0.39, height - 250, {
            playSpawnSoundOnCreate: false
        }).setAlpha(0);
    }

    iniciarDialogo() {
        this.blipEmo = new DialogueBox(this, 500, 150, 600, {
            velocidade: 40,
            som: 'blipEmo'
        });

        this.blipEmo.iniciar([
            'Para começar dê uma olhada na sua mesa de trabalho, aqui é onde tudo acontece.',
            'Quando um cliente chegar, ele vai apresentar o pedido dele.',
            'Você deve analisar os documentos e verificar se tudo está correto.',
            'Para isso pegue o cartão dele e encoste na maquininha.'
        ], () => {
            this.criarCartao();

            this.blipEmo.iniciar([
                'Arraste o cartão até a maquininha para analisar os dados, após isso clique sobre os dados do cliente para ter uma melhor visualização.'
            ]);
        });
    }

    explicarMecanica() {
        this.blipEmo.iniciar([
            'Antes de aprovar qualquer coisa, confira se os dados estao corretos.',
            'Compare as informacoes e veja se nao ha inconsistencias.',
            'Se estiver tudo certo, pressione o botao verde para aprovar.',
            'Se encontrar algum problema, pressione o botao vermelho para rejeitar.',
            'Selecione qualquer um dos botoes para continuar, nao se preocupe, isso e so um tutorial!',
            'Se tiver qualquer duvida, pode usar o celular para entender como funcionam os difentes tipos de cartões.'
        ], () => {
            this.celular.playSpawnSound();
            this.showButtons();
            this.tweens.add({
                targets: this.celular,
                alpha: 1,
                scale: 1.1,
                duration: 500,
                ease: 'Back.Out',
            });
        });
    }

    criarCartao() {
        const setaKey = this.textures.exists('seta') ? 'seta' : null;

        if (!setaKey) {
            // Se a seta falhar no Pages, o tutorial ainda funciona sem ela.
            this.seta = null;
        } else {
            this.seta = this.add.image(145, 675, setaKey)
                .setScale(0.05)
                .setDepth(1);
        }

        if (this.seta) {
            this.tweens.add({
                targets: this.seta,
                scale: 0.06,
                duration: 500,
                ease: 'Sine.easeInOut',
                yoyo: true,
                repeat: -1
            });
        }

        this.cartao = new Draggable(this, 200, 650, 'cartao')
            .setScale(0.12)
            .setDepth(2);

        if (this.cache.audio.exists('somCartao')) {
            this.sound.play('somCartao');
        }

        this.cartao.angle = 90;
        this.quadroAberto = false;
    }

    showButtons() {
        if (this.buttonsShown) return;
        this.buttonsShown = true;

        const { width, height } = this.scale;

        this.buttonNoRed = this.add.image(width - 130, height - 100, 'buttonNoRed')
            .setScale(0)
            .setDepth(5);

        this.buttonYesGreen = this.add.image(width - 130, height - 400, 'buttonYesGreen')
            .setScale(0)
            .setDepth(5);

        this.tweens.add({
            targets: [this.buttonNoRed, this.buttonYesGreen],
            scale: 0.7,
            duration: 300,
            ease: 'Back.Out'
        });

        this.addButtonHover(this.buttonNoRed);
        this.addButtonHover(this.buttonYesGreen);

        this.buttonNoRed.setInteractive().on('pointerdown', () => {
            this.scene.start('SimularCli', { npc: this.npcKey });
        });

        this.buttonYesGreen.setInteractive().on('pointerdown', () => {
            this.scene.start('SimularCli', { npc: this.npcKey });
        });
    }

    addButtonHover(button) {
        button.on('pointerover', () => {
            this.tweens.killTweensOf(button);
            this.tweens.add({
                targets: button,
                scale: 0.76,
                duration: 120,
                ease: 'Sine.easeOut'
            });
        });

        button.on('pointerout', () => {
            this.tweens.killTweensOf(button);
            this.tweens.add({
                targets: button,
                scale: 0.7,
                duration: 120,
                ease: 'Sine.easeOut'
            });
        });
    }

    mostrarQuadroDados() {
        const escala = this.npcDados.escalaQuadro || 0.35;
        this.quadro = this.add.image(800, 650, this.npcDados.imagemDados)
            .setScale(escala)
            .setAlpha(0);

        this.tweens.add({
            targets: this.quadro,
            alpha: 1,
            scale: escala,
            duration: 400,
            ease: 'Back.Out'
        });

        new ZoomableImageComponent(this, this.quadro, {
            zoomFactor: 1.5
        });

        this.events.once('zoomClosed', () => {
            this.blipEmo.advance();
            this.explicarMecanica();
        });
    }

    update() {
        if (!this.cartao) return;
        if (this.quadroAberto) return;

        const distanciaCartaoMaquininha = Phaser.Math.Distance.Between(
            this.cartao.x,
            this.cartao.y,
            this.maquininha.x,
            this.maquininha.y
        );

        if (distanciaCartaoMaquininha < 70) {
            this.mostrarQuadroDados();
            this.quadroAberto = true;

            const disableAudio =
                typeof window !== 'undefined' && window.__SLAM_DISABLE_AUDIO__ === true;
            if (!disableAudio && this.cache.audio.exists('bipMaquininha')) {
                this.sound.play('bipMaquininha');
            }

            this.tweens.add({
                targets: this.cartao,
                x: this.maquininha.x,
                y: this.maquininha.y,
                duration: 200
            });

            if (this.seta) this.seta.destroy();
        }
    }
}
