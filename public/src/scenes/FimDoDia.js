import ZoomableImageComponent from '../objects/ZoomOutsideToggle.js';
import GameState from '../utils/GameState.js';

// Tela de encerramento do dia com objetos interativos no quarto.
export default class FimDoDia extends Phaser.Scene {
    constructor() {
        super({ key: 'FimDoDia' });
    }

    // Inicia a cena e posiciona os elementos interativos do quarto.
    create() {
        this.resetarEstadoInteracoes();
        this.criarFundo();
        this.criarObjetosInterativos();
    }

    // Prepara variáveis de controle para evitar transições duplicadas e estados inválidos.
    resetarEstadoInteracoes() {
        this.zoomCalendarioAberto = false;
        this.marcadorProximoDia = null;
        this.hoverTweenProximoDia = null;
        this.transitionLocked = false;
    }

    criarFundo() {
        const { width, height } = this.scale;

        this.add.image(width / 2, height / 2, 'fimDoDiaFundo')
            .setDisplaySize(width, height);
    }

    // Cria os pontos clicáveis do cenário com imagem base e hover.
    criarObjetosInterativos() {
        this.criarObjetoHover({
            x: 145,
            y: 525,
            textureBase: 'fimDoDiaArmario',
            textureHover: 'fimDoDiaArmarioHover',
            scaleBase: 1,
            scaleHover: 0.78,
            depth: 1,
            onClick: () => this.iniciarMinigame()
        });

        this.criarObjetoHover({
            x: 635,
            y: 460,
            textureBase: 'fimDoDiaMonitor',
            textureHover: 'fimDoDiaMonitorHover',
            scaleBase: 1,
            scaleHover: 1,
            depth: 1,
            onClick: () => this.abrirPlanejamentoFinanceiro()
        });

        this.criarObjetoHover({
            x: 430,
            y: 605,
            textureBase: 'fimDoDiaLivro',
            textureHover: 'fimDoDiaLivroHover',
            scaleBase: 0.3,
            scaleHover: 0.18,
            depth: 2,
            onClick: () => this.abrirTelaDicas()
        });

        this.criarObjetoHover({
            x: 930,
            y: 425,
            textureBase: 'fimDoDiaCalendario',
            textureHover: 'fimDoDiaCalendarioHover',
            scaleBase: 0.52,
            scaleHover: 0.16,
            depth: 2,
            onClick: () => this.abrirZoomCalendario()
        });
    }

    criarObjetoHover(config) {
        const {
            x,
            y,
            textureBase,
            textureHover,
            scaleBase = 1,
            scaleHover = scaleBase,
            depth = 1,
            onClick = null
        } = config;

        const spriteBase = this.add.image(x, y, textureBase)
            .setScale(scaleBase)
            .setDepth(depth);

        const spriteHover = this.add.image(x, y, textureHover)
            .setScale(scaleHover)
            .setDepth(depth + 1)
            .setVisible(false);

        const frameBase = this.textures.get(textureBase).getSourceImage();
        const frameHover = this.textures.get(textureHover).getSourceImage();
        const larguraInterativa = Math.max(frameBase.width * scaleBase, frameHover.width * scaleHover);
        const alturaInterativa = Math.max(frameBase.height * scaleBase, frameHover.height * scaleHover);

        // A área interativa considera o maior tamanho entre o sprite normal e o hover.
        const areaInterativa = this.add.zone(x, y, larguraInterativa, alturaInterativa)
            .setOrigin(0.5)
            .setDepth(depth + 2)
            .setInteractive({ cursor: 'pointer' });

        areaInterativa.on('pointerover', () => {
            spriteBase.setVisible(false);
            spriteHover.setVisible(true);
        });

        areaInterativa.on('pointerout', () => {
            spriteBase.setVisible(true);
            spriteHover.setVisible(false);
        });

        if (onClick) {
            areaInterativa.on('pointerdown', onClick);
        }

        return { spriteBase, spriteHover, areaInterativa };
    }

    abrirTelaDicas() {
        if (this.transitionLocked) return;
        this.transitionLocked = true;
        this.scene.start('TelaDicas', { returnSceneKey: 'FimDoDia' });
    }

