// Configuracoes visuais e de animacao usadas pelo componente do celular.
const phoneConfig = {
    baseScale: 0.55,
    hoverScale: 0.6,
    zoomScale: 2.25,
    buttonScale: 0.12,
    buttonAlphaDisabled: 0.45,
    buttonHoverMultiplier: 1.08,
    buttonPressMultiplier: 0.92,
    buttonHoverAlpha: 0.7,
    infoBaseScale: 0.8,
    infoOpenScale: 1.08,
    typingSpeed: 25
};

// Configura o tamanho do painel e das colunas de texto.
const infoPanelConfig = {
    width: 520,
    height: 470,
    firstColumnX: -220,
    secondColumnX: 40,
    textY: -170,
    columnWrapWidth: 190
};

// Bloco legado mantido apenas por seguranca durante os ajustes de codificacao.
const textoLivroLegado = {
    credito: `• Crédito é dinheiro
emprestado por bancos
ou financeiras para
antecipar consumo, com
pagamento futuro e
juros;
• Inclui cartão de crédito,
empréstimos,
financiamentos e cheque
especial;

• Antes de conceder, a
instituição avalia o risco
e envolve termos como
credor, devedor, juros e
limite.`,
    debito: `• Débito é um pagamento
à vista, com desconto
imediato do saldo da
conta bancária;

• Não há juros ou
parcelamento, sendo
necessário ter saldo
disponível;

• É mais seguro e ajuda
no controle financeiro,
envolvendo termos como
saída imediata, limite
de saldo e
contabilidade.`,
    juros: `• Juros são valores
cobrados pelo uso de
dinheiro emprestado ou
pelo atraso no pagamento
de uma dívida;

• Estão presentes em
compras parceladas,
financiamentos e no uso
do cartão de crédito;

• Podem aumentar o
valor final pago,
dependendo da taxa e
do tempo;

• Exigem atenção no
controle financeiro para
evitar o endividamento.`,
    prePago: `• Pré-pago é um tipo
de cartão em que é
necessário colocar
dinheiro antes de usar;

• Só é possível gastar o
valor que foi carregado,
sem risco de dívida;

• Não possui juros, pois
utiliza apenas o saldo
disponível;

• Pode ser utilizado em
compras online e
presenciais, funcionando
de forma semelhante a
um cartão de crédito,
porém limitado ao saldo
disponível.`
};

// Textos educativos usados atualmente pelos aplicativos.
const textosApp = {
    credito: `• Crédito é dinheiro
emprestado por bancos
ou financeiras para
antecipar consumo, com
pagamento futuro e
juros;
• Inclui cartão de crédito,
empréstimos,
financiamentos e cheque
especial;

• Antes de conceder, a
instituição avalia o risco
e envolve termos como
credor, devedor, juros e
limite.`,
    debito: `• Débito é um pagamento
à vista, com desconto
imediato do saldo da
conta bancária;

• Não há juros ou
parcelamento, sendo
necessário ter saldo
disponível;

• É mais seguro e ajuda
no controle financeiro,
envolvendo termos como
saída imediata, limite
de saldo e
contabilidade.`,
    juros: `• Juros são valores
cobrados pelo uso do
dinheiro ao longo do
tempo;

• Quando você pega
dinheiro emprestado ou
atrasa um pagamento,
normalmente precisa
pagar um valor extra
por isso.`,
    prePago: `• Pré-pago é um tipo
de cartão em que é
necessário colocar
dinheiro antes de usar;

• Só é possível gastar o
valor que foi carregado,
sem risco de dívida;

• Não possui juros, pois
utiliza apenas o saldo
disponível;

• Pode ser utilizado em
compras online e
presenciais, funcionando
de forma semelhante a
um cartão de crédito,
porém limitado ao saldo
disponível.`
};

