// Renderiza os frames estáticos da cutscene em camadas.
// Cada novo frame recebe depth maior para manter o efeito de sobreposição.
class CutsceneFrameManager {

    constructor(scene, frameConfigs) {
        // referência para a cena Phaser
        this.scene = scene;

        // configuração de todos os frames da cutscene
        this.frameConfigs = frameConfigs;

        // guarda os frames já criados (caso seja necessário manipular depois)
        this.createdFrames = [];
    }

    showFrame(frameIndex) {

        // pega a configuração do frame atual
        const frameConfig = this.frameConfigs[frameIndex];

        // se não existir configuração, encerra
        if (!frameConfig) {
            return null;
        }

        // cria a imagem do frame na cena
        const frameImage = this.scene.add
            .image(frameConfig.x, frameConfig.y, frameConfig.assetKey)
            .setOrigin(0.5) // centraliza a imagem
            .setDepth(frameConfig.depth) // controla a ordem de sobreposição
            .setAlpha(0); // começa invisível para fazer fade-in

        // salva o frame criado
        this.createdFrames.push(frameImage);

        // O fade-in mantém continuidade visual entre as etapas sem remover as anteriores.
        this.scene.tweens.add({
            targets: frameImage,
            alpha: frameConfig.targetAlpha,
            duration: frameConfig.fadeInDurationMs,
            ease: 'Sine.easeInOut'
        });

        return frameImage;
    }
}

// Controla reprodução e corte de áudio por etapa.
class CutsceneAudioManager {

    constructor(scene) {
        this.scene = scene;

        // sons atualmente ativos
        this.activeSounds = [];

        // timers ativos usados para parar sons
        this.activeTimers = [];
    }

    playSceneAudio(audioConfig) {

        // para qualquer áudio anterior
        this.stopAllAudio();

        if (!audioConfig) {
            return;
        }

        // modo sequencial (sons um após o outro)
        if (audioConfig.mode === 'sequence') {
            this.playSequentialAudio(audioConfig.clips || []);
            return;
        }

        // modo simultâneo (sons iniciam juntos)
        this.playSimultaneousAudio(audioConfig.soundKeys || []);
    }

    playSequentialAudio(clips) {

        // filtra apenas clipes válidos
        const validClips = clips.filter((clip) => (
            clip
            && clip.soundKey
            && this.scene.cache.audio.exists(clip.soundKey)
            && clip.durationMs > 0
        ));

        // função que toca um clipe e agenda o próximo
        const playNextClip = (clipIndex) => {

            if (clipIndex >= validClips.length) {
                return;
            }

            const clip = validClips[clipIndex];

            // cria instância do som
            const soundInstance = this.scene.sound.add(clip.soundKey);

            this.activeSounds.push(soundInstance);

            soundInstance.play();

            // timer para parar o som após a duração definida
            const stopTimer = this.scene.time.delayedCall(clip.durationMs, () => {

                if (soundInstance.isPlaying) {
                    soundInstance.stop();
                }

                soundInstance.destroy();

                // remove da lista de sons ativos
                this.activeSounds = this.activeSounds.filter((activeSound) => activeSound !== soundInstance);

                // toca o próximo clipe
                playNextClip(clipIndex + 1);
            });

            this.activeTimers.push(stopTimer);
        };

        // inicia a sequência
        playNextClip(0);
    }

    playSimultaneousAudio(soundKeys) {

        // toca todos os sons ao mesmo tempo
        soundKeys.forEach((soundKey) => {

            if (!this.scene.cache.audio.exists(soundKey)) {
                return;
            }

            const soundInstance = this.scene.sound.add(soundKey);

            this.activeSounds.push(soundInstance);

            soundInstance.play();
        });
    }

    stopAllAudio() {

        // remove timers ativos
        this.activeTimers.forEach((timer) => timer.remove(false));
        this.activeTimers = [];

        // para e destrói todos os sons
        this.activeSounds.forEach((soundInstance) => {

            if (soundInstance.isPlaying) {
                soundInstance.stop();
            }

            soundInstance.destroy();
        });

        this.activeSounds = [];
    }
}

