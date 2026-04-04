// Cena de boot: executa uma vez no início para carregar todos os assets compartilhados
// Manter texturas, áudio e cursores comuns em um único lugar evita
// recarregamentos e conflitos de chave em cenas posteriores.

import { DEBUG, DEBUG_SCENE } from '../config/debugConfig.js';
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
        this.load.image('buttonBack', 'assets/images/Botões m1/botão voltar 1.png');

        //Personagem - ASSETS COMPARTILHADOS
        this.load.image('npcEmo', 'assets/images/personagens/personagemEmo.png');

        // Cutscene inicial (imagens):
        // os frames já estão na resolução final do jogo; apenas carregamos as texturas.
        this.load.image('cenaUm', 'assets/images/cutscene/cenaUm.png');
        this.load.image('cenaDois', 'assets/images/cutscene/cenaDois.png');
        this.load.image('cenaTres', 'assets/images/cutscene/cenaTres.png');
        this.load.image('cenaQuatro', 'assets/images/cutscene/cenaQuatro.png');
        this.load.image('cenaCinco', 'assets/images/cutscene/cenaCinco.png');
        // Botão visual para pular cutscene (substitui o texto antigo).
        this.load.image('botaoPular', 'assets/images/cutscene/botao-pular.png');
        // Cutscene inicial (áudios):
        // cada arquivo é carregado separadamente para permitir controle fino de duração por código.
        // Observação: no projeto a pasta é "sonsdojogo" (sem espaço no caminho físico).
        this.load.audio('despertador', 'assets/images/cutscene/sonsdojogo/cenaAcordando/despertador.mp3');
        this.load.audio('somSusto', 'assets/images/cutscene/sonsdojogo/cenaAcordando/somSusto.mp3');
        this.load.audio('arrumandoCama', 'assets/images/cutscene/sonsdojogo/cenaAcordando/arrumandoCama.mp3');
        this.load.audio('correndo', 'assets/images/cutscene/sonsdojogo/cenaCarro/correndo.mp3');
        this.load.audio('abrindoCarro', 'assets/images/cutscene/sonsdojogo/cenaCarro/abrindoCarro.mp3');
        this.load.audio('somCarroAndando', 'assets/images/cutscene/sonsdojogo/cenaTransito/somCarroAndando.mp3');
        this.load.audio('somEngarrafamento', 'assets/images/cutscene/sonsdojogo/cenaTransito/engarrafamento.mp3');
        this.load.audio('somTrabalho', 'assets/images/cutscene/sonsdojogo/cenaTrabalho/somTrabalho.mp3');
        this.load.audio('somAlivio', 'assets/images/cutscene/sonsdojogo/cenaTrabalho/somAlivio.mp3');
        this.load.audio('somElevador', 'assets/images/cutscene/sonsdojogo/cenaElevador/somElevador.mp3');

        //Elementos - ASSETS COMPARTILHADOS
        this.load.image('cartao', 'assets/images/ui/cartao.png');
        this.load.image('caixaDialogo', 'assets/images/ui/CaixaDialogoBlanck.png');
        this.load.image('maquininha', 'assets/images/ui/maquininha.png');
        this.load.image('quadroDados', 'assets/images/ui/quadroDados.png');
        this.load.image("buttonTouch", "assets/images/ui/buttonTouch.png");
        this.load.image('dadosBancariosEmo', 'assets/images/ui/quadroDados.png');
        this.load.image('lupa', 'assets/images/ui/lupa.png');
        this.load.image('erroCirculo', 'assets/images/ui/erroCirculo.png');
        this.load.image('buttonHome', 'assets/images/ui/buttonHome.png');
        this.load.image('ideia', 'assets/images/ui/lightbulb.png');
        this.load.image('card', 'assets/images/ui/creditCard.png');
        this.load.image('seta', 'assets/images/ui/seta.png');
        this.load.image('KatiaDados', 'assets/images/ui/KatiaDados.png');
        this.load.image('celular', 'assets/images/programacaoCelular/celular.png');
        this.load.image('appCredito', 'assets/images/programacaoCelular/appCredito.png');
        this.load.image('appDebito', 'assets/images/programacaoCelular/appDebito.png');
        this.load.image('appJuros', 'assets/images/programacaoCelular/appJuros.png');
        this.load.image('appPrePago', 'assets/images/programacaoCelular/appPrePago.png');
        this.load.image('livro', 'assets/images/programacaoCelular/livro.png');
        this.load.image('fimDoDiaFundo', 'assets/images/tela-fim-do-dia/fundoFimdeDia.png');
        this.load.image('fimDoDiaArmario', 'assets/images/tela-fim-do-dia/armarioSemHover.png');
        this.load.image('fimDoDiaArmarioHover', 'assets/images/tela-fim-do-dia/ArmarioComHover.png');
        this.load.image('fimDoDiaMonitor', 'assets/images/tela-fim-do-dia/monitorSemHover.png');
        this.load.image('fimDoDiaMonitorHover', 'assets/images/tela-fim-do-dia/MonitorComHover.png');
        this.load.image('fimDoDiaLivro', 'assets/images/tela-fim-do-dia/livroSemHover.png');
        this.load.image('fimDoDiaLivroHover', 'assets/images/tela-fim-do-dia/livroComHover.png');
        this.load.image('fimDoDiaCalendario', 'assets/images/tela-fim-do-dia/calendarioSemHover.png');
        this.load.image('fimDoDiaCalendarioHover', 'assets/images/tela-fim-do-dia/calendarioComHover.png');
        this.load.image('fimDoDiaCalendarioZoom', 'assets/images/tela-fim-do-dia/calendarioZoom.png');
        this.load.image('planejamentoFundo', 'assets/images/tela-fim-do-dia/planejamentoFinanceiro/planejamentoFinanceiroFundo.png');
        
        //Audio - ASSETS COMPARTILHADOS
        this.load.audio('blipEmo', 'assets/audio/audioEmo.mp3');
        this.load.audio('bipMaquininha', 'assets/audio/bipMaquininha.mp3');
        this.load.audio('musicaFundo', 'assets/audio/musicaDeFundo.mp3');
        this.load.audio('somBotoes', 'assets/audio/som-botoes.mp3');
        this.load.audio('somCartao', 'assets/audio/som-cartao.mp3');
        this.load.audio('somPapel', 'assets/audio/som-papel.mp3');

        //npcs
        this.load.image('carlos', 'assets/images/npcs/carlosNpc.png');
        this.load.image('marcos', 'assets/images/npcs/marcosNpc.png');
        this.load.image('jessica', 'assets/images/npcs/jessicaNpc.png');
        this.load.image('roberto', 'assets/images/npcs/robertoNpc.png');
        this.load.image('julia', 'assets/images/npcs/juliaNpc.png');
        this.load.image('alex', 'assets/images/npcs/alexNpc.png');

        // Quadro de dados (Fichas) - Garanta que esses arquivos existam nesta pasta
        this.load.image('quadroDadosCarlos', 'assets/images/npcs/quadroCarlos.png');
        this.load.image('quadroDadosMarcos', 'assets/images/npcs/quadroMarcos.png');
        this.load.image('quadroDadosJessica', 'assets/images/npcs/quadroJessica.png');
        this.load.image('quadroDadosRoberto', 'assets/images/npcs/quadroRoberto.png');
        this.load.image('quadroDadosJulia', 'assets/images/npcs/quadroJulia.png');
        this.load.image('quadroDadosAlex', 'assets/images/npcs/quadroAlex.png');
    }

    create() {
        this.input.setDefaultCursor('url("assets/images/ui/cursor.png"), pointer');

        const hasDebugScene = Boolean(
            DEBUG_SCENE && this.scene?.manager?.keys && this.scene.manager.keys[DEBUG_SCENE]
        );

        if (DEBUG && DEBUG_SCENE && hasDebugScene) {
            this.scene.start(DEBUG_SCENE); // vai direto pra fase
            return;
        }

        if (DEBUG && DEBUG_SCENE && !hasDebugScene) {
            // Ajuda a diagnosticar quando a key não bate com `super({ key: '...' })`.
            console.warn(`[DEBUG] Cena "${DEBUG_SCENE}" não encontrada. Iniciando fluxo normal.`);
        }

        this.scene.start('MenuInicial'); // fluxo normal do jogo
    }
}
