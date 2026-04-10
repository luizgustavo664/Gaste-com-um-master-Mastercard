export default class ZoomableImageComponent {

    constructor(scene, image, options = {}) {

        // referência da cena Phaser
        this.scene = scene

        // origem do zoom, para evitar fechar a própria instância
        this.zoomSource = options.source || 'document'

        // imagem que terá o efeito de zoom
        this.image = image

        // salva posição original da imagem
        this.originalX = image.x
        this.originalY = image.y

        // salva escala original da imagem
        this.originalScaleX = image.scaleX
        this.originalScaleY = image.scaleY

        // fator de zoom (padrão = 3x)
        this.zoomFactor = options.zoomFactor ?? 3

        // elementos extras que devem acompanhar o zoom principal
        this.extraTargets = options.extraTargets ?? []

        this.extraTargetStates = this.extraTargets.map((target) => ({
            target,
            originalX: target.x,
            originalY: target.y,
            originalScaleX: target.scaleX,
            originalScaleY: target.scaleY,
            originalDepth: target.depth ?? 0
        }))

        // controla se a imagem está ampliada ou não
        this.isZoomed = false

        // torna a imagem clicável
        image.setInteractive({ cursor: 'pointer' })

        // ao clicar na imagem alterna entre zoom in e zoom out
        image.on('pointerdown', () => this.handleImageClick())

        this.scene.events.on('requestZoomOpen', this.handleSceneRequestZoomOpen, this)
    }

    // Fecha este zoom se outro zoom for solicitado na mesma cena.
    handleSceneRequestZoomOpen({ source } = {}) {
        if (source === this.zoomSource) return
        if (this.isZoomed) {
            this.zoomOut()
        }
    }

    handleImageClick() {

        // alterna entre ampliar e reduzir
        if (!this.isZoomed) {
            this.zoomIn()
        } else {
            this.zoomOut()
        }

    }

    playZoomSound() {
        if (!this.scene.cache.audio.exists('somPapel')) return
        this.scene.sound.play('somPapel')
    }

    zoomIn() {

        this.scene.events.emit('requestZoomOpen', { source: this.zoomSource })

        // evita executar se já estiver ampliado
        if (this.isZoomed) return

        this.isZoomed = true
        this.playZoomSound()

        // cria um fundo escuro por trás da imagem
        // O overlay ajuda a destacar o conteudo ampliado e tambem funciona
        // como area de clique para fechar o zoom.
        this.overlay = this.scene.add.rectangle(
            0,
            0,
            this.scene.scale.width,
            this.scene.scale.height,
            0x000000,
            0.5
        )
            .setOrigin(0)
            .setDepth(999) // fica atrás da imagem ampliada
            .setInteractive({ cursor: 'pointer' })

        // clicar no fundo também fecha o zoom
        this.overlay.on('pointerdown', () => this.zoomOut())

        // coloca a imagem acima do overlay
        this.image.setDepth(1000)

        this.extraTargetStates.forEach(({ target }) => {
            target.setDepth(1001)
        })

        // animação que move a imagem para o centro e aumenta o tamanho
        this.scene.tweens.add({
            targets: this.image,
            x: this.scene.scale.width / 2,
            y: this.scene.scale.height / 2,
            scaleX: this.originalScaleX * this.zoomFactor,
            scaleY: this.originalScaleY * this.zoomFactor,
            duration: 250,
            ease: 'Cubic.easeOut'
        })

        // Alvos extras acompanham o mesmo deslocamento para preservar a
        // composicao visual do conjunto ampliado.
        this.extraTargetStates.forEach((state) => {
            this.scene.tweens.add({
                targets: state.target,
                x: this.scene.scale.width / 2 + ((state.originalX - this.originalX) * this.zoomFactor),
                y: this.scene.scale.height / 2 + ((state.originalY - this.originalY) * this.zoomFactor),
                scaleX: state.originalScaleX * this.zoomFactor,
                scaleY: state.originalScaleY * this.zoomFactor,
                duration: 250,
                ease: 'Cubic.easeOut'
            })
        })

        // dispara evento avisando que o zoom foi aberto
        // A cena pode ouvir esse evento para continuar o fluxo apos o zoom.
        this.scene.events.emit('zoomOpened', { source: this.zoomSource })

    }

    zoomOut() {

        // evita executar se já estiver no estado normal
        if (!this.isZoomed) return

        this.playZoomSound()

        // animação para voltar ao tamanho e posição original
        this.scene.tweens.add({
            targets: this.image,
            x: this.originalX,
            y: this.originalY,
            scaleX: this.originalScaleX,
            scaleY: this.originalScaleY,
            duration: 250,
            ease: 'Cubic.easeOut',

            // quando terminar a animação
            onComplete: () => {

                // remove o fundo escuro
                this.overlay.destroy()

                // volta o depth da imagem ao normal
                this.image.setDepth(0)

                this.extraTargetStates.forEach((state) => {
                    state.target.setDepth(state.originalDepth)
                })

                // marca que não está mais ampliada
                this.isZoomed = false

                // dispara evento avisando que o zoom foi fechado
                this.scene.events.emit('zoomClosed', { source: this.zoomSource })

            }
        })

        this.extraTargetStates.forEach((state) => {
            this.scene.tweens.add({
                targets: state.target,
                x: state.originalX,
                y: state.originalY,
                scaleX: state.originalScaleX,
                scaleY: state.originalScaleY,
                duration: 250,
                ease: 'Cubic.easeOut'
            })
        })

    }
}
