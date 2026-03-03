// Classe para criar uma caixa de diálogo com efeito de texto digitado e som de blip
class DialogueBox {
    constructor(scene, x, y, largura, config = {}) {
        this.scene = scene;

        // Configurações com valores padrão
        this.velocidade = config.velocidade || 40;
        this.indice = 0;
        this.textoCompleto = "";

        // Cria o objeto de texto para exibir o diálogo
        this.texto = scene.add.text(x, y, "", {
            fontSize: "30px",
            color: "#0f0c0c",
            wordWrap: { width: largura }
        });

        // cria o objeto de som aqui para evitar criar um novo a cada letra
        this.som = config.som 
        // Se um nome de som foi fornecido, tenta carregar o som; caso contrário, deixa como null
            ? scene.sound.add(config.som, { volume: 0.1 })
            : null;

            // Variável para controlar o timer do efeito de texto
        this.timer = null;

        // Configura os eventos de teclado para acelerar o texto enquanto a barra de espaço estiver pressionada
        scene.input.keyboard.on('keydown-SPACE', () => {
            if (this.timer) this.timer.delay = 10;
        });

        scene.input.keyboard.on('keyup-SPACE', () => {
            if (this.timer) this.timer.delay = this.velocidade;
        });
    }

    // Inicia o efeito de texto digitado com o texto completo fornecido
    iniciar(texto) {
        this.textoCompleto = texto;
        this.indice = 0;
        this.texto.setText("");

        // Se já houver um timer em andamento, remove-o antes de iniciar um novo
        if (this.timer) this.timer.remove();

        // Cria um novo timer para adicionar letras ao texto em intervalos regulares
        this.timer = this.scene.time.addEvent({
            delay: this.velocidade,
            callback: this.adicionarLetra,
            callbackScope: this,
            loop: true
        });
    }

    // Adiciona a próxima letra do texto completo ao objeto de texto e reproduz o som de blip, se configurado
    adicionarLetra() {
        if (this.indice < this.textoCompleto.length) {

            let letra = this.textoCompleto[this.indice];

            this.texto.setText(
                this.textoCompleto.substring(0, this.indice + 1)
            );

            // Reproduz o som de blip para cada letra, exceto espaços
            if (this.som && letra !== " ") {
                this.som.play();
            }

            // Incrementa o índice para a próxima letra
            this.indice++;

        } else {
            // Se o texto completo já foi exibido, remove o timer para parar de adicionar letras
            this.timer.remove();
        }
    }
}