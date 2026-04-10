// Cena de boot: executa uma vez no início para carregar todos os assets compartilhados
// Manter texturas, áudio e cursores comuns em um único lugar evita
// recarregamentos e conflitos de chave em cenas posteriores.

import { modoDebug, cenaDebug } from '../config/debugConfig.js';
export default class Boot extends Phaser.Scene {

    constructor() {
        super({ key: 'Boot' }); // chave da cena usada nas transições
    }

    // preload() é chamado automaticamente antes de create(); carregue assets aqui.
    preload() {
        const hostname =
            typeof window !== 'undefined' && window.location ? window.location.hostname : '';
        const isGitLabPages = hostname.includes('.pages.');
        const preferWebpImages = isGitLabPages;

        // Salvaguarda: no GitLab Pages alguns navegadores falham intermitentemente ao carregar mp3 (ERR_HTTP2_PROTOCOL_ERROR),
        // o que acaba quebrando cenas que tentam tocar áudio. Mantemos o jogo jogável sem áudio.
        // Para reativar áudio no Pages futuramente, basta setar `window.__SLAM_DISABLE_AUDIO__ = false` antes do Boot.
        const disableAudio =
            typeof window !== 'undefined' && typeof window.__SLAM_DISABLE_AUDIO__ === 'boolean'
                ? window.__SLAM_DISABLE_AUDIO__
                : isGitLabPages;

        if (typeof window !== 'undefined') {
            window.__SLAM_DISABLE_AUDIO__ = disableAudio;
        }

        // Mitiga erros intermitentes de rede/HTTP2 no Pages reduzindo concorrência e aumentando retentativas.
        // (Mesmo com config global em `gameConfig.js`, reforçamos aqui para garantir que o LoaderPlugin pegue.)
        this.load.enableParallel = false;
        this.load.maxParallelDownloads = 1;
        this.load.maxRetries = 3;
        this.load.timeout = 60000;

        // Ajuda a diagnosticar arquivos específicos que falham no Pages.
        this.load.on('loaderror', (file) => {
            const url = file?.src || file?.url || '(unknown)';
            console.warn('[Loader] Falha ao carregar:', file?.key, url);
        });

        // carrega imagens e áudios usados por várias cenas
        // fazer isso aqui evita erros de "Texture key already in use" mais tarde
        // this.load.setBaseURL('/2026-1a/t24/g03/');
        //Cenario base - ASSETS COMPARTILHADOS
        this.load.image('fundoBanco', 'assets/images/cenarios/fundoBanco.png');
        this.load.image('desk', 'assets/images/cenarios/desk.png');
        this.load.image('cabine', 'assets/images/cenarios/bancoCabine.png');

        //Elementos gerais - ASSETS COMPARTILHADOS
        this.load.image('buttonNoRed', 'assets/images/ui/buttonNoRed.png');
        this.load.image('buttonYesGreen', 'assets/images/ui/buttonYesGreen.png');

        //Outros botoes
        this.load.image("notificacao", "assets/images/ui/notificacao.png"); //usado em EmoFirstYes
        this.load.image('buttonBack', 'assets/images/botoesM1/botaoVoltar.png'); //usado em TelaFimDoDia

        //Personagem - ASSETS COMPARTILHADOS
        this.load.image('katianpc', 'assets/images/npcs/katiaNpc.png');

        // Cutscene inicial (imagens):
        // os frames já estão na resolução final do jogo; apenas carregamos as texturas.
        const cutsceneImageExt = preferWebpImages ? 'webp' : 'png';
        this.load.image('cenaUm', `assets/images/cutscene/cenaUm.${cutsceneImageExt}`);
        this.load.image('cenaDois', `assets/images/cutscene/cenaDois.${cutsceneImageExt}`);
        this.load.image('cenaTres', `assets/images/cutscene/cenaTres.${cutsceneImageExt}`);
        this.load.image('cenaQuatro', `assets/images/cutscene/cenaQuatro.${cutsceneImageExt}`);
        this.load.image('cenaCinco', `assets/images/cutscene/cenaCinco.${cutsceneImageExt}`);
        // Botão visual para pular cutscene (substitui o texto antigo).
        const botaoPularExt = preferWebpImages ? 'webp' : 'png';
        this.load.image('botaoPular', `assets/images/cutscene/botaoPular.${botaoPularExt}`);
        if (!disableAudio) {
            // Cutscene inicial (áudios):
            // cada arquivo é carregado separadamente para permitir controle fino de duração por código.
            // Observação: no projeto a pasta é "sonsCutscene" (sem espaço no caminho físico).
            this.load.audio('despertador', 'assets/images/cutscene/sonsCutscene/cenaAcordando/despertador.mp3');
            this.load.audio('somSusto', 'assets/images/cutscene/sonsCutscene/cenaAcordando/somSusto.mp3');
            this.load.audio('arrumandoCama', 'assets/images/cutscene/sonsCutscene/cenaAcordando/arrumandoCama.mp3');
            this.load.audio('correndo', 'assets/images/cutscene/sonsCutscene/cenaCarro/correndo.mp3');
            this.load.audio('abrindoCarro', 'assets/images/cutscene/sonsCutscene/cenaCarro/abrindoCarro.mp3');
            this.load.audio('somCarroAndando', 'assets/images/cutscene/sonsCutscene/cenaTransito/somCarroAndando.mp3');
            this.load.audio('somEngarrafamento', 'assets/images/cutscene/sonsCutscene/cenaTransito/engarrafamento.mp3');
            this.load.audio('somTrabalho', 'assets/images/cutscene/sonsCutscene/cenaTrabalho/somTrabalho.mp3');
            this.load.audio('somAlivio', 'assets/images/cutscene/sonsCutscene/cenaTrabalho/somAlivio.mp3');
            this.load.audio('somElevador', 'assets/images/cutscene/sonsCutscene/cenaElevador/somElevador.mp3');
        }

        //Elementos - ASSETS COMPARTILHADOS
        this.load.image('cartao', 'assets/images/ui/cartao.png');
        this.load.image('caixaDialogo', 'assets/images/ui/CaixaDialogoBlanck.png');
        this.load.image('maquininha', 'assets/images/ui/maquininha.png');
        this.load.image('quadroDados', 'assets/images/ui/quadroDados.png');
        this.load.image("buttonTouch", "assets/images/ui/buttonTouch.png");
        this.load.image('lupa', 'assets/images/ui/lupa.png');
        this.load.image('erroCirculo', 'assets/images/ui/erroCirculo.png');
        this.load.image('buttonHome', 'assets/images/ui/buttonHome.png');
        this.load.image('ideia', 'assets/images/ui/Lightbulb.png');
        this.load.image('card', 'assets/images/ui/creditCard.png');
        const setaExt = preferWebpImages ? 'webp' : 'png';
        this.load.image('seta', `assets/images/ui/Seta.${setaExt}`);
        this.load.image('KatiaDados', 'assets/images/ui/KatiaDados.png');
        this.load.image('celular', 'assets/images/celular/celular.png');
        this.load.image('appCredito', 'assets/images/celular/appCredito.png');
        this.load.image('appDebito', 'assets/images/celular/appDebito.png');
        this.load.image('appJuros', 'assets/images/celular/appJuros.png');
        this.load.image('appPrePago', 'assets/images/celular/appPrePago.png');
        const fimDoDiaExt = preferWebpImages ? 'webp' : 'png';
        this.load.image('fimDoDiaFundo', `assets/images/telaFimDoDia/fundoFimdeDia.${fimDoDiaExt}`);
        this.load.image('fimDoDiaArmario', `assets/images/telaFimDoDia/armarioSemHover.${fimDoDiaExt}`);
        this.load.image('fimDoDiaArmarioHover', `assets/images/telaFimDoDia/armarioComHover.${fimDoDiaExt}`);
        this.load.image('fimDoDiaMonitor', `assets/images/telaFimDoDia/monitorSemHover.${fimDoDiaExt}`);
        this.load.image('fimDoDiaMonitorHover', `assets/images/telaFimDoDia/monitorComHover.${fimDoDiaExt}`);
        this.load.image('fimDoDiaLivro', `assets/images/telaFimDoDia/livroSemHover.${fimDoDiaExt}`);
        this.load.image('fimDoDiaLivroHover', `assets/images/telaFimDoDia/livroComHover.${fimDoDiaExt}`);
        this.load.image('fimDoDiaCalendario', `assets/images/telaFimDoDia/calendarioSemHover.${fimDoDiaExt}`);
        this.load.image('fimDoDiaCalendarioHover', `assets/images/telaFimDoDia/calendarioComHover.${fimDoDiaExt}`);
        this.load.image('fimDoDiaCalendarioZoom', `assets/images/telaFimDoDia/calendarioZoom.${fimDoDiaExt}`);
        this.load.image('planejamentoFundo', `assets/images/telaFimDoDia/planejamentoFinanceiro/planejamentoFinanceiroFundo.${fimDoDiaExt}`);
        
        //Audio - ASSETS COMPARTILHADOS
        if (!disableAudio) {
            this.load.audio('blipEmo', 'assets/audio/audioEmo.mp3');
            this.load.audio('bipMaquininha', 'assets/audio/bipMaquininha.mp3');
            this.load.audio('musicaFundo', 'assets/audio/musicaDeFundo.mp3');
            this.load.audio('somBotoes', 'assets/audio/som-botoes.mp3');
            this.load.audio('somCartao', 'assets/audio/som-cartao.mp3');
            this.load.audio('somPapel', 'assets/audio/som-papel.mp3');
            this.load.audio('somCel', 'assets/audio/som_cel.mp3');
        }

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
        this.input.setDefaultCursor('url("' + this.load.baseURL + 'assets/images/ui/cursor.png"), pointer');

        const hasDebugScene = Boolean(
            cenaDebug &&
            this.scene?.manager?.keys &&
            this.scene.manager.keys[cenaDebug]
        );

        if (modoDebug && cenaDebug && hasDebugScene) {
            this.scene.start(cenaDebug); // vai direto pra fase
            return;
        }

        if (modoDebug && cenaDebug && !hasDebugScene) {
            // Ajuda a diagnosticar quando a key não bate com `super({ key: '...' })`.
            console.warn(`[DEBUG] Cena "${cenaDebug}" não encontrada. Iniciando fluxo normal.`);
        }

        this.scene.start('MenuInicial'); // fluxo normal do jogo
    }
}
