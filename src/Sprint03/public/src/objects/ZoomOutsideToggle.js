export default class ZoomableImageComponent {

    constructor(scene, image, options = {}) {

        this.scene = scene
        this.image = image

        this.originalX = image.x
        this.originalY = image.y
        this.originalScaleX = image.scaleX
        this.originalScaleY = image.scaleY

        this.zoomFactor = options.zoomFactor ?? 3

        this.isZoomed = false

        image.setInteractive({ cursor: 'pointer' })
        image.on('pointerdown', () => this.handleImageClick())

    }

    handleImageClick() {

        if (!this.isZoomed) {
            this.zoomIn()
        } else {
            this.zoomOut()
        }

    }

    zoomIn() {

        if (this.isZoomed) return
        this.isZoomed = true

        this.overlay = this.scene.add.rectangle(
            0,
            0,
            this.scene.scale.width,
            this.scene.scale.height,
            0x000000,
            0.5
        )
            .setOrigin(0)
            .setDepth(999)
            .setInteractive({ cursor: 'pointer' })

        this.overlay.on('pointerdown', () => this.zoomOut())

        this.image.setDepth(1000)

        this.scene.tweens.add({
            targets: this.image,
            x: this.scene.scale.width / 2,
            y: this.scene.scale.height / 2,
            scaleX: this.originalScaleX * this.zoomFactor,
            scaleY: this.originalScaleY * this.zoomFactor,
            duration: 250,
            ease: 'Cubic.easeOut'
        })

        this.scene.events.emit('zoomOpened')

    }

    zoomOut() {

        if (!this.isZoomed) return

        this.scene.tweens.add({
            targets: this.image,
            x: this.originalX,
            y: this.originalY,
            scaleX: this.originalScaleX,
            scaleY: this.originalScaleY,
            duration: 250,
            ease: 'Cubic.easeOut',
            onComplete: () => {

                this.overlay.destroy()
                this.image.setDepth(0)

                this.isZoomed = false

                // dispara evento para a scene
                this.scene.events.emit('zoomClosed')

            }
        })

    }
}