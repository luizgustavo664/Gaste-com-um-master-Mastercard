export default class TelaDicas extends Phaser.Scene {
    constructor() {
        super({ key: 'TelaDicas' }); // Define a chave da cena
        this.selectedTipKey = null; // Dica atualmente selecionada
        this.tipButtons = []; // Lista de botões de dicas
        this.returnSceneKey = 'MenuInicial'; // Cena de retorno padrão
    }

    init(data = {}) {
        // Reinicializa estado ao entrar na cena
        this.selectedTipKey = null;
        this.tipButtons = [];
        this.returnSceneKey = data.returnSceneKey || 'MenuInicial'; // Permite voltar para outra cena
    }

    preload() {
        // Garante que o fundo está carregado
        if (!this.textures.exists('fundo')) {
            this.load.image('fundo', 'assets/images/ui/imagemFundoMenu.png');
        }

        // Lista de botões e imagens de preview das dicas
        const assetsTelaDicas = [
            ['botaoDicaCelular', 'assets/images/ui/botaoCelular.png'],
            ['botaoDicaLupa', 'assets/images/ui/botaoLupa.png'],
            ['botaoDicaAprovarReprovar', 'assets/images/ui/botaoAprovarReprovar.png'],
            ['botaoDicaArraste', 'assets/images/ui/botaoArraste.png'],
            ['botaoDicaZoom', 'assets/images/ui/botaoZoom.png'],
            ['mecCelular', 'assets/images/dicas/mecCelular.png'],
            ['mecLupa', 'assets/images/dicas/mecLupa.png'],
            ['mecAprovarReprovar', 'assets/images/dicas/mecAprovarReprovar.png'],
            ['mecArraste', 'assets/images/dicas/mecArraste.png'],
            ['mecZoom', 'assets/images/dicas/mecZoom.png']
        ];

        // Carrega apenas se ainda não estiver no cache
        assetsTelaDicas.forEach(([key, path]) => {
            if (!this.textures.exists(key)) {
                this.load.image(key, path);
            }
        });
    }

    create() {
        const { width, height } = this.scale;
        this.transitionLocked = false; // Evita múltiplos cliques de transição

        // Fundo da tela
        this.add.image(width / 2, height / 2, 'fundo').setDepth(0);

        // Área de preview (retângulo decorativo)
        this.add.rectangle(885, height / 2, 740, 450, 0x1d0f07, 0.45)
            .setStrokeStyle(4, 0xffc774, 0.9)
            .setDepth(1);

        // Imagem de preview inicial
        this.previewImage = this.add.image(885, height / 2, 'mecCelular')
            .setDepth(2);

        this.ajustarPreview(700, 394); // Ajusta tamanho da imagem

        // Lista de dicas (botão + imagem correspondente)
        const dicas = [
            { buttonKey: 'botaoDicaCelular', previewKey: 'mecCelular' },
            { buttonKey: 'botaoDicaLupa', previewKey: 'mecLupa' },
            { buttonKey: 'botaoDicaAprovarReprovar', previewKey: 'mecAprovarReprovar' },
            { buttonKey: 'botaoDicaArraste', previewKey: 'mecArraste' },
            { buttonKey: 'botaoDicaZoom', previewKey: 'mecZoom' }
        ];

        // Cria botões de dicas em coluna
        dicas.forEach((dica, index) => {
            const botao = this.criarBotaoDica({
                x: 225,
                y: 150 + (index * 118),
                buttonKey: dica.buttonKey,
                previewKey: dica.previewKey
            });

            this.tipButtons.push(botao);
        });

        // Botão de voltar
        this.buttonBack = this.add.image(width - 32, 28, 'buttonBack')
            .setOrigin(1, 0)
            .setScale(0.13)
            .setDepth(4)
            .setInteractive({
                useHandCursor: true,
                pixelPerfect: true,
                alphaTolerance: 1
            });

        this.buttonBack.baseScale = 0.13;

        // Hover do botão voltar
        this.buttonBack.on('pointerover', () => {
            this.iniciarTweenHover(this.buttonBack, this.buttonBack.baseScale * 1.06);
        });

        this.buttonBack.on('pointerout', () => {
            this.restaurarEscala(this.buttonBack);
        });

        // Clique para retornar
        this.buttonBack.on('pointerdown', () => {
            if (this.transitionLocked) return; // evita spam
            this.transitionLocked = true;

            this.restaurarEscala(this.buttonBack);

            if (this.cache.audio.exists('somBotoes')) {
                this.sound.play('somBotoes');
            }

            this.scene.start(this.returnSceneKey);
        });

        // Seleciona dica inicial
        this.selecionarDica('mecCelular');
    }

    criarBotaoDica({ x, y, buttonKey, previewKey }) {
        // Cria botão de dica
        const botao = this.add.image(x, y, buttonKey)
            .setScale(0.31)
            .setDepth(3)
            .setAlpha(0.88)
            .setInteractive({
                useHandCursor: true,
                pixelPerfect: true,
                alphaTolerance: 1
            });

        botao.baseScale = 0.31; // escala padrão
        botao.previewKey = previewKey; // imagem associada

        // Hover com variação dependendo se está selecionado
        botao.on('pointerover', () => {
            const hoverScale = this.selectedTipKey === previewKey
                ? botao.baseScale * 1.10
                : botao.baseScale * 1.06;

            this.iniciarTweenHover(botao, hoverScale);
        });

        // Sai do hover
        botao.on('pointerout', () => {
            this.restaurarBotaoDica(botao);
        });

        // Seleciona a dica ao clicar
        botao.on('pointerdown', () => {
            if (this.cache.audio.exists('somBotoes')) {
                this.sound.play('somBotoes');
            }
            this.selecionarDica(previewKey);
        });

        return botao;
    }

    selecionarDica(previewKey) {
        this.selectedTipKey = previewKey;

        // Atualiza imagem principal
        this.previewImage.setTexture(previewKey);
        this.ajustarPreview(700, 394);

        // Atualiza estado visual dos botões
        this.tipButtons.forEach((botao) => {
            if (botao.hoverTween) {
                botao.hoverTween.stop();
                botao.hoverTween = null;
            }

            const isSelected = botao.previewKey === previewKey;

            botao.setScale(botao.baseScale * (isSelected ? 1.05 : 1));
            botao.setAlpha(isSelected ? 1 : 0.88);
        });
    }

    ajustarPreview(maxWidth, maxHeight) {
        // Reset escala antes de recalcular
        this.previewImage.setScale(1);

        // Calcula escala proporcional (mantém aspect ratio)
        const scale = Math.min(
            maxWidth / this.previewImage.width,
            maxHeight / this.previewImage.height
        );

        this.previewImage.setScale(scale);
    }

    iniciarTweenHover(botao, hoverScale) {
        // Evita múltiplos tweens simultâneos
        if (botao.hoverTween) {
            botao.hoverTween.stop();
        }

        // Animação de pulsar
        botao.hoverTween = this.tweens.add({
            targets: botao,
            scaleX: hoverScale,
            scaleY: hoverScale,
            duration: 180,
            yoyo: true,
            repeat: -1
        });
    }

    restaurarBotaoDica(botao) {
        // Para animação
        if (botao.hoverTween) {
            botao.hoverTween.stop();
            botao.hoverTween = null;
        }

        // Restaura estado dependendo se está selecionado
        const isSelected = this.selectedTipKey === botao.previewKey;

        botao.setScale(botao.baseScale * (isSelected ? 1.05 : 1));
        botao.setAlpha(isSelected ? 1 : 0.88);
    }

    restaurarEscala(botao) {
        // Para animação de hover
        if (botao.hoverTween) {
            botao.hoverTween.stop();
            botao.hoverTween = null;
        }

        // Restaura escala padrão
        botao.setScale(botao.baseScale);
    }
}