// Coordena o avanço das cenas com duração fixa e sincronização de áudio.
class CutsceneSequenceController {

    constructor(scene, frameManager, audioManager, frameConfigs, options = {}) {

        this.scene = scene;
        this.frameManager = frameManager;
        this.audioManager = audioManager;
        this.frameConfigs = frameConfigs;

        // duração de cada etapa da cutscene
        this.sceneDurationMs = options.sceneDurationMs || 8000;

        // índice do frame atual
        this.currentFrameIndex = 0;

        // indica se a sequência já terminou
        this.finished = false;

        // função chamada ao final da sequência
        this.onSequenceComplete = options.onSequenceComplete || (() => {});

        this.sceneTimer = null;
    }

    startSequence() {

        // inicia a sequência de frames
        this.showNextFrame();
    }

    showNextFrame() {

        // se acabou a lista de frames, finaliza
        if (this.currentFrameIndex >= this.frameConfigs.length) {
            this.finishSequence();
            return;
        }

        const activeFrameConfig = this.frameConfigs[this.currentFrameIndex];

        // mostra o frame
        this.frameManager.showFrame(this.currentFrameIndex);

        // Imagem e áudio iniciam juntos no começo da etapa.
        this.audioManager.playSceneAudio(activeFrameConfig.audioConfig);

        this.currentFrameIndex += 1;

        // agenda o próximo frame
        this.sceneTimer = this.scene.time.delayedCall(
            this.sceneDurationMs,
            () => this.showNextFrame()
        );
    }

    skipSequence() {

        // impede múltiplos skips
        if (this.finished) {
            return;
        }

        // remove o timer atual
        if (this.sceneTimer) {
            this.sceneTimer.remove(false);
            this.sceneTimer = null;
        }

        // para o áudio
        this.audioManager.stopAllAudio();

        this.finishSequence();
    }

    finishSequence() {

        if (this.finished) {
            return;
        }

        this.finished = true;

        // garante que nenhum som fique tocando
        this.audioManager.stopAllAudio();

        // executa callback final
        this.onSequenceComplete();
    }
}

// Cena principal da cutscene inicial.
export default class CutsceneInicial extends Phaser.Scene {

    constructor() {

        super({ key: 'CutsceneInicial' });

        // resolução base usada pela cutscene
        this.cutsceneResolution = { width: 1280, height: 853 };

        // duração de cada etapa
        this.sceneDurationMs = 8000;

        // configuração declarativa dos frames da cutscene
        this.frameConfigs = [

            // cada objeto representa uma etapa da cutscene
            {
                assetKey: 'cenaUm',

                // configuração de áudio da cena
                audioConfig: {
                    mode: 'sequence',
                    clips: [
                        { soundKey: 'despertador', durationMs: 3000 },
                        { soundKey: 'somSusto', durationMs: 1000 },
                        { soundKey: 'arrumandoCama', durationMs: 4000 }
                    ]
                },

                fadeInDurationMs: 1100,
                targetAlpha: 1,
                depth: 10,
                x: 640,
                y: 426
            },

            {
                assetKey: 'cenaDois',

                audioConfig: {
                    mode: 'sequence',
                    clips: [
                        { soundKey: 'correndo', durationMs: 5000 },
                        { soundKey: 'abrindoCarro', durationMs: 3000 }
                    ]
                },

                fadeInDurationMs: 1100,
                targetAlpha: 1,
                depth: 20,
                x: 640,
                y: 426
            },

            {
                assetKey: 'cenaTres',

                audioConfig: {
                    mode: 'simultaneous',
                    soundKeys: ['somCarroAndando', 'somEngarrafamento']
                },

                fadeInDurationMs: 1200,
                targetAlpha: 1,
                depth: 30,
                x: 640,
                y: 426
            },

            {
                assetKey: 'cenaQuatro',

                audioConfig: {
                    mode: 'simultaneous',
                    soundKeys: ['somTrabalho', 'somAlivio']
                },

                fadeInDurationMs: 1200,
                targetAlpha: 1,
                depth: 40,
                x: 640,
                y: 426
            },

            {
                assetKey: 'cenaCinco',

                audioConfig: {
                    mode: 'simultaneous',
                    soundKeys: ['somElevador']
                },

                fadeInDurationMs: 1300,
                targetAlpha: 1,
                depth: 50,
                x: 640,
                y: 426
            }
        ];

        // referências aos gerenciadores da cutscene
        this.frameManager = null;
        this.audioManager = null;
        this.sequenceController = null;

        // botão de pular
        this.skipLabel = null;

        // tween de animação do botão
        this.skipHoverTween = null;
    }

