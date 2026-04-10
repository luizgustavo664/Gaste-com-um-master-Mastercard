import DialogueBox from '../../objects/DialogueBox.js'; // Componente de caixa de diálogo com texto animado
import Draggable from '../../objects/Draggable.js'; // Objeto arrastável (drag and drop)
import { createBaseScene, createUserProgressBar } from '../../utils/sceneHelpers.js'; // Helpers para cenário base e UI
import ZoomableImageComponent from '../../objects/ZoomOutsideToggle.js'; // Permite zoom em imagens
import Celular from '../../objects/celular.js'; // Componente do celular (tutorial/ajuda)
import NpcData from '../../utils/NpcData.js'; // Dados dos NPCs

// Tela de feedback positivo exibida após o jogador concluir com sucesso.
export default class FeedbackBom extends Phaser.Scene {
    constructor() {
        super({ key: 'FeedbackBom' }); // Define a chave correta da cena
    }

    init(data = {}) {
        // Define qual NPC será usado (com fallback)
        const npcKey = data.npc || data.npcId || 'dante';
        this.npcKey = npcKey;

        // Busca dados do NPC por chave ou objeto direto
        const npcPorChave = NpcData[npcKey];
        const npcPorObjeto = data.npcDados;
        this.npcDados = npcPorObjeto || npcPorChave || NpcData.katia || NpcData.dante;

        // Valores padrão para evitar erros com NPCs incompletos
        this.npcDados.spriteCliente = this.npcDados.spriteCliente || 'katianpc';
        this.npcDados.imagemDados = this.npcDados.imagemDados || 'quadroDados';
        this.npcDados.escalaNPC = this.npcDados.escalaNPC || 4.0;
    }

    preload() {
        // Garante que o sprite do NPC exista no cache
        if (!this.textures.exists('katianpc')) {
            this.load.image('katianpc', 'assets/images/npcs/katiaNpc.png');
        }
    }

    create() {
        // Inicialização de variáveis de estado
        this.cartao = null; // cartão arrastável
        this.buttonsShown = false; // controle de exibição dos botões
        this.seta = null; // seta indicativa
        this.quadro = null; // quadro de dados do cliente
        this.quadroAberto = false; // controle para evitar abrir múltiplas vezes

        this.criarCenario(); // cria fundo e NPC
        this.criarUI(); // cria elementos de interface
        this.iniciarDialogo(); // inicia tutorial
    }

    criarCenario() {
        // Cria cenário base com NPC
        createBaseScene(this, {
            spriteCliente: this.npcDados.spriteCliente,
            escalaNPC: this.npcDados.escalaNPC
        });

        // Adiciona a maquininha na tela
        this.maquininha = this.add.image(115, 790, 'maquininha').setScale(0.09);
    }

    criarUI() {
        const { width, height } = this.scale;

        // Caixa de diálogo visual
        this.add.image(width * 0.625, 200, 'caixaDialogo').setScale(1.25);

        // Barra de progresso do usuário
        this.barraProgresso = createUserProgressBar(this, {
            x: 28,
            y: 38,
            width: 46,
            height: 306,
            depth: 7
        });

        // Celular (começa invisível)
        this.celular = new Celular(this, width * 0.39, height - 250, {
            playSpawnSoundOnCreate: false
        }).setAlpha(0);
    }

    iniciarDialogo() {
        // Cria caixa de diálogo com som e velocidade
        this.blipEmo = new DialogueBox(this, 500, 150, 600, {
            velocidade: 40,
            som: 'blipEmo'
        });

        // Primeira sequência de falas
        this.blipEmo.iniciar([
            'Para começar dê uma olhada na sua mesa de trabalho, aqui é onde tudo acontece.',
            'Quando um cliente chegar, ele vai apresentar o pedido dele.',
            'Você deve analisar os documentos e verificar se tudo está correto.',
            'Para isso pegue o cartão dele e encoste na maquininha.'
        ], () => {
            this.criarCartao(); // libera interação

            // Segunda instrução após aparecer o cartão
            this.blipEmo.iniciar([
                'Arraste o cartão até a maquininha para analisar os dados, após isso clique sobre os dados do cliente para ter uma melhor visualização.'
            ]);
        });
    }

