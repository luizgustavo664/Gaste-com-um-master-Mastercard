// Criação da cena do menu inicial
class MenuInicial extends Phaser.Scene {
    // O construtor define a chave da cena, que é usada para referenciá-la em transições.
    constructor() {
        super({ key: 'MenuInicial' })
    }

    preload() {
        //Elementos específicos desta cena
        //this.load.image('cartao', 'assets/credit_card.png');
        this.load.image('fundo', 'assets/Menu/telaInicialSemMenu.jpeg')
        this.load.image('botao', 'assets/Menu/botaoJogar.png')
        this.load.image('config', 'assets/Menu/botaoConfig.png')

    }

    create() {

        //musica
        this.menuMusic = this.sound.add("musicaFundo", { loop: true, volume: 0.5 });
        this.menuMusic.play();
        
        // Adiciona o fundo do menu inicial
        this.add.image(larguraJogo / 2, alturaJogo / 2, 'fundo').setScale(1);

        //clicar em jogar
        this.clicarMenu = this.add.image(larguraJogo / 2, alturaJogo / 1.5, 'botao').setScale(1);
        // Configura a interatividade do botão "Jogar" e adiciona animação de hover
        this.clicarMenu.setInteractive();
        this.clicarMenu.on('pointerover', () => {

            // Se já houver uma animação de hover em andamento, pare-a antes de iniciar uma nova
            if (this.tweenHover) this.tweenHover.stop();

            this.tweenHover = this.tweens.add({
                targets: this.clicarMenu,
                // Aumenta a escala do botão para criar um efeito de destaque
                scaleX: 1.2,
                scaleY: 1.2,
                duration: 400,
                // O efeito de yoyo faz com que a animação volte ao estado original, criando um loop de destaque
                yoyo: true,
                repeat: -1
            });

        });


        // Configura o evento de pointerout para o botão "Jogar", que para a animação de hover e retorna a escala ao normal
        this.clicarMenu.on('pointerout', () => {

            if (this.tweenHover) {
                this.tweenHover.stop();
                this.tweenHover = null;
            }

            this.clicarMenu.setScale(1);
        });
        this.clicarMenu.on('pointerdown', () => {
            //Aqui vai para a cena do mecânica principal
            this.scene.start('Mecprinc', this.game);


        }, this);
        //clicar no config
        this.clicarConfig = this.add.image(larguraJogo / 2, alturaJogo / 1.25, 'config').setScale(1);
        this.clicarConfig.setInteractive();

        // Configura a interatividade do botão "Configurações" e adiciona animação de hover
        this.clicarConfig.on('pointerover', () => {

            // Se já houver uma animação de hover em andamento, pare-a antes de iniciar uma nova
            if (this.tweenHover) this.tweenHover.stop();

            // Inicia uma nova animação de hover para o botão "Configurações"
            this.tweenHover = this.tweens.add({
                targets: this.clicarConfig,
                // Aumenta a escala do botão para criar um efeito de destaque
                scaleX: 1.2,
                scaleY: 1.2,
                duration: 400,
                yoyo: true,
                repeat: -1
            });

        });

        // Configura o evento de pointerout para o botão "Configurações", que para a animação de hover e retorna a escala ao normal
        this.clicarConfig.on('pointerout', () => {

            if (this.tweenHover) {
                this.tweenHover.stop();
                this.tweenHover = null;
            }

            this.clicarConfig.setScale(1);
        });
        this.clicarConfig.on('pointerdown', () => {
            //Aqui vai para a tela em desenvolvimento
            this.scene.start('EmDesenvolvimento', this.game);

        }, this);
    }
    update() {
    }


}