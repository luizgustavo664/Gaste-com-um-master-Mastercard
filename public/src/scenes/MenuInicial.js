// Cena do menu principal: apresenta ao jogador as opcoes jogar, configuracoes e dicas.
export default class MenuInicial extends Phaser.Scene {

    constructor() {
        super({ key: 'MenuInicial' });
    }

    preload() {
        const hostname =
            typeof window !== 'undefined' && window.location ? window.location.hostname : '';
        const isGitLabPages = hostname.includes('.pages.');
        const preferWebpImages = isGitLabPages;

        const disableAudio =
            typeof window !== 'undefined' && window.__SLAM_DISABLE_AUDIO__ === true;

        if (!this.textures.exists('fundo')) {
            if (preferWebpImages) {
                this.load.image('fundo', 'assets/images/ui/imagemFundoMenu.webp');
                this.load.image('fundoFallback', 'assets/images/ui/imagemFundoMenu.png');
            } else {
                this.load.image('fundo', 'assets/images/ui/imagemFundoMenu.png');
            }
        }
        if (!this.textures.exists('logo')) {
            if (preferWebpImages) {
                this.load.image('logo', 'assets/images/ui/logoFinal.webp');
                this.load.image('logoFallback', 'assets/images/ui/logoFinal.png');
            } else {
                this.load.image('logo', 'assets/images/ui/logoFinal.png');
            }
        }

        if (!this.textures.exists('botao')) {
            this.load.image('botao', 'assets/images/ui/botaoJogar.png');
        }

        if (!this.textures.exists('config')) {
            this.load.image('config', 'assets/images/ui/botaoConfig.png');
        }

        if (!this.textures.exists('botaoDicasMenu')) {
            this.load.image('botaoDicasMenu', 'assets/images/ui/botaoDicas.png');
        }

        if (!disableAudio && !this.cache.audio.exists('musicaFundo')) {
            this.load.audio('musicaFundo', 'assets/audio/musicaDeFundo.mp3');
        }
    }

    create() {
        const { width, height } = this.scale;

        const fundoKey = this.textures.exists('fundo')
            ? 'fundo'
            : (this.textures.exists('fundoFallback') ? 'fundoFallback' : null);

        if (fundoKey) {
            this.add.image(width / 2, height / 2, fundoKey).setScale(1);
        } else {
            // Salvaguarda: se a imagem de fundo falhar no Pages, ainda mostra um fundo sólido.
            this.add.rectangle(width / 2, height / 2, width, height, 0x000000, 1);
        }

        this.criarBotaoMenu({
            key: 'botao',
            x: width / 2,
            y: 540,
            scale: 0.95,
            onClick: () => {
                const disableAudio =
                    typeof window !== 'undefined' && window.__SLAM_DISABLE_AUDIO__ === true;

                const hasCutsceneAssets =
                    this.textures.exists('cenaUm') &&
                    this.textures.exists('cenaDois') &&
                    this.textures.exists('cenaTres') &&
                    this.textures.exists('cenaQuatro') &&
                    this.textures.exists('cenaCinco') &&
                    this.textures.exists('botaoPular');

                // Se assets da cutscene falharam (ex.: erro HTTP2 no Pages), pula direto para a próxima cena jogável.
                if (!hasCutsceneAssets) {
                    this.scene.start('WelcomeScene');
                    return;
                }

                if (disableAudio || !this.cache.audio.exists('musicaFundo')) {
                    this.scene.start('CutsceneInicial');
                    return;
                }

                if (!this.menuMusic) {
                    this.menuMusic = this.sound.add('musicaFundo', { loop: true, volume: 0.5 });
                }

                if (this.menuMusic && !this.menuMusic.isPlaying) {
                    this.sound.context.resume().then(() => {
                        this.menuMusic.play();
                    });
                }

                this.scene.start('CutsceneInicial');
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
        const logoKey = this.textures.exists('logo')
            ? 'logo'
            : (this.textures.exists('logoFallback') ? 'logoFallback' : null);

        if (logoKey) {
            this.add.image(width / 2, height / 2 - 180, logoKey).setScale(0.8);
        }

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
