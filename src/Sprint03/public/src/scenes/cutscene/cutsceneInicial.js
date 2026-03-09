// Renderiza os frames estáticos da cutscene em camadas.
// Cada novo frame recebe depth maior para manter o efeito de sobreposição.
class CutsceneFrameManager {
    constructor(scene, frameConfigs) {
        this.scene = scene;
        this.frameConfigs = frameConfigs;
        this.createdFrames = [];
    }

    showFrame(frameIndex) {
        const frameConfig = this.frameConfigs[frameIndex];

        if (!frameConfig) {
            return null;
        }

        const frameImage = this.scene.add
            .image(frameConfig.x, frameConfig.y, frameConfig.assetKey)
            .setOrigin(0.5)
            .setDepth(frameConfig.depth)
            .setAlpha(0);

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
// Suporta:
// - modo sequencial (clipes em ordem com duração definida)
// - modo simultâneo (vários sons iniciam juntos e param no fim da etapa)
class CutsceneAudioManager {
    constructor(scene) {
        this.scene = scene;
        this.activeSounds = [];
        this.activeTimers = [];
    }

    playSceneAudio(audioConfig) {
        this.stopAllAudio();

        if (!audioConfig) {
            return;
        }

        if (audioConfig.mode === 'sequence') {
            this.playSequentialAudio(audioConfig.clips || []);
            return;
        }

        this.playSimultaneousAudio(audioConfig.soundKeys || []);
    }

    playSequentialAudio(clips) {
        const validClips = clips.filter((clip) => (
            clip
            && clip.soundKey
            && this.scene.cache.audio.exists(clip.soundKey)
            && clip.durationMs > 0
        ));

        const playNextClip = (clipIndex) => {
            if (clipIndex >= validClips.length) {
                return;
            }

            const clip = validClips[clipIndex];
            const soundInstance = this.scene.sound.add(clip.soundKey);
            this.activeSounds.push(soundInstance);
            soundInstance.play();

            // Cada trecho da cenaUm tem duração forçada por código (3s, 1s, 4s).
            const stopTimer = this.scene.time.delayedCall(clip.durationMs, () => {
                if (soundInstance.isPlaying) {
                    soundInstance.stop();
                }
                soundInstance.destroy();
                this.activeSounds = this.activeSounds.filter((activeSound) => activeSound !== soundInstance);
                playNextClip(clipIndex + 1);
            });

            this.activeTimers.push(stopTimer);
        };

        playNextClip(0);
    }

    playSimultaneousAudio(soundKeys) {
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
        this.activeTimers.forEach((timer) => timer.remove(false));
        this.activeTimers = [];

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
        this.sceneDurationMs = options.sceneDurationMs || 8000;
        this.currentFrameIndex = 0;
        this.finished = false;
        this.onSequenceComplete = options.onSequenceComplete || (() => {});
        this.sceneTimer = null;
    }

    startSequence() {
        this.showNextFrame();
    }

    showNextFrame() {
        if (this.currentFrameIndex >= this.frameConfigs.length) {
            this.finishSequence();
            return;
        }

        const activeFrameConfig = this.frameConfigs[this.currentFrameIndex];
        this.frameManager.showFrame(this.currentFrameIndex);

        // Imagem e áudio iniciam juntos no começo da etapa.
        this.audioManager.playSceneAudio(activeFrameConfig.audioConfig);
        this.currentFrameIndex += 1;

        // Cada etapa permanece 8 segundos antes de avançar para a próxima.
        this.sceneTimer = this.scene.time.delayedCall(this.sceneDurationMs, () => this.showNextFrame());
    }

    skipSequence() {
        if (this.finished) {
            return;
        }

        if (this.sceneTimer) {
            this.sceneTimer.remove(false);
            this.sceneTimer = null;
        }

        this.audioManager.stopAllAudio();
        this.finishSequence();
    }

    finishSequence() {
        if (this.finished) {
            return;
        }

        this.finished = true;
        this.audioManager.stopAllAudio();
        this.onSequenceComplete();
    }
}

// Cena principal da cutscene inicial.
// Estrutura declarativa em frameConfigs facilita manutenção da ordem, imagem e áudio de cada etapa.
export default class CutsceneInicial extends Phaser.Scene {
    constructor() {
        super({ key: 'CutsceneInicial' });
        this.cutsceneResolution = { width: 1280, height: 853 };
        this.sceneDurationMs = 8000;

        this.frameConfigs = [
            {
                assetKey: 'cenaUm',
                // cenaUm: sequência obrigatória dentro dos 8s (3s + 1s + 4s).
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
                    // cenaDois: sons separados para evitar sobreposição.
                    // 5s de correndo + 3s de abrindoCarro = 8s totais da etapa.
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

        this.frameManager = null;
        this.audioManager = null;
        this.sequenceController = null;
        this.skipLabel = null;
        this.skipHoverTween = null;
    }

    create() {
        this.createOverlayBackground();
        this.createCutsceneControllers();
        this.createSkipControls();

        this.sequenceController.startSequence();
    }

    createOverlayBackground() {
        this.add
            .rectangle(0, 0, this.cutsceneResolution.width, this.cutsceneResolution.height, 0x000000)
            .setOrigin(0)
            .setDepth(0)
            .setAlpha(1);
    }

    createCutsceneControllers() {
        // As imagens já estão na resolução correta; apenas centralizamos no viewport do jogo.
        const centeredFrameConfigs = this.frameConfigs.map((frameConfig) => ({
            ...frameConfig,
            x: this.cutsceneResolution.width * 0.5,
            y: this.cutsceneResolution.height * 0.5
        }));

        this.audioManager = new CutsceneAudioManager(this);
        this.frameManager = new CutsceneFrameManager(this, centeredFrameConfigs);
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

        // O botão de pular é imagem para manter consistência visual com os demais elementos da cutscene.
        this.skipLabel = this.add
            // Posição no canto inferior direito usando largura/altura da tela com pequena margem.
            // Y foi reduzido para aproximar o botão da borda inferior sem encostar nela.
            .image(this.scale.width - buttonMarginRight, this.scale.height - buttonMarginBottom, 'botaoPular')
            // A arte original é grande; reduzimos a escala para manter o botão discreto e legível.
            .setScale(0.25)
            .setOrigin(1, 1)
            .setDepth(200)
            .setAlpha(0.85)
            // Não usamos hand cursor aqui para preservar o cursor customizado definido no Boot.
            .setInteractive();

        // Mantém feedback visual de hover para indicar que o botão é clicável.
        this.skipLabel.on('pointerover', () => {
            this.skipLabel.setAlpha(1);
            // Hover animado sem trocar cursor: pulso leve para destacar o botão.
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

        // A ação de pular permanece exatamente a mesma: dispara o skip da sequência.
        // A interação continua no próprio objeto de imagem via pointerdown.
        this.skipLabel.on('pointerdown', () => {
            this.sequenceController.skipSequence();
        });
    }

    handleSequenceComplete() {
        if (this.skipHoverTween) {
            this.skipHoverTween.stop();
            this.skipHoverTween = null;
        }

        if (this.skipLabel) {
            this.skipLabel.destroy();
            this.skipLabel = null;
        }

        // Transição final após a última etapa da cutscene.
        this.time.delayedCall(700, () => {
            this.cameras.main.fadeOut(900, 0, 0, 0);
            this.cameras.main.once('camerafadeoutcomplete', () => {
                this.scene.start('WelcomeScene');
            });
        });
    }
}
