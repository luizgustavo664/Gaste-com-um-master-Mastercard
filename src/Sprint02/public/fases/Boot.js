// Cena de boot, onde são carregados os assets comuns a todas as cenas do jogo
class Boot extends Phaser.Scene {

    constructor() {
        super({ key: 'Boot' })
    }

    preload() {
        // Carrega TODOS os assets comuns utilizados por todas as cenas
        // Isso evita o erro "Texture key already in use"

        //Cenario base - ASSETS COMPARTILHADOS
        this.load.image('fundoBanco', 'assets/fundoBanco.png');
        this.load.image('desk', 'assets/desk.png');
        this.load.image('cabine', 'assets/bancoCabine.png');

        //Elementos gerais - ASSETS COMPARTILHADOS
        this.load.image('buttonNoRed', 'assets/MecPrincipal/buttonNoRed.png');
        this.load.image('buttonYesGreen', 'assets/MecPrincipal/buttonYesGreen.png');
        
        //Outros botoes
        this.load.image("notificacao", "assets/MecPrincipal/notificacao.png"); //usado em EmoFirstYes

        //Personagem - ASSETS COMPARTILHADOS
        this.load.image('npcEmo', 'assets/npcs/personagemEmo.png');

        //Elementos - ASSETS COMPARTILHADOS
        this.load.image('cartao', 'assets/cartao.png');
        this.load.image('caixaDialogo', 'assets/MecPrincipal/CaixaDialogoBlanck.png');
        this.load.image('maquininha', 'assets/MecPrincipal/maquininha.png');
        this.load.image('quadroDados', 'assets/MecPrincipal/quadroDados.png');
        this.load.image("buttonTouch", "assets/MecPrincipal/buttonTouch.png");
        this.load.image('dadosBancariosEmo', 'assets/npcs/Emo/dadosBancariosEmo.png');
        this.load.image('lupa', 'assets/MecPrincipal/lupa.png');
        this.load.image('erroCirculo', 'assets/MecPrincipal/erroCirculo.png');
        this.load.image('buttonHome', 'assets/MecPrincipal/buttonHome.png');
        this.load.image('ideia', 'assets/MecPrincipal/lightbulb.png');
        this.load.image('card', 'assets/MecPrincipal/creditCard.png');

        //Audio - ASSETS COMPARTILHADOS
        this.load.audio('blipEmo', 'assets/npcs/Emo/audioEmo.mp3');
        this.load.audio('bipMaquininha', 'assets/MecPrincipal/bipMaquininha.mp3');
        this.load.audio('musicaFundo', 'assets/Musica/musicaDeFundo.mp3');
    }

    create() {

        // corrigir caminho do cursor
        this.input.setDefaultCursor('url("assets/Menu/cursor.png"), pointer');
        
        // Inicia a primeira cena depois de carregar tudo
        this.scene.start('MenuInicial');
    }
}
