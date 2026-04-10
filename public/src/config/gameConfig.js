// configuração básica do jogo exportável
const larguraBase = 1280;
const alturaBase = 853;
const baseUrl =
    typeof window !== 'undefined' && typeof window.__SLAM_BASE_PATH__ === 'string'
        ? window.__SLAM_BASE_PATH__
        : './';

export default {
    type: Phaser.AUTO,
    pixelArt: true,
    width: larguraBase,
    height: alturaBase,
    parent: 'game-container',
    loader: {
        baseURL: baseUrl,
        maxParallelDownloads: 1,  // Reduce to 1 to avoid HTTP/2 protocol errors
        timeout: 30000,  // Increase timeout for slow loads
        maxRetries: 3  // Retry failed loads
    },
    // scenes serão atribuídas em main.js para evitar dependência circular
    scene: []
};

export { larguraBase, alturaBase, baseUrl };
