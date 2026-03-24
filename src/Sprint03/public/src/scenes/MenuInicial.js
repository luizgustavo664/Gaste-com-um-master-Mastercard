// Cena do menu principal: apresenta ao jogador as opções jogar/configuração
export default class MenuInicial extends Phaser.Scene {

    constructor() {
        // Define a chave da cena. Essa chave é usada para trocar de cena no jogo
        super({ key: 'MenuInicial' });
    }

    // Carrega os assets usados apenas no menu
    preload() {
        // Imagem de fundo da tela inicial
        this.load.image('fundo', 'assets/images/ui/telaInicialSemMenu.jpeg');

        // Botão de iniciar o jogo
        this.load.image('botao', 'assets/images/ui/botaoJogar.png');

        // Botão de configurações
        this.load.image('config', 'assets/images/ui/botaoConfig.png');
    }

    create() {
        // Obtém largura e altura da tela do jogo
        const { width, height } = this.scale;

        // Tenta recuperar a música caso já tenha sido criada anteriormente
        this.menuMusic = this.sound.get('musicaFundo');

        // Caso não exista ainda, cria o objeto de áudio
        if (!this.menuMusic) {
            this.menuMusic = this.sound.add('musicaFundo', { loop: true, volume: 0.5 });
        }

        // Inicia a música apenas se ela ainda não estiver tocando
        if (!this.menuMusic.isPlaying) {
            this.menuMusic.play();
        }

        // Adiciona a imagem de fundo centralizada na tela
        this.add.image(width / 2, height / 2, 'fundo').setScale(1);

        // Cria o botão jogar e posiciona na tela
        this.clicarMenu = this.add.image(width / 2, height / 1.5, 'botao').setScale(1);

        // Torna o botão interativo (permite clique e hover)
        this.clicarMenu.setInteractive();

        // Quando o mouse passa por cima do botão
        this.clicarMenu.on('pointerover', () => {

            // Se já existir uma animação de hover, interrompe
            if (this.tweenHover) this.tweenHover.stop();

            // Cria uma animação de "pulsação" aumentando e diminuindo o tamanho
            this.tweenHover = this.tweens.add({
                targets: this.clicarMenu,
                scaleX: 1.2,
                scaleY: 1.2,
                duration: 400,
                yoyo: true,
                repeat: -1
            });
        });

        // Quando o mouse sai do botão
        this.clicarMenu.on('pointerout', () => {

            // Para a animação de hover
            if (this.tweenHover) {
                this.tweenHover.stop();
                this.tweenHover = null;
            }

            // Retorna o botão ao tamanho normal
            this.clicarMenu.setScale(1);
        });

        // Quando o botão é clicado
        this.clicarMenu.on('pointerdown', () => {

            // Inicia o teste
            //this.scene.start("MinigameCarrinho");
            
            // Faz um fade out da câmera
            this.cameras.main.fadeOut(500, 0, 0, 0);

            // Após o fade terminar, troca para a cena de cutscene inicial
            // Após o fade terminar, inicia o Minigame (ou a Cutscene, dependendo do fluxo desejado)
            this.cameras.main.once("camerafadeoutcomplete", () => {
                this.scene.start("CutsceneInicial");
                
                // --- MODO TESTE: Indo direto para o Minigame ---
                this.scene.start("MinigameCarrinho");
                
                // Original:
                // this.scene.start("CutsceneInicial");
            });

        });

        // Cria o botão de configurações
        this.clicarConfig = this.add.image(width / 2, height / 1.25, 'config').setScale(1);

        // Torna o botão interativo
        this.clicarConfig.setInteractive();

        // Animação ao passar o mouse
        this.clicarConfig.on('pointerover', () => {

            // Interrompe animação anterior se existir
            if (this.tweenHover) this.tweenHover.stop();

            // Cria animação de destaque
            this.tweenHover = this.tweens.add({
                targets: this.clicarConfig,
                scaleX: 1.2,
                scaleY: 1.2,
                duration: 400,
                yoyo: true,
                repeat: -1
            });
        });

        // Quando o mouse sai do botão
        this.clicarConfig.on('pointerout', () => {

            // Para animação
            if (this.tweenHover) {
                this.tweenHover.stop();
                this.tweenHover = null;
            }

            // Volta ao tamanho padrão
            this.clicarConfig.setScale(1);
        });

        // Quando o botão é clicado
        this.clicarConfig.on('pointerdown', () => {

            // Troca para a cena que indica que a funcionalidade ainda está em desenvolvimento
            this.scene.start('EmDesenvolvimento');
        });
    }

    // Update não é utilizado nesta cena
    update() { }

}