// classe que exibe texto com efeito "máquina de escrever" e gerencia um pequeno sistema de diálogo
export default class DialogueBox {

    constructor(scene, x, y, largura, config = {}) {

        // referência da cena Phaser
        this.scene = scene;

        // velocidade de digitação (ms entre letras)
        this.velocidade = config.velocidade || 40;

        // som opcional que toca a cada letra
        const disableAudio =
            typeof window !== 'undefined' && window.__SLAM_DISABLE_AUDIO__ === true;

        this.som =
            !disableAudio && config.som && scene.cache.audio.exists(config.som)
                ? scene.sound.add(config.som, { volume: 0.1 })
                : null;

        // objeto de texto exibido na tela
        this.texto = scene.add.text(x, y, '', {
            fontSize: '30px',
            color: '#0f0c0c',
            wordWrap: { width: largura } // quebra automática de linha
        });

        // timer usado para o efeito de digitação
        this.timer = null;

        // lista de mensagens do diálogo
        this.messages = [];

        // índice da mensagem atual
        this.current = 0;

        // controla se o diálogo terminou
        this.finished = false;

        // função chamada quando o jogador pressiona espaço
        this.spaceDown = (event) => {

            // ignora repetição quando a tecla é segurada
            if (event && event.repeat) return;

            this.advance();
        };

        // registra o evento da tecla espaço
        scene.input.keyboard.on('keydown-SPACE', this.spaceDown);
    }

    iniciar(texts, onComplete) {

        // callback executado ao terminar todo o diálogo
        this.onComplete = onComplete;

        // garante que sempre seja um array de mensagens
        this.messages = Array.isArray(texts) ? texts : [texts];

        // reinicia o diálogo
        this.current = 0;
        this.finished = false;

        // inicia a primeira mensagem
        this.nextMessage();
    }

    nextMessage() {

        // se todas as mensagens já foram exibidas
        if (this.current >= this.messages.length) {

            // executa callback final
            // Evita executar o callback final mais de uma vez.
            if (!this.finished && this.onComplete) this.onComplete();

            this.finished = true;
            return;
        }

        // pega o texto completo da mensagem atual
        this.textoCompleto = this.messages[this.current];

        // reinicia índice de letras
        this.indice = 0;

        // texto que será exibido gradualmente
        this.currentText = '';

        // limpa o texto na tela
        this.texto.setText('');

        // inicia o efeito de digitação
        this.startTyping();
    }

    startTyping() {

        // remove timer anterior se existir
        if (this.timer) this.timer.remove();

        // cria timer que adiciona uma letra por vez
        this.timer = this.scene.time.addEvent({
            delay: this.velocidade,
            callback: this.adicionarLetra,
            callbackScope: this,
            loop: true
        });
    }

    adicionarLetra() {

        // enquanto ainda houver letras para mostrar
        if (this.indice < this.textoCompleto.length) {

            const letra = this.textoCompleto[this.indice];

            // adiciona letra ao texto atual
            this.currentText += letra;

            // atualiza o texto na tela
            this.texto.setText(this.currentText);

            // toca som se existir e se não for espaço
            if (this.som && letra !== ' ') this.som.play();

            this.indice++;

        } else {

            // quando terminar o texto, para o timer
            this.timer.remove();
            this.timer = null;
        }
    }

    advance() {

        // se o texto ainda está sendo digitado
        if (this.timer) {

            // para o efeito de digitação
            // Se ainda esta digitando, o clique apenas revela o texto inteiro.
            if (this.timer) this.timer.remove();

            // mostra o texto completo imediatamente
            this.texto.setText(this.textoCompleto);

            this.timer = null;

        } else {

            // avança para a próxima mensagem
            // Depois disso, o proximo clique realmente troca de mensagem.
            this.current++;
            this.nextMessage();
        }
    }

    destroy() {

        // remove timer ativo
        if (this.timer) this.timer.remove();

        // remove evento da tecla espaço
        this.scene.input.keyboard.off('keydown-SPACE', this.spaceDown);

        // destrói o objeto de texto
        this.texto.destroy();
    }
}