export default class Celular extends Phaser.GameObjects.Container {
    constructor(scene, x, y, callbacks = {}) {
        super(scene, x, y);

        // Configura estado inicial e eventos de zoom compartilhado da cena.
        this.scene = scene;
        this.callbacks = callbacks;
        this.playSpawnSoundOnCreate = callbacks.playSpawnSoundOnCreate !== false;
        this.zoomSource = 'phone';
        this.scene.events.on('requestZoomOpen', this.handleSceneRequestZoomOpen, this);
        this.initializeState();

        this.initializePositions(x, y);

        this.buttonConfigs = this.createButtonConfigs();

        this.createPhone();
        this.createAppButtons();
        this.createInfoPopup();
        this.setButtonsEnabled(false);

        scene.add.existing(this);
        this.setDepth(6);
        this.setScrollFactor(0);
        if (this.playSpawnSoundOnCreate) {
            this.playSpawnSound();
        }
    }

    // Inicializa o estado interno usado pelo componente.
    initializeState() {
        this.isZoomed = false;
        this.overlay = null;
        this.phone = null;
        this.infoContainer = null;
        this.infoText = null;
        this.infoTextRight = null;
        this.appButtons = {};
        this.typingTimer = null;
        this.typingIndex = 0;
        this.currentTypedText = '';
        this.fullText = '';
    }

    // Toca o som de entrada quando o celular surge na tela.
    playSpawnSound() {
        if (!this.scene.cache.audio.exists('somCel')) return;
        this.scene.sound.play('somCel');
    }

    // Toca o som dos aplicativos internos do celular.
    playAppButtonSound() {
        if (!this.scene.cache.audio.exists('somPapel')) return;
        this.scene.sound.play('somPapel');
    }

    // Calcula as posicoes do celular em cada etapa da animacao.
    initializePositions(x, y) {
        this.originalPosition = { x, y };
        this.zoomedPosition = {
            x: this.scene.scale.width / 2 + 70,
            y: this.scene.scale.height / 2 + 40
        };
        this.shiftedPosition = {
            x: 135,
            y: this.zoomedPosition.y
        };
        this.infoCenterPosition = {
            x: this.scene.scale.width / 2 + 40,
            y: this.zoomedPosition.y
        };
    }

    // Reune a configuracao de todos os aplicativos em um unico ponto.
    createButtonConfigs() {
        return [
            this.createButtonConfig('appCredito', 'credito', -24, -26, 'onCredito'),
            this.createButtonConfig('appDebito', 'debito', 24, -26, 'onDebito'),
            this.createButtonConfig('appJuros', 'juros', -24, 26, 'onJuros'),
            this.createButtonConfig('appPrePago', 'prePago', 24, 26, 'onPrePago')
        ];
    }

    // Cria um objeto de configuracao para cada botao de app.
    createButtonConfig(key, name, x, y, callbackName) {
        return { key, name, x, y, callbackName };
    }

    // Cria a imagem principal do celular e registra os eventos de interação.
    createPhone() {
        this.phone = this.scene.add.image(0, 0, 'celular').setScale(phoneConfig.baseScale);
        this.phone.setInteractive({ useHandCursor: true });
        this.phone.on('pointerover', () => this.handlePhoneHover());
        this.phone.on('pointerout', () => this.handlePhoneOut());
        this.phone.on('pointerdown', () => this.toggleZoom());
        this.add(this.phone);
    }

    // Cria os botões dos aplicativos do celular e guarda referências para controle.
    createAppButtons() {
        this.buttonConfigs.forEach((config) => {
            const button = this.scene.add.image(config.x, config.y, config.key)
                .setScale(phoneConfig.buttonScale)
                .setAlpha(phoneConfig.buttonAlphaDisabled);

            button.on('pointerover', () => this.handleButtonHover(button));
            button.on('pointerout', () => this.handleButtonOut(button));
            button.on('pointerdown', () => this.handleButtonPointerDown(config));

            this.appButtons[config.name] = button;
            this.add(button);
        });
    }

