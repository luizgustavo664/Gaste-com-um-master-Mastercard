// Cena do menu principal: apresenta ao jogador as opcoes jogar, configuracoes e dicas.
export default class MenuInicial extends Phaser.Scene {

    constructor() {
        super({ key: 'MenuInicial' }); // Define a chave da cena
    }

    preload() {
        // Detecta ambiente (ex: GitLab Pages) para decidir formato das imagens
        const hostname =
            typeof window !== 'undefined' && window.location ? window.location.hostname : '';
        const isGitLabPages = hostname.includes('.pages.');
        const preferWebpImages = isGitLabPages;

        // Flag global para desabilitar áudio
        const disableAudio =
            typeof window !== 'undefined' && window.__SLAM_DISABLE_AUDIO__ === true;

        // Carrega fundo (com fallback entre webp e png)
        if (!this.textures.exists('fundo')) {
            if (preferWebpImages) {
                this.load.image('fundo', 'assets/images/ui/imagemFundoMenu.webp');
            } else {
                this.load.image('fundo', 'assets/images/ui/imagemFundoMenu.png');
            }
        }

        // Carrega logo (também com fallback)
        if (!this.textures.exists('logo')) {
            if (preferWebpImages) {
                this.load.image('logo', 'assets/images/ui/logoFinal.webp');
            } else {
                this.load.image('logo', 'assets/images/ui/logoFinal.png');
            }
        }

        // Botão "Jogar"
        if (!this.textures.exists('botao')) {
            this.load.image('botao', 'assets/images/ui/botaoJogar.png');
        }

        // Botão "Configurações"
        if (!this.textures.exists('config')) {
            this.load.image('config', 'assets/images/ui/botaoConfig.png');
        }

        // Botão "Dicas"
        if (!this.textures.exists('botaoDicasMenu')) {
            this.load.image('botaoDicasMenu', 'assets/images/ui/botaoDicas.png');
        }

        // Música de fundo (somente se áudio estiver habilitado)
        if (!disableAudio && !this.cache.audio.exists('musicaFundo')) {
            this.load.audio('musicaFundo', 'assets/audio/musicaDeFundo.mp3');
        }
    }

    create() {
        const { width, height } = this.scale;

        // Verifica se o fundo foi carregado corretamente
        const fundoKey = this.textures.exists('fundo') ? 'fundo' : null;

        if (fundoKey) {
            this.add.image(width / 2, height / 2, fundoKey).setScale(1);
        } else {
            // Fallback: fundo preto caso a imagem falhe
            this.add.rectangle(width / 2, height / 2, width, height, 0x000000, 1);
        }

        // Botão "Jogar"
        this.criarBotaoMenu({
            key: 'botao',
            x: width / 2,
            y: 540,
            scale: 0.95,
            onClick: () => {
                const disableAudio =
                    typeof window !== 'undefined' && window.__SLAM_DISABLE_AUDIO__ === true;

                // Verifica se todos assets da cutscene estão carregados
                const hasCutsceneAssets =
                    this.textures.exists('cenaUm') &&
                    this.textures.exists('cenaDois') &&
                    this.textures.exists('cenaTres') &&
                    this.textures.exists('cenaQuatro') &&
                    this.textures.exists('cenaCinco') &&
                    this.textures.exists('botaoPular');

                // Se faltar asset (ex: erro no Pages), pula direto para jogo
                if (!hasCutsceneAssets) {
                    this.scene.start('WelcomeScene');
                    return;
                }

                // Se não houver áudio, inicia sem música
                if (disableAudio || !this.cache.audio.exists('musicaFundo')) {
                    this.scene.start('CutsceneInicial');
                    return;
                }

                // Cria música de fundo (loop)
                if (!this.menuMusic) {
                    this.menuMusic = this.sound.add('musicaFundo', { loop: true, volume: 0.5 });
                }

                // Garante que o áudio pode tocar (resume contexto)
                if (this.menuMusic && !this.menuMusic.isPlaying) {
                    this.sound.context.resume().then(() => {
                        this.menuMusic.play();
                    });
                }

                // Inicia cutscene
                this.scene.start('CutsceneInicial');
            }
        });

        // Botão "Configurações"
        this.criarBotaoMenu({
            key: 'config',
            x: width / 2,
            y: 650,
            scale: 0.95,
            onClick: () => {
                this.scene.start('EmDesenvolvimento'); // cena placeholder
            }
        });

        // Botão "Dicas"
        this.criarBotaoMenu({
            key: 'botaoDicasMenu',
            x: width / 2 + 5,
            y: height - 88,
            scale: 0.42,
            onClick: () => {
                this.scene.start('TelaDicas');
            }
        });

        // Logo do jogo
        const logoKey = this.textures.exists('logo') ? 'logo' : null;

        if (logoKey) {
            this.add.image(width / 2, height / 2 - 180, logoKey).setScale(0.8);
        }
    }

    criarBotaoMenu({ key, x, y, scale, onClick }) {
        // Cria botão interativo
        const botao = this.add.image(x, y, key)
            .setScale(scale)
            .setInteractive({
                useHandCursor: true, // cursor de mão
                pixelPerfect: true, // clique respeita transparência
                alphaTolerance: 1
            });

        botao.baseScale = scale; // guarda escala original

        // Efeito ao passar o mouse
        botao.on('pointerover', () => {
            this.iniciarTweenHover(botao, botao.baseScale * 1.08);
        });

        // Retorna ao normal ao sair
        botao.on('pointerout', () => {
            this.restaurarEscala(botao);
        });

        // Clique no botão
        botao.on('pointerdown', () => {
            this.restaurarEscala(botao);

            // Toca som de clique se existir
            if (this.cache.audio.exists('somBotoes')) {
                this.sound.play('somBotoes');
            }

            onClick(); // executa ação do botão
        });

        return botao;
    }

    iniciarTweenHover(botao, hoverScale) {
        // Interrompe animação anterior
        if (botao.hoverTween) {
            botao.hoverTween.stop();
        }

        // Animação de "pulsar"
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
        // Para animação de hover
        if (botao.hoverTween) {
            botao.hoverTween.stop();
            botao.hoverTween = null;
        }

        // Restaura escala original
        botao.setScale(botao.baseScale);
    }

    update() { } // Cena não possui lógica contínua
}