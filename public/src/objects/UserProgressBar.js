import GameState from '../utils/GameState.js';

const stageConfig = [
    { progress: 0, color: 0x2a1206 },
    { progress: 0.33, color: 0xff3b1f },
    { progress: 0.66, color: 0xffe44d },
    { progress: 1, color: 0x45ff31 }
];

export default class UserProgressBar {
    constructor(scene, options = {}) {
        this.scene = scene;
        this.x = Math.round(options.x ?? 32);
        this.y = Math.round(options.y ?? 34);
        this.width = Math.round(options.width ?? 42);
        this.height = Math.round(options.height ?? 278);
        this.depth = options.depth ?? 6;
        this.duration = options.duration ?? 420;

        this.innerPadding = 6;
        this.currentStage = 0;
        this.currentProgress = 0;
        this.currentColor = stageConfig[0].color;
        this.activeTween = null;
        this.onAnimationComplete = null;

        this.container = scene.add.container(this.x, this.y).setDepth(this.depth);
        this.frameGraphics = scene.add.graphics();
        this.fillGraphics = scene.add.graphics();
        this.container.add([this.frameGraphics, this.fillGraphics]);

        this.drawFrame();
        this.drawFill(this.currentProgress, this.currentColor);

        this.unsubscribe = GameState.inscrever((evento) => {
            if (evento.tipo === 'barraProgressoAtualizada' && evento.barraProgresso) {
                this.setStage(evento.barraProgresso.valor, {
                    animate: evento.animado !== false
                });
            }

            if (evento.tipo === 'estadoResetado' && evento.barraProgresso) {
                this.setStage(evento.barraProgresso.valor, { animate: false });
            }
        });

        const barraAtual = GameState.getBarraProgressoDia();
        this.setStage(barraAtual.valor, { animate: false });

        scene.events.once('shutdown', () => this.destroy());
        scene.events.once('destroy', () => this.destroy());
    }

    drawFrame() {
        const outer = { x: 0, y: 0, width: this.width, height: this.height };
        const glow = 0xffa21a;
        const border = 0xd45100;
        const darkBorder = 0x3d1305;
        const cavity = 0x170802;
        const innerShadow = 0x5a2609;

        this.frameGraphics.clear();

        this.frameGraphics.fillStyle(darkBorder, 1);
        this.frameGraphics.fillRect(0, 0, outer.width, outer.height);

        this.frameGraphics.fillStyle(glow, 1);
        this.frameGraphics.fillRect(2, 2, outer.width - 4, outer.height - 4);

        this.frameGraphics.fillStyle(border, 1);
        this.frameGraphics.fillRect(5, 5, outer.width - 10, outer.height - 10);

        this.frameGraphics.fillStyle(cavity, 1);
        this.frameGraphics.fillRect(
            this.innerPadding,
            this.innerPadding,
            outer.width - (this.innerPadding * 2),
            outer.height - (this.innerPadding * 2)
        );

        this.frameGraphics.fillStyle(innerShadow, 1);
        this.frameGraphics.fillRect(
            this.innerPadding + 1,
            this.innerPadding + 1,
            outer.width - (this.innerPadding * 2) - 2,
            3
        );
    }

    drawFill(progress, color) {
        const innerX = this.innerPadding + 2;
        const innerY = this.innerPadding + 2;
        const innerWidth = this.width - (this.innerPadding * 2) - 4;
        const innerHeight = this.height - (this.innerPadding * 2) - 4;
        const filledHeight = Math.round(innerHeight * Phaser.Math.Clamp(progress, 0, 1));
        const fillY = innerY + innerHeight - filledHeight;
        const sideShade = Phaser.Display.Color.GetColor(
            Math.max(0, Phaser.Display.Color.IntegerToRGB(color).r - 60),
            Math.max(0, Phaser.Display.Color.IntegerToRGB(color).g - 60),
            Math.max(0, Phaser.Display.Color.IntegerToRGB(color).b - 60)
        );
        const highlight = Phaser.Display.Color.GetColor(
            Math.min(255, Phaser.Display.Color.IntegerToRGB(color).r + 45),
            Math.min(255, Phaser.Display.Color.IntegerToRGB(color).g + 45),
            Math.min(255, Phaser.Display.Color.IntegerToRGB(color).b + 45)
        );

        this.fillGraphics.clear();

        if (filledHeight <= 0) {
            return;
        }

        this.fillGraphics.fillStyle(color, 1);
        this.fillGraphics.fillRect(innerX, fillY, innerWidth, filledHeight);

        this.fillGraphics.fillStyle(highlight, 0.95);
        this.fillGraphics.fillRect(innerX + 2, fillY + 2, 3, Math.max(0, filledHeight - 4));

        this.fillGraphics.fillStyle(sideShade, 0.8);
        this.fillGraphics.fillRect(innerX + innerWidth - 3, fillY, 3, filledHeight);
    }

    setStage(stage, options = {}) {
        const nextStage = Phaser.Math.Clamp(Math.round(stage), 0, 3);
        const currentStageConfig = stageConfig[nextStage];

        if (!options.animate) {
            this.stopActiveTween();
            this.currentStage = nextStage;
            this.currentProgress = currentStageConfig.progress;
            this.currentColor = currentStageConfig.color;
            this.drawFill(this.currentProgress, this.currentColor);
            this.flushAnimationQueue();
            return;
        }

        this.animateTo(currentStageConfig, nextStage, options.duration ?? this.duration);
    }

    animateTo(stageConfig, nextStage, duration) {
        this.stopActiveTween();

        const tweenState = {
            progress: this.currentProgress,
            colorStep: 0
        };

        const initialColor = Phaser.Display.Color.IntegerToColor(this.currentColor);
        const targetColor = Phaser.Display.Color.IntegerToColor(stageConfig.color);

        this.activeTween = this.scene.tweens.add({
            targets: tweenState,
            progress: stageConfig.progress,
            colorStep: 100,
            duration,
            ease: 'Sine.easeInOut',
            onUpdate: () => {
                const interpolated = Phaser.Display.Color.Interpolate.ColorWithColor(
                    initialColor,
                    targetColor,
                    100,
                    tweenState.colorStep
                );

                const color = Phaser.Display.Color.GetColor(
                    interpolated.r,
                    interpolated.g,
                    interpolated.b
                );

                this.currentProgress = tweenState.progress;
                this.currentColor = color;
                this.drawFill(this.currentProgress, this.currentColor);
            },
            onComplete: () => {
                this.activeTween = null;
                this.currentStage = nextStage;
                this.currentProgress = stageConfig.progress;
                this.currentColor = stageConfig.color;
                this.drawFill(this.currentProgress, this.currentColor);
                this.flushAnimationQueue();
            }
        });
    }

    whenAnimationEnds(callback) {
        if (typeof callback !== 'function') {
            return;
        }

        if (!this.activeTween) {
            callback();
            return;
        }

        this.onAnimationComplete = callback;
    }

    stopActiveTween() {
        if (!this.activeTween) {
            return;
        }

        this.activeTween.stop();
        this.activeTween = null;
    }

    flushAnimationQueue() {
        if (!this.onAnimationComplete) {
            return;
        }

        const callback = this.onAnimationComplete;
        this.onAnimationComplete = null;
        callback();
    }

    destroy() {
        this.stopActiveTween();

        if (this.unsubscribe) {
            this.unsubscribe();
            this.unsubscribe = null;
        }

        if (this.container) {
            this.container.destroy(true);
            this.container = null;
        }
    }
}
