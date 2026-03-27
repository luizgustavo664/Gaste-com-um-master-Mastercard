export default class TelaDicas extends Phaser.Scene {
    constructor() {
        super({ key: 'TelaDicas' });
        // Guarda qual dica esta ativa e armazena os botoes criados na cena.
        this.selectedTipKey = null;
        this.tipButtons = [];
    }

    preload() {
        // Carrega o fundo apenas se ele ainda nao estiver disponivel em memoria.
        if (!this.textures.exists('fundo')) {
            this.load.image('fundo', 'assets/images/ui/telaInicialSemMenu.jpeg');
        }

        // Reune os assets dos botoes e das imagens mostradas no painel de dicas.
        const assetsTelaDicas = [
            ['botaoDicaCelular', 'assets/images/ui/botao-celular.png'],
            ['botaoDicaLupa', 'assets/images/ui/botao-lupa.png'],
            ['botaoDicaAprovarReprovar', 'assets/images/ui/botao-aprovar-reprovar.png'],
            ['botaoDicaArraste', 'assets/images/ui/botao-arraste.png'],
            ['botaoDicaZoom', 'assets/images/ui/botao-zoom.png'],
            ['mecCelular', 'assets/images/dicas/mec-celular.png'],
            ['mecLupa', 'assets/images/dicas/mec-lupa.png'],
            ['mecAprovarReprovar', 'assets/images/dicas/mec-aprovar-reprovar.png'],
            ['mecArraste', 'assets/images/dicas/mec-arraste.png'],
            ['mecZoom', 'assets/images/dicas/mec-zoom.png']
        ];

        // Evita recarregar texturas ja existentes quando a cena for aberta de novo.
        assetsTelaDicas.forEach(([key, path]) => {
            if (!this.textures.exists(key)) {
                this.load.image(key, path);
            }
        });
    }

    create() {
        const { width, height } = this.scale;

        // Monta o fundo da tela e o quadro onde a dica selecionada sera exibida.
        this.add.image(width / 2, height / 2, 'fundo').setDepth(0);

        this.add.rectangle(885, height / 2, 740, 450, 0x1d0f07, 0.45)
            .setStrokeStyle(4, 0xffc774, 0.9)
            .setDepth(1);

        // Define a imagem inicial mostrada no painel de preview.
        this.previewImage = this.add.image(885, height / 2, 'mecCelular')
            .setDepth(2);

        this.ajustarPreview(700, 394);

        // Liga cada botao lateral a imagem que deve aparecer no preview.
        const dicas = [
            { buttonKey: 'botaoDicaCelular', previewKey: 'mecCelular' },
            { buttonKey: 'botaoDicaLupa', previewKey: 'mecLupa' },
            { buttonKey: 'botaoDicaAprovarReprovar', previewKey: 'mecAprovarReprovar' },
            { buttonKey: 'botaoDicaArraste', previewKey: 'mecArraste' },
            { buttonKey: 'botaoDicaZoom', previewKey: 'mecZoom' }
        ];

        // Cria os botoes em coluna e guarda as referencias para atualizar o destaque.
        dicas.forEach((dica, index) => {
            const botao = this.criarBotaoDica({
                x: 225,
                y: 150 + (index * 118),
                buttonKey: dica.buttonKey,
                previewKey: dica.previewKey
            });

            this.tipButtons.push(botao);
        });

        // Configura o botao de voltar com feedback visual de hover.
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

        this.buttonBack.on('pointerover', () => {
            this.iniciarTweenHover(this.buttonBack, this.buttonBack.baseScale * 1.06);
        });

        this.buttonBack.on('pointerout', () => {
            this.restaurarEscala(this.buttonBack);
        });

        this.buttonBack.on('pointerdown', () => {
            this.restaurarEscala(this.buttonBack);
            this.scene.start('MenuInicial');
        });

        // Deixa a primeira dica selecionada assim que a tela aparece.
        this.selecionarDica('mecCelular');
    }

    criarBotaoDica({ x, y, buttonKey, previewKey }) {
        // Cria um botao interativo que representa uma dica especifica.
        const botao = this.add.image(x, y, buttonKey)
            .setScale(0.31)
            .setDepth(3)
            .setAlpha(0.88)
            .setInteractive({
                useHandCursor: true,
                pixelPerfect: true,
                alphaTolerance: 1
            });

        botao.baseScale = 0.31;
        botao.previewKey = previewKey;

        // No hover, o botao pulsa; se ja estiver selecionado, o destaque fica maior.
        botao.on('pointerover', () => {
            const hoverScale = this.selectedTipKey === previewKey
                ? botao.baseScale * 1.10
                : botao.baseScale * 1.06;

            this.iniciarTweenHover(botao, hoverScale);
        });

        // Ao sair do hover, o botao volta para o estado normal ou selecionado.
        botao.on('pointerout', () => {
            this.restaurarBotaoDica(botao);
        });

        // Ao clicar, troca a dica exibida no painel principal.
        botao.on('pointerdown', () => {
            this.selecionarDica(previewKey);
        });

        return botao;
    }

    selecionarDica(previewKey) {
        // Atualiza a textura do preview e sincroniza o visual de todos os botoes.
        this.selectedTipKey = previewKey;
        this.previewImage.setTexture(previewKey);
        this.ajustarPreview(700, 394);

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
        // Redimensiona a imagem mantendo a proporcao para caber no quadro.
        this.previewImage.setScale(1);

        const scale = Math.min(
            maxWidth / this.previewImage.width,
            maxHeight / this.previewImage.height
        );

        this.previewImage.setScale(scale);
    }

    iniciarTweenHover(botao, hoverScale) {
        // Garante que exista apenas uma animacao de hover ativa por botao.
        if (botao.hoverTween) {
            botao.hoverTween.stop();
        }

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
        // Para a animacao e restaura o destaque de acordo com a selecao atual.
        if (botao.hoverTween) {
            botao.hoverTween.stop();
            botao.hoverTween = null;
        }

        const isSelected = this.selectedTipKey === botao.previewKey;
        botao.setScale(botao.baseScale * (isSelected ? 1.05 : 1));
        botao.setAlpha(isSelected ? 1 : 0.88);
    }

    restaurarEscala(botao) {
        // Remove o efeito de hover de botoes que nao precisam de estado selecionado.
        if (botao.hoverTween) {
            botao.hoverTween.stop();
            botao.hoverTween = null;
        }

        botao.setScale(botao.baseScale);
    }
}
