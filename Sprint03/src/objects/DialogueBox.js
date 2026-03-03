// classe que exibe texto com efeito "máquina de escrever" e gerencia um pequeno sistema de diálogo
export default class DialogueBox {
    constructor(scene, x, y, largura, config = {}) {
        this.scene = scene;
        this.velocidade = config.velocidade || 40;
        this.som = config.som ? scene.sound.add(config.som, { volume: 0.1 }) : null;
        this.texto = scene.add.text(x, y, '', { fontSize: '30px', color: '#0f0c0c', wordWrap: { width: largura } });
        this.timer = null;
        this.messages = [];
        this.current = 0;

        this.pointerListener = () => this.advance();
        scene.input.on('pointerdown', this.pointerListener);

        this.spaceDown = () => {
            if (this.timer) this.timer.delay = 10;
        };
        this.spaceUp = () => {
            if (this.timer) this.timer.delay = this.velocidade;
        };
        scene.input.keyboard.on('keydown-SPACE', this.spaceDown);
        scene.input.keyboard.on('keyup-SPACE', this.spaceUp);
    }

    iniciar(texts, onComplete) {
        this.onComplete = onComplete;
        this.messages = Array.isArray(texts) ? texts : [texts];
        this.current = 0;
        this.nextMessage();
    }

    nextMessage() {
        if (this.current >= this.messages.length) {
            if (this.onComplete) this.onComplete();
            return;
        }
        this.textoCompleto = this.messages[this.current];
        this.indice = 0;
        this.currentText = '';
        this.texto.setText('');
        this.startTyping();
    }

    startTyping() {
        if (this.timer) this.timer.remove();
        this.timer = this.scene.time.addEvent({
            delay: this.velocidade,
            callback: this.adicionarLetra,
            callbackScope: this,
            loop: true
        });
    }

    adicionarLetra() {
        if (this.indice < this.textoCompleto.length) {
            const letra = this.textoCompleto[this.indice];
            this.currentText += letra;
            this.texto.setText(this.currentText);
            if (this.som && letra !== ' ') this.som.play();
            this.indice++;
        } else {
            this.timer.remove();
            this.timer = null;
        }
    }

    advance() {
        if (this.timer) {
            if (this.timer) this.timer.remove();
            this.texto.setText(this.textoCompleto);
            this.timer = null;
        } else {
            this.current++;
            this.nextMessage();
        }
    }

    destroy() {
        if (this.timer) this.timer.remove();
        this.scene.input.off('pointerdown', this.pointerListener);
        this.scene.input.keyboard.off('keydown-SPACE', this.spaceDown);
        this.scene.input.keyboard.off('keyup-SPACE', this.spaceUp);
        this.texto.destroy();
    }
}