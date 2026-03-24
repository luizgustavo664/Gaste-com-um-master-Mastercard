// ponto de entrada principal
// Phaser é fornecido globalmente pelo script carregado no HTML
import gameConfig from './config/gameConfig.js';

// cenas principais
import Boot from './scenes/Boot.js';
import MenuInicial from './scenes/MenuInicial.js';
import MecPrinc from './scenes/MecPrinc.js';
import MinigameCarrinho from './scenes/MinigameCarrinho.js';

// cenas de tutorial e escolhas
import EmoBotoesTutorial from './scenes/tutorial/EmoBotoesTutorial.js';
import EmDesenvolvimento from './scenes/escolhas/EmDesenvolvimento.js';
import WelcomeScene from './scenes/tutorial/WelcomeScene.js';
import CutsceneInicial from './scenes/cutscene/cutsceneInicial.js';
import SimularCli from './scenes/tutorial/SimularCli.js';
import FeedbackBom from './scenes/tutorial/FeedbackBom.js';
import FeedbackRuim from './scenes/tutorial/FeedbackRuim.js';   
import WelcomeDiaUm from './diaUm/WelcomediaUM.js';
import IntroCarlos from './diaUm/introCarlos.js';

// adiciona as cenas ao config do jogo
gameConfig.scene = [Boot, MenuInicial, CutsceneInicial, WelcomeScene, WelcomeDiaUm, MecPrinc, EmoBotoesTutorial, EmDesenvolvimento, SimularCli, FeedbackBom, FeedbackRuim, IntroCarlos];
gameConfig.scene = [Boot, MenuInicial, MinigameCarrinho, CutsceneInicial, WelcomeScene, MecPrinc, EmoBotoesTutorial, EmDesenvolvimento, SimularCli, FeedbackBom, FeedbackRuim];

// cria e inicia o jogo
const game = new Phaser.Game(gameConfig);

// exportar para testes ou interações externas se necessário
export default game;
