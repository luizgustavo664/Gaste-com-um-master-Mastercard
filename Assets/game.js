var config = {
    type: Phaser.AUTO,
    width: 1024,
    height: 683,
    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

var game = new Phaser.Game(config);

var telaAtual = "menu";
var botaoJogar;
var botaoConfig;
var botaoVoltar;

function preload() {
    this.load.image('home', 'Assets/HOME_SCREEN.jpeg');
    this.load.image('dev', 'Assets/Fundo_2a_tela.png');
}

function create() {

    // Fundo inicial (menu)
    this.add.image(512, 341, 'home');

    // BOTÃO JOGAR
    botaoJogar = this.add.rectangle(512, 500, 300, 70, 0xe45b2b)
        .setInteractive({ useHandCursor: true });

    this.add.text(512, 500, "JOGAR", {
        fontSize: "28px",
        color: "#ffffff"
    }).setOrigin(0.5);

    // BOTÃO CONFIG
    botaoConfig = this.add.rectangle(512, 580, 280, 60, 0x394867)
        .setInteractive({ useHandCursor: true });

    this.add.text(512, 580, "CONFIGURAÇÕES", {
        fontSize: "20px",
        color: "#ffffff"
    }).setOrigin(0.5);

    // EVENTOS
    botaoJogar.on("pointerdown", trocarParaDev, this);
    botaoConfig.on("pointerdown", trocarParaDev, this);
}

function trocarParaDev() {

    this.children.removeAll();

    this.add.image(512, 341, 'dev');

    telaAtual = "dev";

    // BOTÃO VOLTAR (área invisível sobre botão da imagem)
    botaoVoltar = this.add.zone(512, 580, 400, 100)
        .setInteractive({ useHandCursor: true });

    botaoVoltar.on("pointerdown", voltarMenu, this);
}

function voltarMenu() {

    this.children.removeAll();

    this.add.image(512, 341, 'home');

    telaAtual = "menu";

    // recriar botões do menu
    botaoJogar = this.add.rectangle(512, 500, 300, 70, 0xe45b2b)
        .setInteractive({ useHandCursor: true });

    this.add.text(512, 500, "JOGAR", {
        fontSize: "28px",
        color: "#ffffff"
    }).setOrigin(0.5);

    botaoConfig = this.add.rectangle(512, 580, 280, 60, 0x394867)
        .setInteractive({ useHandCursor: true });

    this.add.text(512, 580, "CONFIGURAÇÕES", {
        fontSize: "20px",
        color: "#ffffff"
    }).setOrigin(0.5);

    botaoJogar.on("pointerdown", trocarParaDev, this);
    botaoConfig.on("pointerdown", trocarParaDev, this);
}

function update() {

}
