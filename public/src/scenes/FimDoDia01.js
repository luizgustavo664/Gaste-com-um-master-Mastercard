import ZoomableImageComponent from '../objects/ZoomOutsideToggle.js';
import GameState from '../utils/GameState.js';
import { registerTweenCleanup } from '../utils/sceneHelpers.js';

export default class FimDoDia01 extends Phaser.Scene {
    constructor() {
        super({ key: 'FimDoDia01' });
    }

    create() {
        registerTweenCleanup(this);
        this.resetarEstadoInteracoes();
        this.add.image(this.scale.width / 2, this.scale.height / 2, 'fimDoDiaFundo').setDisplaySize(this.scale.width, this.scale.height);
        this.criarObjetosInterativos();
    }

    resetarEstadoInteracoes() {
        this.zoomCalendarioAberto = false;
        this.marcadorProximoDia = null;
        this.hoverTweenProximoDia = null;
    }

    criarObjetosInterativos() {
        // Copie aqui os mesmos métodos criarObjetoHover de FimDoDia.js
        // ... (Armário, Monitor, Livro, Calendário)
        // Certifique-se de que o Calendário chame this.abrirZoomCalendario()
    }

    abrirZoomCalendario() {
        if (this.zoomCalendarioAberto) return;
        this.zoomCalendarioAberto = true;

        const calendarioZoom = this.add.image(930, 425, 'fimDoDiaCalendarioZoom').setScale(0.22).setDepth(20);
        const zoomComponent = new ZoomableImageComponent(this, calendarioZoom, { zoomFactor: 3.8 });

        this.time.delayedCall(260, () => {
            const largura = 532 * calendarioZoom.scaleX;
            const altura = 469 * calendarioZoom.scaleY;

            // Configurado para o Dia 2 (Bola Roxa)
            const posX = calendarioZoom.x + (largura * -0.05);
            const posY = calendarioZoom.y - (altura * 0.34);

            this.marcadorProximoDia = this.add.circle(posX, posY, 20, 0x9400d3).setDepth(1002).setInteractive({ cursor: 'pointer' });

            this.marcadorProximoDia.on('pointerover', () => {
                this.marcadorProximoDia.setFillStyle(0xba55d3);
                this.hoverTweenProximoDia = this.tweens.add({ targets: this.marcadorProximoDia, scale: 1.25, duration: 220, ease: 'Sine.easeOut' });
            });

            this.marcadorProximoDia.on('pointerout', () => {
                this.marcadorProximoDia.setFillStyle(0x9400d3);
                this.marcadorProximoDia.setScale(1);
            });

            this.marcadorProximoDia.on('pointerdown', () => {
                this.cameras.main.fadeOut(350, 0, 0, 0);
                this.cameras.main.once('camerafadeoutcomplete', () => {
                    this.scene.start('WelcomeDiaDois');
                });
            });
        });

        zoomComponent.zoomIn();
    }

    // Adicione os outros métodos (abrirPlanejamentoFinanceiro, iniciarMinigame, etc.) conforme o FimDoDia.js original
}