    create() {

        // cria fundo preto da cutscene
        this.createOverlayBackground();

        // inicializa controladores de frame e áudio
        this.createCutsceneControllers();

        // cria botão de pular cutscene
        this.createSkipControls();

        // inicia a sequência
        this.sequenceController.startSequence();
    }

    createOverlayBackground() {

        // fundo preto que cobre toda a tela
        this.add
            .rectangle(0, 0, this.cutsceneResolution.width, this.cutsceneResolution.height, 0x000000)
            .setOrigin(0)
            .setDepth(0)
            .setAlpha(1);
    }

    createCutsceneControllers() {

        // centraliza todos os frames da cutscene
        const centeredFrameConfigs = this.frameConfigs.map((frameConfig) => ({
            ...frameConfig,
            x: this.cutsceneResolution.width * 0.5,
            y: this.cutsceneResolution.height * 0.5
        }));

        // cria gerenciadores
        this.audioManager = new CutsceneAudioManager(this);
        this.frameManager = new CutsceneFrameManager(this, centeredFrameConfigs);

        // controlador principal da sequência
        this.sequenceController = new CutsceneSequenceController(
            this,
            this.frameManager,
            this.audioManager,
            centeredFrameConfigs,
            {
                sceneDurationMs: this.sceneDurationMs,
                onSequenceComplete: () => this.handleSequenceComplete()
            }
        );
    }

    createSkipControls() {

        const buttonMarginRight = 24;
        const buttonMarginBottom = 1;

        const botaoPularKey = this.textures.exists('botaoPular')
            ? 'botaoPular'
            : (this.textures.exists('botaoPularFallback') ? 'botaoPularFallback' : null);

        if (!botaoPularKey) {
            // Se o asset do botão não carregar, ainda permite pular pelo clique em qualquer lugar.
            this.input.once('pointerdown', () => this.sequenceController.skipSequence());
            return;
        }

        // cria botão de pular cutscene
        this.skipLabel = this.add
            .image(this.scale.width - buttonMarginRight, this.scale.height - buttonMarginBottom, botaoPularKey)
            .setScale(0.25)
            .setOrigin(1, 1)
            .setDepth(200)
            .setAlpha(0.85)
            .setInteractive();

        // efeito visual ao passar o mouse
        this.skipLabel.on('pointerover', () => {

            this.skipLabel.setAlpha(1);

            if (this.skipHoverTween) {
                this.skipHoverTween.stop();
            }

            this.skipHoverTween = this.tweens.add({
                targets: this.skipLabel,
                scaleX: 0.27,
                scaleY: 0.27,
                duration: 250,
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut'
            });
        });

        this.skipLabel.on('pointerout', () => {

            this.skipLabel.setAlpha(0.85);

            if (this.skipHoverTween) {
                this.skipHoverTween.stop();
                this.skipHoverTween = null;
            }

            this.skipLabel.setScale(0.25);
        });

        // ao clicar, pula a cutscene
        this.skipLabel.on('pointerdown', () => {
            this.sequenceController.skipSequence();
        });
    }

    handleSequenceComplete() {

        // limpa animação do botão
        if (this.skipHoverTween) {
            this.skipHoverTween.stop();
            this.skipHoverTween = null;
        }

        // remove botão
        if (this.skipLabel) {
            this.skipLabel.destroy();
            this.skipLabel = null;
        }

        // transição final para próxima cena
        this.time.delayedCall(700, () => {

            this.cameras.main.fadeOut(900, 0, 0, 0);

            this.cameras.main.once('camerafadeoutcomplete', () => {

                this.scene.start('WelcomeScene');

            });

        });
    }
}
