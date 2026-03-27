import ZoomableImageComponent from '../objects/ZoomOutsideToggle.js';
import GameState from '../utils/GameState.js';

// Tela de encerramento do dia com objetos interativos no quarto.
export default class FimDoDia extends Phaser.Scene {
    constructor() {
        super({ key: 'FimDoDia' });
    }

    create() {
        this.resetarEstadoInteracoes();
        this.criarFundo();
        this.criarObjetosInterativos();
    }

    resetarEstadoInteracoes() {
        this.zoomCalendarioAberto = false;
        this.marcadorProximoDia = null;
        this.hoverTweenProximoDia = null;
    }

    criarFundo() {
        const { width, height } = this.scale;

        this.add.image(width / 2, height / 2, 'fimDoDiaFundo')
            .setDisplaySize(width, height);
    }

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
        this.scene.start('TelaDicas', { returnSceneKey: 'FimDoDia' });
    }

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

            // Configurações dinâmicas baseadas no dia que o GameState aponta
            const diaAtual = GameState.dia;
            const configDia = {
                1: { xOffset: -0.145, cor: 0x19ff00, hover: 0x52ff3a }, // Dia 1: Verde
                2: { xOffset: -0.05,  cor: 0x9400d3, hover: 0xba55d3 }  // Dia 2: Roxo
            }[diaAtual] || { xOffset: -0.145, cor: 0x19ff00, hover: 0x52ff3a };

            const posX = calendarioZoom.x + (largura * configDia.xOffset);
            const posY = calendarioZoom.y - (altura * 0.34);

            this.marcadorProximoDia = this.add.circle(
                posX,
                posY,
                20, // Aumentei um pouco o raio para facilitar o clique
                configDia.cor
            )
                .setDepth(1002)
                .setInteractive({ cursor: 'pointer' });

            this.marcadorProximoDia.on('pointerover', () => {
                this.marcadorProximoDia.setFillStyle(configDia.hover);

                this.hoverTweenProximoDia?.stop();
                this.hoverTweenProximoDia = this.tweens.add({
                    targets: this.marcadorProximoDia,
                    scale: 1.25,
                    duration: 220,
                    ease: 'Sine.easeOut'
                });
            });

            this.marcadorProximoDia.on('pointerout', () => {
                this.marcadorProximoDia.setFillStyle(configDia.cor);

                this.hoverTweenProximoDia?.stop();
                this.hoverTweenProximoDia = this.tweens.add({
                    targets: this.marcadorProximoDia,
                    scale: 1,
                    duration: 180,
                    ease: 'Sine.easeOut'
                });
            });

            this.marcadorProximoDia.on('pointerdown', () => {
                console.log("Iniciando transição. Dia atual no GameState:", GameState.dia);
                this.zoomCalendarioAberto = false;
                this.cameras.main.fadeOut(350, 0, 0, 0);
                this.cameras.main.once('camerafadeoutcomplete', () => {
                    const diaDestino = GameState.dia;
                    
                    // Mapeamento explícito de dias para cenas
                    const cenasPorDia = {
                        1: 'WelcomeDiaUm',
                        2: 'WelcomeDiaDois'
                    };

                    // Tenta iniciar a cena do dia atual, se não existir, volta para o Dia 1 por segurança
                    const cenaAlvo = cenasPorDia[diaDestino] || 'WelcomeDiaUm';
                    this.scene.start(cenaAlvo);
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

    iniciarMinigame() {
        this.cameras.main.fadeOut(350, 0, 0, 0);
        this.cameras.main.once('camerafadeoutcomplete', () => {
            this.scene.start('MinigameCarrinho');
        });
    }

    abrirPlanejamentoFinanceiro() {
        const { width, height } = this.scale;

        // Overlay escuro de fundo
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

        let totalGeral = 0;
        const textObjects = [];

        // Criar as linhas de texto (inicialmente 0 e branco)
        gastos.forEach((gasto, index) => {
            const txt = this.add.text(width * 0.65, gasto.y, 'R$ 0,00', {
                fontFamily: 'Courier New', fontSize: '24px', color: '#ffffff', fontWeight: 'bold'
            }).setDepth(2002).setAlpha(0);

            textObjects.push(txt);

            // Animação sequencial de entrada para cada linha
            this.time.delayedCall(500 + (index * 600), () => {
                txt.setAlpha(1);
                this.animarValor(txt, gasto.valor);
                totalGeral += gasto.valor;

                // Se for a última conta, anima o total
                if (index === gastos.length - 1) {
                    this.time.delayedCall(800, () => {
                        const txtTotal = this.add.text(width * 0.78, height * 0.82, 'R$ 0,00', {
                            fontFamily: 'Courier New', fontSize: '30px', color: '#ffff00', fontWeight: 'bold'
                        }).setDepth(2002);
                        this.animarValor(txtTotal, totalGeral, false);
                        
                        // Deduz o valor do saldo global apenas se ainda não foi pago hoje
                        if (!GameState.contasPagasHoje) {
                            GameState.saldo = Math.max(0, GameState.saldo - totalGeral);
                            GameState.contasPagasHoje = true;
                        }
                    });
                }
            });
        });

        // Fechar ao clicar fora ou no overlay
        overlay.on('pointerdown', () => {
            [overlay, painel, ...textObjects].forEach(obj => obj.destroy());
        });
    }

    animarValor(textObj, valorFinal, mudarParaVermelho = true) {
        let obj = { val: 0 };
        this.tweens.add({
            targets: obj,
            val: valorFinal,
            duration: 500,
            onUpdate: () => {
                textObj.setText(`R$ ${obj.val.toFixed(2).replace('.', ',')}`);
            },
            onComplete: () => {
                if (mudarParaVermelho) textObj.setColor('#ff0000');
            }
        });
    }
}
