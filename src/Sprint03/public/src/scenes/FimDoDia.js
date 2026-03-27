import ZoomableImageComponent from '../objects/ZoomOutsideToggle.js';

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
        this.marcadorDiaTres = null;
        this.hoverTweenDiaTres = null;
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
            depth: 1
        });

        this.criarObjetoHover({
            x: 635,
            y: 460,
            textureBase: 'fimDoDiaMonitor',
            textureHover: 'fimDoDiaMonitorHover',
            scaleBase: 1,
            scaleHover: 1,
            depth: 1
        });

        this.criarObjetoHover({
            x: 430,
            y: 605,
            textureBase: 'fimDoDiaLivro',
            textureHover: 'fimDoDiaLivroHover',
            scaleBase: 0.3,
            scaleHover: 0.18,
            depth: 2,
            // O livro da tela de fim do dia abre a cena de dicas.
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
        // Passa a cena atual para que o botão "voltar" da TelaDicas retorne ao FimDoDia.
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

            this.marcadorDiaTres = this.add.circle(
                calendarioZoom.x - (largura * 0.145),
                calendarioZoom.y - (altura * 0.34),
                16,
                0x19ff00
            )
                .setDepth(1002)
                .setInteractive({ cursor: 'pointer' });

            this.marcadorDiaTres.on('pointerover', () => {
                this.marcadorDiaTres.setFillStyle(0x52ff3a);

                this.hoverTweenDiaTres?.stop();
                this.hoverTweenDiaTres = this.tweens.add({
                    targets: this.marcadorDiaTres,
                    scale: 1.18,
                    duration: 220,
                    ease: 'Sine.easeOut'
                });
            });

            this.marcadorDiaTres.on('pointerout', () => {
                this.marcadorDiaTres.setFillStyle(0x19ff00);

                this.hoverTweenDiaTres?.stop();
                this.hoverTweenDiaTres = this.tweens.add({
                    targets: this.marcadorDiaTres,
                    scale: 1,
                    duration: 180,
                    ease: 'Sine.easeOut'
                });
            });

            this.marcadorDiaTres.on('pointerdown', () => {
                this.zoomCalendarioAberto = false;
                this.cameras.main.fadeOut(350, 0, 0, 0);
                this.cameras.main.once('camerafadeoutcomplete', () => {
                    this.scene.start('WelcomeDiaUm');
                });
            });
        });

        this.events.once('zoomClosed', () => {
            calendarioZoom.destroy();
            this.hoverTweenDiaTres?.stop();
            this.hoverTweenDiaTres = null;
            this.marcadorDiaTres?.destroy();
            this.marcadorDiaTres = null;
            this.zoomCalendarioAberto = false;
        });

        zoomComponent.zoomIn();
    }
}
