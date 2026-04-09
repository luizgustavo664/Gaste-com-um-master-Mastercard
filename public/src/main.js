// ponto de entrada principal
// Phaser é fornecido globalmente pelo script carregado no HTML
import gameConfig from './config/gameConfig.js';

// GitLab Pages publica o site em um subpath (ex: /grupo/projeto/).
// Calcular o baseURL a partir do caminho do próprio módulo evita hardcode ("/2026-1a/t24/g03/")
// e garante que os assets sejam buscados no lugar certo em produção.
//
// `import.meta.url` aqui aponta para ".../<subpath>/src/main.js", então ".." é a raiz publicada.
const pagesBaseURL = new URL('../', import.meta.url).toString();
gameConfig.loader = {
    ...gameConfig.loader,
    baseURL: pagesBaseURL
};

// cenas principais
import Boot from './scenes/Boot.js';
import MenuInicial from './scenes/MenuInicial.js';
import MecPrinc from './scenes/MecPrinc.js';
import TelaDicas from './scenes/teladicas.js';
import FimDoDia from './scenes/FimDoDia.js';
import FimDoDia01 from './scenes/FimDoDia01.js';
import MinigameCarrinho from './scenes/MinigameCarrinho.js';

// cenas de tutorial e escolhas
import EmoBotoesTutorial from './scenes/tutorial/EmoBotoesTutorial.js';
import EmDesenvolvimento from './scenes/escolhas/EmDesenvolvimento.js';
import WelcomeScene from './scenes/tutorial/WelcomeScene.js';
import CutsceneInicial from './scenes/cutscene/cutsceneInicial.js';
import SimularCli from './scenes/tutorial/SimularCli.js';
import FeedbackBom from './scenes/tutorial/FeedbackBom.js';
import FeedbackRuim from './scenes/tutorial/FeedbackRuim.js';
import TelaFeedback from './scenes/TelaFeedback.js';
import TelaParabens from './scenes/telaParabens.js';
import TelaGameOver from './scenes/telaGameOver.js';
import WelcomeDiaUm from './dia01/WelcomediaUM.js';
import IntroCarlos from './dia01/introCarlos.js';
import WelcomeDiaDois from './dia02/WelcomediaDois.js';
import Intro02 from './dia02/Intro02.js';

// adiciona as cenas ao config do jogo
gameConfig.scene = [
    Boot,
    MenuInicial,
    TelaDicas,
    CutsceneInicial,
    FimDoDia,
    FimDoDia01,
    WelcomeScene,
    MecPrinc,
    EmoBotoesTutorial,
    EmDesenvolvimento,
    SimularCli,
    FeedbackBom,
    FeedbackRuim,
    TelaFeedback,
    TelaParabens,
    TelaGameOver,
    WelcomeDiaUm,
    IntroCarlos,
    MinigameCarrinho,
    WelcomeDiaDois,
    Intro02
];

// cria e inicia o jogo
const game = new Phaser.Game(gameConfig);

// exportar para testes ou interações externas se necessário
export default game;
