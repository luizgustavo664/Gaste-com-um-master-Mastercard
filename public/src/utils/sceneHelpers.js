import Celular from '../objects/celular.js';
import UserProgressBar from '../objects/UserProgressBar.js';

// Funcoes auxiliares para reutilizacao entre cenas.

/**
 * Desenha elementos graficos base que aparecem em quase todas as cenas.
 * @param {Phaser.Scene} scene
 * @param {Object} options configuracoes visuais opcionais
 * @param {string} options.spriteCliente chave da textura do cliente
 */
export function createBaseScene(scene, options = {}) {
    const { width, height } = scene.scale;

    // Permite personalizar o sprite do cliente por cena/NPC.
    // Se nada for passado, mantem o personagem padrao para compatibilidade.
    const spriteCliente = options.spriteCliente || 'npcEmo';
    // Se nenhuma escala for passada, usa 1.8 como fallback
    const escalaNPC = options.escalaNPC || 1.4;

    scene.add.image(200, 410, 'cabine').setScale(6.2);
    scene.add.image(width / 2, height / 4.8, 'fundoBanco').setScale(1.3);
    scene.add.image(width / 6, height / 1.75, spriteCliente).setScale(escalaNPC);
    scene.add.image(width / 2, height / 1.40, 'desk').setScale(2.25);
}

/**
 * Cria e posiciona o celular com callbacks padronizados.
 * @param {Phaser.Scene} scene
 * @param {Object} callbacks onCredito, onDebito, onJuros, onPrePago
 */
export function createCelular(scene, callbacks = {}) {
    const { width, height } = scene.scale;
    const celular = new Celular(scene, width * 0.39, height - 250, callbacks);
    scene.celular = celular;
    return celular;
}

/**
 * Cria a barra de progresso vertical reutilizavel do jogador.
 * @param {Phaser.Scene} scene
 * @param {Object} options configuracoes de posicao e tamanho
 * @returns {UserProgressBar}
 */
export function createUserProgressBar(scene, options = {}) {
    const barra = new UserProgressBar(scene, options);
    scene.userProgressBar = barra;
    return barra;
}

/**
 * Registra limpeza de tweens ao sair da cena para evitar vazamento de memória.
 * @param {Phaser.Scene} scene
 */
export function registerTweenCleanup(scene) {
    scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
        scene.tweens.killAll();
    });
}

// Outras funcoes utilitarias poderao ser adicionadas aqui no futuro.