    // Garante que o clique no aplicativo so funcione quando o celular estiver aberto.
    handleButtonPointerDown(config) {
        if (!this.isZoomed) return;
        this.handleAppClick(config.name, config.callbackName);
    }

    // Monta o painel que exibe o texto educativo ao lado do celular.
    createInfoPopup() {
        this.infoContainer = this.scene.add.container(
            this.infoCenterPosition.x,
            this.infoCenterPosition.y
        );
        this.infoContainer
            .setVisible(false)
            .setAlpha(0)
            .setScale(phoneConfig.infoBaseScale)
            .setDepth(9)
            .setScrollFactor(0);

        const panel = this.scene.add.rectangle(
            0,
            0,
            infoPanelConfig.width,
            infoPanelConfig.height,
            0xf6ecd0,
            0.96
        )
            .setStrokeStyle(4, 0x6a4320, 1);
        this.infoText = this.scene.add.text(infoPanelConfig.firstColumnX, infoPanelConfig.textY, '', {
            fontFamily: 'Arial',
            fontSize: '20px',
            fontStyle: 'bold',
            color: '#23150c',
            align: 'left',
            wordWrap: { width: infoPanelConfig.columnWrapWidth, useAdvancedWrap: true },
            lineSpacing: 8
        }).setOrigin(0, 0);

        this.infoTextRight = this.scene.add.text(infoPanelConfig.secondColumnX, infoPanelConfig.textY, '', {
            fontFamily: 'Arial',
            fontSize: '20px',
            fontStyle: 'bold',
            color: '#23150c',
            align: 'left',
            wordWrap: { width: infoPanelConfig.columnWrapWidth, useAdvancedWrap: true },
            lineSpacing: 8
        }).setOrigin(0, 0);

        this.infoContainer.add([panel, this.infoText, this.infoTextRight]);
    }

    // Aplica destaque no celular quando o usuario passa o mouse.
    handlePhoneHover() {
        if (this.isZoomed) return;

        this.animateScale(this.phone, phoneConfig.hoverScale, 140);
        this.animateAppGroup(
            phoneConfig.buttonScale * phoneConfig.buttonHoverMultiplier,
            phoneConfig.buttonHoverAlpha,
            140
        );
    }

    // Restaura a aparencia original quando o mouse sai do celular.
    handlePhoneOut() {
        if (this.isZoomed) return;

        this.animateScale(this.phone, phoneConfig.baseScale, 140);
        this.animateAppGroup(
            phoneConfig.buttonScale,
            phoneConfig.buttonAlphaDisabled,
            140
        );
    }

    // Aumenta levemente o botao do app ao passar o mouse.
    handleButtonHover(button) {
        if (!this.isZoomed) return;

        this.animateScale(
            button,
            phoneConfig.buttonScale * phoneConfig.buttonHoverMultiplier,
            120
        );
    }

    // Restaura a escala padrao do botao quando o mouse sai dele.
    handleButtonOut(button) {
        this.animateScale(button, phoneConfig.buttonScale, 120);
    }

    // Alterna entre o estado aberto e fechado do celular.
    toggleZoom() {
        if (this.isZoomed) {
            this.zoomOut();
            return;
        }

        this.zoomIn();
    }

    // Fecha o celular se outro elemento de zoom da cena for aberto.
    handleSceneRequestZoomOpen({ source } = {}) {
        if (source === this.zoomSource) return;
        if (this.isZoomed) {
            this.zoomOut();
        }
    }

    // Abre o celular, ativa o overlay e prepara os apps para interacao.
    zoomIn() {
        this.scene.events.emit('requestZoomOpen', { source: this.zoomSource });

        if (this.isZoomed) return;

        this.isZoomed = true;
        this.hideInfoPopup();
        this.createOverlay();
        this.setDepth(8);

        this.scene.tweens.killTweensOf(this.phone);
        this.scene.tweens.add({
            targets: this,
            x: this.zoomedPosition.x,
            y: this.zoomedPosition.y,
            scaleX: phoneConfig.zoomScale,
            scaleY: phoneConfig.zoomScale,
            angle: 0,
            duration: 240,
            ease: 'Cubic.easeOut',
            onComplete: () => {
                this.setButtonsEnabled(true);
                this.scene.events.emit('zoomOpened', { source: this.zoomSource });
            }
        });
    }