    explicarMecanica() {
        // Explicação final do tutorial
        this.blipEmo.iniciar([
            'Antes de aprovar qualquer coisa, confira se os dados estao corretos.',
            'Compare as informacoes e veja se nao ha inconsistencias.',
            'Se estiver tudo certo, pressione o botao verde para aprovar.',
            'Se encontrar algum problema, pressione o botao vermelho para rejeitar.',
            'Selecione qualquer um dos botoes para continuar, nao se preocupe, isso e so um tutorial!',
            'Se tiver qualquer duvida, pode usar o celular para entender como funcionam os difentes tipos de cartões.'
        ], () => {
            // Mostra celular com animação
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
        // Verifica se existe textura da seta
        const setaKey = this.textures.exists('seta') ? 'seta' : null;

        if (!setaKey) {
            this.seta = null; // fallback se não carregar
        } else {
            // Cria seta indicando ação
            this.seta = this.add.image(145, 675, setaKey)
                .setScale(0.05)
                .setDepth(1);
        }

        // Animação de pulsar da seta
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

        // Cria cartão arrastável
        this.cartao = new Draggable(this, 200, 650, 'cartao')
            .setScale(0.12)
            .setDepth(2);

        // Som ao aparecer o cartão
        if (this.cache.audio.exists('somCartao')) {
            this.sound.play('somCartao');
        }

        this.cartao.angle = 90; // rotação inicial
        this.quadroAberto = false;
    }

    showButtons() {
        if (this.buttonsShown) return; // evita duplicação
        this.buttonsShown = true;

        const { width, height } = this.scale;

        // Botão vermelho (rejeitar)
        this.buttonNoRed = this.add.image(width - 130, height - 100, 'buttonNoRed')
            .setScale(0)
            .setDepth(5);

        // Botão verde (aprovar)
        this.buttonYesGreen = this.add.image(width - 130, height - 400, 'buttonYesGreen')
            .setScale(0)
            .setDepth(5);

        // Animação de entrada dos botões
        this.tweens.add({
            targets: [this.buttonNoRed, this.buttonYesGreen],
            scale: 0.7,
            duration: 300,
            ease: 'Back.Out'
        });

        // Hover interativo
        this.addButtonHover(this.buttonNoRed);
        this.addButtonHover(this.buttonYesGreen);

        // Ambos seguem para próxima cena (tutorial não penaliza)
        this.buttonNoRed.setInteractive().on('pointerdown', () => {
            this.scene.start('SimularCli', { npc: this.npcKey });
        });

        this.buttonYesGreen.setInteractive().on('pointerdown', () => {
            this.scene.start('SimularCli', { npc: this.npcKey });
        });
    }

    addButtonHover(button) {
        // Aumenta levemente ao passar o mouse
        button.on('pointerover', () => {
            this.tweens.killTweensOf(button);
            this.tweens.add({
                targets: button,
                scale: 0.76,
                duration: 120,
                ease: 'Sine.easeOut'
            });
        });

        // Retorna ao tamanho padrão ao sair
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
        // Cria imagem com dados do cliente
        const escala = this.npcDados.escalaQuadro || 0.35;
        this.quadro = this.add.image(800, 650, this.npcDados.imagemDados)
            .setScale(escala)
            .setAlpha(0);

        // Fade-in do quadro
        this.tweens.add({
            targets: this.quadro,
            alpha: 1,
            scale: escala,
            duration: 400,
            ease: 'Back.Out'
        });

        // Ativa funcionalidade de zoom
        new ZoomableImageComponent(this, this.quadro, {
            zoomFactor: 1.5
        });

        // Após fechar zoom, continua tutorial
        this.events.once('zoomClosed', () => {
            this.blipEmo.advance();
            this.explicarMecanica();
        });
    }

    update() {
        if (!this.cartao) return; // só roda se houver cartão
        if (this.quadroAberto) return; // evita repetição

        // Calcula distância entre cartão e maquininha
        const distanciaCartaoMaquininha = Phaser.Math.Distance.Between(
            this.cartao.x,
            this.cartao.y,
            this.maquininha.x,
            this.maquininha.y
        );

        // Se estiver próximo o suficiente
        if (distanciaCartaoMaquininha < 70) {
            this.mostrarQuadroDados(); // abre dados
            this.quadroAberto = true;

            // Verifica se áudio está permitido
            const disableAudio =
                typeof window !== 'undefined' && window.__SLAM_DISABLE_AUDIO__ === true;

            // Toca som da maquininha
            if (!disableAudio && this.cache.audio.exists('bipMaquininha')) {
                this.sound.play('bipMaquininha');
            }

            // Move cartão automaticamente até a maquininha
            this.tweens.add({
                targets: this.cartao,
                x: this.maquininha.x,
                y: this.maquininha.y,
                duration: 200
            });

            // Remove seta indicativa
            if (this.seta) this.seta.destroy();
        }
    }
}