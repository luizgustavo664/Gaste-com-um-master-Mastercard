// Cena do menu principal: apresenta ao jogador as opcoes jogar, configuracoes e dicas.
export default class MenuInicial extends Phaser.Scene {

    constructor() {
        super({ key: 'MenuInicial' });
    }

    preload() {
        if (!this.textures.exists('fundo')) {
            this.load.image('fundo', 'assets/images/ui/Imagem-fundo-menu.png');
        }
        if (!this.textures.exists('logo')) {
            this.load.image('logo', 'assets/images/ui/logo_final.png');
        }

        if (!this.textures.exists('botao')) {
            this.load.image('botao', 'assets/images/ui/botaoJogar.png');
        }

        if (!this.textures.exists('config')) {
            this.load.image('config', 'assets/images/ui/botaoConfig.png');
        }

        if (!this.textures.exists('botaoDicasMenu')) {
            this.load.image('botaoDicasMenu', 'assets/images/ui/botao-dicas.png');
        }
    }

    create() {
        const { width, height } = this.scale;
        this.transitionLocked = false;

        this.menuMusic = this.sound.get('musicaFundo');

        if (!this.menuMusic) {
            this.menuMusic = this.sound.add('musicaFundo', { loop: true, volume: 0.5 });
        }

        if (!this.menuMusic.isPlaying) {
            this.menuMusic.play();
        }

        this.add.image(width / 2, height / 2, 'fundo').setScale(1);

        this.criarBotaoMenu({
            key: 'botao',
            x: width / 2,
            y: 540,
            scale: 0.95,
            onClick: () => {
                this.cameras.main.fadeOut(500, 0, 0, 0);
                this.cameras.main.once('camerafadeoutcomplete', () => {
                    this.scene.start('CutsceneInicial');
                });
            }
        });

        this.criarBotaoMenu({
            key: 'config',
            x: width / 2,
            y: 650,
            scale: 0.95,
            onClick: () => {
                this.scene.start('EmDesenvolvimento');
            }
        });

        this.criarBotaoMenu({
            key: 'botaoDicasMenu',
            x: width / 2 + 5,
            y: height - 88,
            scale: 0.42,
            onClick: () => {
                this.scene.start('TelaDicas');
            }
        });
        this.add.image(width / 2, height / 2 - 180, 'logo').setScale(0.8);
    
    }

    criarBotaoMenu({ key, x, y, scale, onClick }) {
        const botao = this.add.image(x, y, key)
            .setScale(scale)
            .setInteractive({
                useHandCursor: true,
                pixelPerfect: true,
                alphaTolerance: 1
            });

        botao.baseScale = scale;

        botao.on('pointerover', () => {
            this.iniciarTweenHover(botao, botao.baseScale * 1.08);
        });

        botao.on('pointerout', () => {
            this.restaurarEscala(botao);
        });

        botao.on('pointerdown', () => {
            if (this.transitionLocked) return;
            this.transitionLocked = true;
            this.restaurarEscala(botao);
            onClick();
        });

        return botao;
    }

    iniciarTweenHover(botao, hoverScale) {
        if (botao.hoverTween) {
            botao.hoverTween.stop();
        }

        botao.hoverTween = this.tweens.add({
            targets: botao,
            scaleX: hoverScale,
            scaleY: hoverScale,
            duration: 200,
            yoyo: true,
            repeat: -1
        });
    }

    restaurarEscala(botao) {
        if (botao.hoverTween) {
            botao.hoverTween.stop();
            botao.hoverTween = null;
        }

        botao.setScale(botao.baseScale);
    }


    update() { }
}