    // Fecha o celular, esconde o painel e remove o overlay da tela.
    zoomOut() {
        if (!this.isZoomed) return;

        this.setButtonsEnabled(false);
        this.hideInfoPopup(true);
        this.scene.tweens.add({
            targets: this,
            x: this.originalPosition.x,
            y: this.originalPosition.y,
            scaleX: 1,
            scaleY: 1,
            angle: 0,
            duration: 220,
            ease: 'Cubic.easeOut',
            onComplete: () => {
                this.isZoomed = false;
                this.setDepth(6);
                this.destroyOverlay();
                this.phone.setScale(phoneConfig.baseScale);
                this.scene.events.emit('zoomClosed', { source: this.zoomSource });
            }
        });
    }

    // Cria a camada escura de fundo que encerra o zoom do celular ao clicar.
    createOverlay() {
        this.overlay = this.scene.add.rectangle(
            0,
            0,
            this.scene.scale.width,
            this.scene.scale.height,
            0x000000,
            0.45
        )
            .setOrigin(0)
            .setDepth(5)
            .setInteractive({ useHandCursor: true });

        this.overlay.on('pointerdown', () => this.zoomOut());
    }

    // Remove o overlay quando o celular volta ao estado fechado.
    destroyOverlay() {
        if (!this.overlay) return;
        this.overlay.destroy();
        this.overlay = null;
    }

    // Liga ou desliga a interatividade dos botoes de aplicativo.
    setButtonsEnabled(enabled) {
        Object.values(this.appButtons).forEach((button) => {
            if (enabled) {
                button.setInteractive({ useHandCursor: true });
                button.setAlpha(1);
                return;
            }

            button.disableInteractive();
            button.setAlpha(phoneConfig.buttonAlphaDisabled);
        });
    }

    // Reaproveita uma animacao simples de escala para qualquer elemento visual.
    animateScale(target, scale, duration) {
        this.scene.tweens.killTweensOf(target);
        this.scene.tweens.add({
            targets: target,
            scale,
            duration,
            ease: 'Sine.easeOut'
        });
    }

    // Aplica a mesma animacao em todos os apps ao mesmo tempo.
    animateAppGroup(scale, alpha, duration) {
        Object.values(this.appButtons).forEach((button) => {
            this.scene.tweens.killTweensOf(button);
            this.scene.tweens.add({
                targets: button,
                scale,
                alpha,
                duration,
                ease: 'Sine.easeOut'
            });
        });
    }

    // Faz um pequeno efeito de clique no botao selecionado.
    playButtonFeedback(buttonName) {
        const button = this.appButtons[buttonName];
        if (!button) return;

        this.scene.tweens.killTweensOf(button);
        this.scene.tweens.add({
            targets: button,
            scaleX: button.scaleX * phoneConfig.buttonPressMultiplier,
            scaleY: button.scaleY * phoneConfig.buttonPressMultiplier,
            duration: 80,
            yoyo: true,
            ease: 'Quad.easeOut'
        });
    }

    // Inicia o efeito de digitacao no painel de informacoes.
    startTypingText(content) {
        this.stopTypingText();
        this.fullText = content;
        this.currentTypedText = '';
        this.typingIndex = 0;
        this.updateInfoColumns('');

        this.typingTimer = this.scene.time.addEvent({
            delay: phoneConfig.typingSpeed,
            callback: this.typeNextCharacter,
            callbackScope: this,
            loop: true
        });
    }

