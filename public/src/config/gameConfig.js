// configuração básica do jogo exportável
const WIDTH = 1280;
const HEIGHT = 853;
const BASE_URL =
    typeof window !== 'undefined' && typeof window.__SLAM_BASE_PATH__ === 'string'
        ? window.__SLAM_BASE_PATH__
        : './';

export default {
    type: Phaser.AUTO,
    pixelArt: true,
    width: WIDTH,
    height: HEIGHT,
    parent: 'game-container',
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        width: WIDTH,
        height: HEIGHT
    },
    loader: {
        baseURL: BASE_URL,
        maxParallelDownloads: 1,  // Reduce to 1 to avoid HTTP/2 protocol errors
        timeout: 30000,  // Increase timeout for slow loads
        maxRetries: 3  // Retry failed loads
    },
    // scenes serão atribuídas em main.js para evitar dependência circular
    scene: []
};

export { WIDTH, HEIGHT };