    // Mostra o calendário em modo zoom e permite escolher o próximo dia.
    abrirZoomCalendario() {
        if (this.zoomCalendarioAberto) return;

        this.zoomCalendarioAberto = true;

        const escalaInicialCalendario = 0.22;
        const calendarioZoom = this.add.image(930, 425, 'fimDoDiaCalendarioZoom')
            .setScale(escalaInicialCalendario)
            .setDepth(20);

        const zoomComponent = new ZoomableImageComponent(this, calendarioZoom, {
            zoomFactor: 3.8
        });

        this.time.delayedCall(260, () => {
            if (!this.zoomCalendarioAberto) return;

            const largura = 532 * calendarioZoom.scaleX;
            const altura = 469 * calendarioZoom.scaleY;

            // Identifica qual o próximo dia e define cor/posição do marcador.
            const proximoDia = GameState.dia; 
            const isDiaDois = proximoDia === 2;

            // Se for dia 1: verde. Se for dia 2: roxo.
            const posX = calendarioZoom.x + (largura * (isDiaDois ? -0.01 : -0.145));
            const posY = calendarioZoom.y - (altura * 0.34);
            const corBola = isDiaDois ? 0x9400d3 : 0x19ff00;
            const corHover = isDiaDois ? 0xba55d3 : 0x52ff3a;

            this.marcadorProximoDia = this.add.circle(
                posX,
                posY,
                20, // Aumentei um pouco o raio para facilitar o clique
                corBola
            )
                .setDepth(1002)
                .setInteractive({ cursor: 'pointer' });

            this.marcadorProximoDia.on('pointerover', () => {
                this.marcadorProximoDia.setFillStyle(corHover);

                this.hoverTweenProximoDia?.stop();
                this.hoverTweenProximoDia = this.tweens.add({
                    targets: this.marcadorProximoDia,
                    scale: 1.25,
                    duration: 220,
                    ease: 'Sine.easeOut'
                });
            });

            this.marcadorProximoDia.on('pointerout', () => {
                this.marcadorProximoDia.setFillStyle(corBola);

                this.hoverTweenProximoDia?.stop();
                this.hoverTweenProximoDia = this.tweens.add({
                    targets: this.marcadorProximoDia,
                    scale: 1,
                    duration: 180,
                    ease: 'Sine.easeOut'
                });
            });

            this.marcadorProximoDia.on('pointerdown', () => {
                if (this.transitionLocked) return;
                this.transitionLocked = true;
                this.marcadorProximoDia.disableInteractive();
                console.log("Iniciando transição. Dia atual no GameState:", GameState.dia);
                this.zoomCalendarioAberto = false;
                this.cameras.main.fadeOut(350, 0, 0, 0);
                this.cameras.main.once('camerafadeoutcomplete', () => {
                    // Vai para WelcomeDiaUm ou WelcomeDiaDois dependendo do estado
                    this.scene.start(isDiaDois ? 'WelcomeDiaDois' : 'WelcomeDiaUm');
                });
            });
        });

        this.events.once('zoomClosed', () => {
            calendarioZoom.destroy();
            this.hoverTweenProximoDia?.stop();
            this.hoverTweenProximoDia = null;
            this.marcadorProximoDia?.destroy();
            this.marcadorProximoDia = null;
            this.zoomCalendarioAberto = false;
        });

        zoomComponent.zoomIn();
    }

    // Inicia a transição para o minigame, bloqueando cliques posteriores.
    iniciarMinigame() {
        if (this.transitionLocked) return;
        this.transitionLocked = true;
        this.cameras.main.fadeOut(350, 0, 0, 0);
        this.cameras.main.once('camerafadeoutcomplete', () => {
            this.scene.start('MinigameCarrinho');
        });
    }

