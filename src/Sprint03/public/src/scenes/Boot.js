// Cena de boot: executa uma vez no início para carregar todos os assets compartilhados
// Manter texturas, áudio e cursores comuns em um único lugar evita
// recarregamentos e conflitos de chave em cenas posteriores.
export default class Boot extends Phaser.Scene {

    constructor() {
        super({ key: 'Boot' }); // chave da cena usada nas transições
    }

    // preload() é chamado automaticamente antes de create(); carregue assets aqui.
    preload() {
        // carrega imagens e áudios usados por várias cenas
        // fazer isso aqui evita erros de "Texture key already in use" mais tarde

        //Cenario base - ASSETS COMPARTILHADOS
        this.load.image('fundoBanco', 'assets/images/cenarios/fundoBanco.png');
        this.load.image('desk', 'assets/images/cenarios/desk.png');
        this.load.image('cabine', 'assets/images/cenarios/bancoCabine.png');

        //Elementos gerais - ASSETS COMPARTILHADOS
        this.load.image('buttonNoRed', 'assets/images/ui/buttonNoRed.png');
        this.load.image('buttonYesGreen', 'assets/images/ui/buttonYesGreen.png');
        
        //Outros botoes
        this.load.image("notificacao", "assets/images/ui/notificacao.png"); //usado em EmoFirstYes

        //Personagem - ASSETS COMPARTILHADOS
        this.load.image('npcEmo', 'assets/images/personagens/personagemEmo.png');

        //Elementos - ASSETS COMPARTILHADOS
        this.load.image('cartao', 'assets/images/ui/cartao.png');
        this.load.image('caixaDialogo', 'assets/images/ui/CaixaDialogoBlanck.png');
        this.load.image('maquininha', 'assets/images/ui/maquininha.png');
        this.load.image('quadroDados', 'assets/images/ui/quadroDados.png');
        this.load.image("buttonTouch", "assets/images/ui/buttonTouch.png");
        this.load.image('dadosBancariosEmo', 'assets/images/personagens/dadosBancariosEmo.png');
        this.load.image('lupa', 'assets/images/ui/lupa.png');
        this.load.image('erroCirculo', 'assets/images/ui/erroCirculo.png');
        this.load.image('buttonHome', 'assets/images/ui/buttonHome.png');
        this.load.image('ideia', 'assets/images/ui/lightbulb.png');
        this.load.image('card', 'assets/images/ui/creditCard.png');

        //Audio - ASSETS COMPARTILHADOS
        this.load.audio('blipEmo', 'assets/audio/audioEmo.mp3');
        this.load.audio('bipMaquininha', 'assets/audio/bipMaquininha.mp3');
        this.load.audio('musicaFundo', 'assets/audio/musicaDeFundo.mp3');
    }

    create() {
        // ajustar cursor padrão para uma imagem personalizada
        this.input.setDefaultCursor('url("assets/images/ui/cursor.png"), pointer');
        
        // iniciar imediatamente o menu assim que o carregamento terminar
        this.scene.start('MenuInicial');
    }
}
