// Importa a caixa de dialogo responsavel por exibir textos com efeito de digitacao.
import DialogueBox from '../../objects/DialogueBox.js';

// Importa o objeto arrastavel usado para representar o cartao do cliente.
import Draggable from '../../objects/Draggable.js';

// Importa o helper que monta o cenario base compartilhado.
import { createBaseScene, createCelular, createUserProgressBar } from '../../utils/sceneHelpers.js';

// Importa o componente que abre o quadro de dados em zoom.
import ZoomableImageComponent from '../../objects/ZoomOutsideToggle.js';

// Importa o singleton que controla saldo, acertos, erros e resultado da decisao.
import GameState from '../../utils/GameState.js';

// Importa os dados externos dos NPCs para deixar a cena generica.
import NpcData from '../../utils/NpcData.js';

export default class SimularCli extends Phaser.Scene {
    // Construtor padrao da cena.
    constructor() {
        // Define a chave usada pelo Phaser para iniciar esta cena.
        super({ key: 'SimularCli' });
    }

    // Recebe os dados enviados por scene.start('SimularCli', data).
    // Se nenhum dado for informado, o caso "dante" sera usado como padrao.
    init(data = {}) {
        // Permite iniciar a cena com uma chave curta, como { npc: 'carlos' }.
        const npcKey = data.npc || data.npcId || 'dante';

        this.npcKey = npcKey;
        // Busca no arquivo externo um NPC correspondente a chave recebida.
        const npcPorChave = NpcData[npcKey];

        // Tambem aceita um objeto completo pronto, caso outra cena queira montar tudo dinamicamente.
        const npcPorObjeto = data.npcDados;

        // Define os dados finais da cena, priorizando:
        // 1. objeto recebido diretamente
        // 2. NPC encontrado pela chave
        // 3. fallback do Dante para nao quebrar o tutorial
        this.npcDados = npcPorObjeto || npcPorChave || NpcData.dante;

        // Garante compatibilidade com NPCs que ainda nao tenham configuracao visual propria.
        this.npcDados.spriteCliente = this.npcDados.spriteCliente || 'katianpc';
        this.npcDados.imagemDados = this.npcDados.imagemDados || 'quadroDados';
    }

    // Metodo chamado automaticamente pelo Phaser ao criar a cena.
    create() {
        // Guarda referencia do cartao arrastavel do cliente.
        this.cartao = null;

        // Evita mostrar os botoes mais de uma vez.
        this.buttonsShown = false;

        // Monta o cenario visual da fase.
        this.initializeState();

        this.criarCenario();

        // Cria elementos de interface fixos.
        this.criarUI();

        // Inicia a sequencia de dialogos iniciais.
        this.iniciarDialogo();
    }

    // Centraliza as propriedades mutaveis da cena.
    initializeState() {
        this.cartao = null;
        this.buttonsShown = false;
        this.quadroAberto = false;
        this.quadro = null;
        this.celular = null;
        this.decisionLocked = false;
    }

    // Cria os elementos fixos do cenario.
    // Cria o ambiente base da cena.
    criarCenario() {
        // Monta os elementos compartilhados do banco usando o sprite do NPC atual.
        createBaseScene(this, {
            spriteCliente: this.npcDados.spriteCliente,
            escalaNPC: this.npcDados.escalaNPC
        });

        // Adiciona a maquininha onde o jogador aproximara o cartao.
        this.maquininha = this.add.image(115, 790, 'maquininha').setScale(0.09);
    }

    // Cria elementos fixos da interface.
    criarUI() {
        // Pega as dimensoes da tela para posicionar a caixa de dialogo e o celular.
        const { width, height } = this.scale;

        // Renderiza a caixa grafica por tras do texto.
        this.add.image(width * 0.625, 200, 'caixaDialogo').setScale(1.25);

        this.barraProgresso = createUserProgressBar(this, {
            x: 28,
            y: 38,
            width: 46,
            height: 306,
            depth: 7
        });

        // Cria o celular via helper compartilhado.
        createCelular(this, {
            onCredito: () => this.onCelularCredito(),
            onDebito: () => this.onCelularDebito(),
            onJuros: () => this.onCelularJuros(),
            onPrePago: () => this.onCelularPrePago()
        });
    }

    // Inicia a primeira sequencia de falas do tutorial.
    iniciarDialogo() {
        // Instancia a caixa de dialogo com velocidade e som padrao.
        this.blipEmo = new DialogueBox(this, 500, 150, 600, {
            velocidade: 40,
            som: 'blipEmo'
        });

        // Usa os textos vindos do arquivo de dados do NPC.
        // Quando terminar, continua para o atendimento principal.
        this.blipEmo.iniciar(this.npcDados.intro, () => {
            this.iniciarAtendimento();
        });
    }

    // Metodo generico que substitui a antiga simulacao fixa do Dante.
    iniciarAtendimento() {
        // Envia ao GameState toda a configuracao dinamica deste caso.
        GameState.configurarDecisao(this.npcDados.configDecisao);

        // Exibe as falas principais do NPC carregado.
        this.blipEmo.iniciar(this.npcDados.falasNPC);

        // Aguarda um pequeno tempo para entao liberar o cartao.
        this.time.delayedCall(500, () => {
            this.criarCartao();
        });
    }

    // Cria o cartao que o jogador arrastara ate a maquininha.
    criarCartao() {
        // Instancia o objeto arrastavel.
        this.cartao = new Draggable(this, 200, 650, 'cartao')
            .setScale(0.12)
            .setDepth(2);

        if (this.cache.audio.exists('somCartao')) {
            this.sound.play('somCartao');
        }

        // Ajusta a rotacao para o visual esperado.
        this.cartao.angle = 90;

        // controla se o quadro de dados já foi aberto
        this.quadroAberto = false;
    }