    // Abre o painel de planejamento financeiro com animação de valores.
    abrirPlanejamentoFinanceiro() {
        const { width, height } = this.scale;

        // Overlay escuro de fundo para destacar o painel.
        const overlay = this.add.rectangle(width / 2, height / 2, width, height, 0x000000, 0.7)
            .setDepth(2000).setInteractive();

        // Imagem do fundo do painel
        const painel = this.add.image(width / 2, height / 2, 'planejamentoFundo')
            .setScale(0.8).setDepth(2001).setAlpha(0);

        this.tweens.add({ targets: painel, alpha: 1, duration: 300 });

        // Cálculo dinâmico da alimentação: base 20.00 menos o desconto ganho
        const valorBaseAlimentacao = 20.00;
        const valorAlimentacaoFinal = valorBaseAlimentacao * (1 - (GameState.porcentagemDescontoAlimentacao / 100));

        // Definição dos gastos baseada no GameState
        const gastos = [
            { label: 'Luz', valor: 2.75, y: height * 0.26 },
            { label: 'Internet', valor: 5.00, y: height * 0.37 },
            { label: 'Alimentação', valor: valorAlimentacaoFinal, y: height * 0.48 },
            { label: 'IPVA', valor: 40.00, y: height * 0.59 },
            { label: 'Aluguel', valor: 20.00, y: height * 0.70 }
        ];

        const totalGeral = gastos.reduce((sum, gasto) => sum + gasto.valor, 0);
        const textItems = [];
        const delayedCalls = [];

        const totalText = this.add.text(width * 0.78, height * 0.82, 'R$ 0,00', {
            fontFamily: 'Courier New', fontSize: '30px', color: '#ffff00', fontWeight: 'bold'
        }).setDepth(2002).setAlpha(0);

        const financeState = {
            open: true,
            textItems,
            delayedCalls,
            totalText,
            totalGeral
        };

        // Fecha o painel financeiro e limpa timers, eventos e objetos visuais.
        const closeFinancePanel = () => {
            if (!financeState.open) return;
            financeState.open = false;
            overlay.disableInteractive();
            if (painel.disableInteractive) {
                painel.disableInteractive();
            }

            delayedCalls.forEach((call) => call.remove());
            financeState.keyboardHandler && this.input.keyboard.off('keydown-SPACE', financeState.keyboardHandler);
            [overlay, painel, totalText, ...textItems.map((item) => item.txt)].forEach((obj) => {
                if (obj) {
                    this.tweens.killTweensOf(obj);
                    obj.destroy();
                }
            });
        };

        // Mostra todos os valores de uma vez quando o jogador pressiona SPACE.
        const revealAllFinanceData = () => {
            if (!financeState.open) return;
            delayedCalls.forEach((call) => call.remove());
            delayedCalls.length = 0;

            textItems.forEach(({ txt, valor }) => {
                txt.setAlpha(1);
                txt.setText(`R$ ${valor.toFixed(2).replace('.', ',')}`);
                txt.setColor('#ff0000');
            });

            totalText.setAlpha(1);
            totalText.setText(`R$ ${financeState.totalGeral.toFixed(2).replace('.', ',')}`);

            if (!GameState.contasPagasHoje) {
                GameState.saldo = Math.max(0, GameState.saldo - financeState.totalGeral);
                GameState.contasPagasHoje = true;
            }

            financeState.keyboardHandler && this.input.keyboard.off('keydown-SPACE', financeState.keyboardHandler);
        };

        financeState.keyboardHandler = () => revealAllFinanceData();
        this.input.keyboard.on('keydown-SPACE', financeState.keyboardHandler);

        gastos.forEach((gasto, index) => {
            const txt = this.add.text(width * 0.65, gasto.y, 'R$ 0,00', {
                fontFamily: 'Courier New', fontSize: '24px', color: '#ffffff', fontWeight: 'bold'
            }).setDepth(2002).setAlpha(0);

            textItems.push({ txt, valor: gasto.valor });

            delayedCalls.push(this.time.delayedCall(500 + (index * 600), () => {
                if (!financeState.open) return;
                txt.setAlpha(1);
                this.animarValor(txt, gasto.valor);

                if (index === gastos.length - 1) {
                    delayedCalls.push(this.time.delayedCall(800, () => {
                        if (!financeState.open) return;
                        totalText.setAlpha(1);
                        this.animarValor(totalText, financeState.totalGeral, false);

                        if (!GameState.contasPagasHoje) {
                            GameState.saldo = Math.max(0, GameState.saldo - financeState.totalGeral);
                            GameState.contasPagasHoje = true;
                        }
                    }));
                }
            }));
        });

        overlay.on('pointerdown', closeFinancePanel);
    }

    // Anima o texto do valor na tela de 0 até o valor desejado.
    animarValor(textObj, valorFinal, mudarParaVermelho = true) {
        let animationState = { val: 0 };
        this.tweens.add({
            targets: animationState,
            val: valorFinal,
            duration: 500,
            onUpdate: () => {
                textObj.setText(`R$ ${animationState.val.toFixed(2).replace('.', ',')}`);
            },
            onComplete: () => {
                if (mudarParaVermelho) textObj.setColor('#ff0000');
            }
        });
    }
}