    // Escreve um caractere por vez ate o texto terminar.
    typeNextCharacter() {
        if (this.typingIndex >= this.fullText.length) {
            this.stopTypingText();
            return;
        }

        this.currentTypedText += this.fullText[this.typingIndex];
        this.updateInfoColumns(this.currentTypedText);
        this.typingIndex++;
    }

    // Divide o texto em duas colunas quando ele passar do limite vertical.
    updateInfoColumns(content) {
        const { leftText, rightText } = this.splitTextIntoColumns(content);
        this.infoText.setText(leftText);
        this.infoTextRight.setText(rightText);
    }

    // Organiza o texto em blocos completos para nao cortar topicos no meio.
    splitTextIntoColumns(content) {
        const blocks = content
            .split('\n\n')
            .map((block) => block.trim())
            .filter(Boolean);

        if (blocks.length <= 1) {
            return {
                leftText: content,
                rightText: ''
            };
        }

        const middleIndex = Math.ceil(blocks.length / 2);
        const leftLines = blocks.slice(0, middleIndex);
        const rightLines = blocks.slice(middleIndex);

        return {
            leftText: leftLines.join('\n\n'),
            rightText: rightLines.join('\n\n')
        };
    }

    // Interrompe o timer da digitacao quando necessario.
    stopTypingText() {
        if (!this.typingTimer) return;
        this.typingTimer.remove();
        this.typingTimer = null;
    }

    // Exibe o painel com o texto do aplicativo escolhido.
    showInfoPopup(appName) {
        const content = textosApp[appName];
        if (!content) return;

        this.infoContainer
            .setPosition(this.infoCenterPosition.x, this.infoCenterPosition.y)
            .setVisible(true)
            .setAlpha(0)
            .setScale(phoneConfig.infoBaseScale);

        this.startTypingText(content);

        this.scene.tweens.killTweensOf(this.infoContainer);
        this.scene.tweens.add({
            targets: this.infoContainer,
            alpha: 1,
            scaleX: phoneConfig.infoOpenScale,
            scaleY: phoneConfig.infoOpenScale,
            x: this.infoCenterPosition.x,
            duration: 280,
            ease: 'Back.Out'
        });
    }

    // Esconde o painel e limpa o texto, com ou sem animacao.
    hideInfoPopup(immediate = false) {
        if (!this.infoContainer.visible) return;

        this.stopTypingText();
        this.scene.tweens.killTweensOf(this.infoContainer);

        if (immediate) {
            this.infoContainer
                .setVisible(false)
                .setAlpha(0)
                .setScale(phoneConfig.infoBaseScale);
            this.updateInfoColumns('');
            return;
        }

        this.scene.tweens.add({
            targets: this.infoContainer,
            alpha: 0,
            scaleX: phoneConfig.infoBaseScale,
            scaleY: phoneConfig.infoBaseScale,
            duration: 180,
            ease: 'Quad.easeIn',
            onComplete: () => {
                this.infoContainer.setVisible(false);
                this.updateInfoColumns('');
            }
        });
    }

    // Move o celular para abrir espaco visual para o painel.
    movePhoneForInfo(appName) {
        this.scene.tweens.killTweensOf(this);
        this.scene.tweens.add({
            targets: this,
            x: this.shiftedPosition.x,
            y: this.shiftedPosition.y,
            duration: 280,
            ease: 'Cubic.easeOut',
            onComplete: () => this.showInfoPopup(appName)
        });
    }

    // Executa o callback configurado pela cena, quando existir.
    invokeCallback(callbackName) {
        const callback = this.callbacks[callbackName];
        if (typeof callback === 'function') {
            callback();
        }
    }

    // Coordena todo o fluxo do clique em um aplicativo.
    handleAppClick(appName, callbackName) {
        // O componente cuida da animacao e do painel de texto antes de
        // avisar a cena por callback, mantendo a responsabilidade separada.
        this.playAppButtonSound();
        this.playButtonFeedback(appName);
        this.hideInfoPopup();
        this.movePhoneForInfo(appName);
        this.invokeCallback(callbackName);
    }
}