    // Mostra os botoes de decisao quando o jogador ja viu os dados.
    showButtons() {
        // Protecao para nao duplicar botoes.
        if (this.buttonsShown) return;
        this.buttonsShown = true;

        // Recupera as dimensoes da tela para posicionar os botoes.
        const { width, height } = this.scale;

        // Cria o botao da resposta vermelha.
        this.buttonNoRed = this.add.image(width - 130, height - 100, 'buttonNoRed')
            .setScale(0)
            .setDepth(5);

        // Cria o botao da resposta verde.
        this.buttonYesGreen = this.add.image(width - 130, height - 400, 'buttonYesGreen')
            .setScale(0)
            .setDepth(5);

        // Faz a animacao de entrada dos dois botoes.
        this.tweens.add({
            targets: [this.buttonNoRed, this.buttonYesGreen],
            scale: 0.7,
            duration: 300,
            ease: 'Back.Out'
        });

        this.addButtonHover(this.buttonNoRed);
        this.addButtonHover(this.buttonYesGreen);

        // Quando o jogador clica no vermelho:
        // 1. registra a escolha no GameState
        // 2. o proprio GameState compara com opcaoCorreta
        // 3. a cena escolhe o feedback bom ou ruim com base no resultado
        this.buttonNoRed.setInteractive().on('pointerdown', () => {
            this.processarEscolha('red');
        });

        // Mesmo fluxo para o botao verde, mas registrando a opcao "green".
        this.buttonYesGreen.setInteractive().on('pointerdown', () => {
            this.processarEscolha('green');
        });
    }

    processarEscolha(opcaoSelecionada) {
        if (this.decisionLocked) {
            return;
        }

        if (this.cache.audio.exists('somBotoes')) {
            this.sound.play('somBotoes');
        }
        this.decisionLocked = true;

        if (this.buttonNoRed) {
            this.buttonNoRed.disableInteractive();
        }

        if (this.buttonYesGreen) {
            this.buttonYesGreen.disableInteractive();
        }

        const resultado = GameState.registrarEscolha(opcaoSelecionada);
        const proximaCena = resultado?.acertou ? 'FeedbackBom' : 'feedbackRuim';
        const dataCena = { npc: this.npcKey };

        if (!this.barraProgresso) {
            this.scene.start(proximaCena, dataCena);
            return;
        }

        this.barraProgresso.whenAnimationEnds(() => {
            this.scene.start(proximaCena, dataCena);
        });
    }

    // Cria um botao de decisao com a configuracao visual padrao da cena.
    createDecisionButton(x, y, key) {
        return this.add.image(x, y, key)
            .setScale(0)
            .setDepth(5);
    }

    // Adiciona feedback visual aos botoes de decisao.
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

    // Callbacks reservados para futuras reacoes especificas de cada app.
    onCelularCredito() { }

    onCelularDebito() { }

    onCelularJuros() { }

    onCelularPrePago() { }

    // Exibe o quadro com os dados e libera o fluxo final apos o zoom.
    mostrarQuadroDados() {
        const escala = this.npcDados.escalaQuadro || 0.22;
        // Cria o quadro inicialmente invisivel usando a imagem configurada para este NPC.
        this.quadro = this.add.image(800, 650, this.npcDados.imagemDados)
            .setScale(escala)
            .setDepth(10) // Valor alto para garantir que apareça sobre a mesa
            .setAlpha(0);

        // Anima a aparicao do quadro.
        this.tweens.add({
            targets: this.quadro,
            alpha: 1,
            scale: escala,
            duration: 400,
            ease: 'Back.Out'
        });

        // Ativa o sistema de zoom para o jogador inspecionar o conteudo.
        new ZoomableImageComponent(this, this.quadro, {
            zoomFactor: 1.5
        });

        // Quando o zoom for fechado, os botoes de decisao aparecem.
        this.events.once('zoomClosed', () => {
            this.showButtons();
        });
    }

    // Update executa a cada frame e monitora a distancia do cartao ate a maquininha.
    update() {
        // Se o cartao ainda nao foi criado, nao ha nada para atualizar.
        if (!this.cartao) return;

        // Calcula a distancia entre o cartao e a maquininha.
        const distancia = Phaser.Math.Distance.Between(
            this.cartao.x,
            this.cartao.y,
            this.maquininha.x,
            this.maquininha.y
        );

        // Quando o cartao chega perto o bastante:
        // 1. abre o quadro de dados
        // 2. toca o som da maquininha
        // 3. encaixa o cartao visualmente
        if (!this.quadroAberto && distancia < 70) {
            // Marca o quadro como ja aberto para nao repetir o fluxo.
            this.quadroAberto = true;

            // Exibe os dados do cliente.
            this.mostrarQuadroDados();

            // toca som da maquininha
            const disableAudio =
                typeof window !== 'undefined' && window.__SLAM_DISABLE_AUDIO__ === true;
            if (!disableAudio && this.cache.audio.exists('bipMaquininha')) {
                this.sound.play('bipMaquininha');
            }

            // move o cartão automaticamente para a maquininha
            this.tweens.add({
                targets: this.cartao,
                x: this.maquininha.x,
                y: this.maquininha.y,
                duration: 200
            });

            // Remove a seta de tutorial, caso exista na cena.
            if (this.seta) this.seta.destroy();
        }
    }
}
