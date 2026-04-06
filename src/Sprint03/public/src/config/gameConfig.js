// configuração básica do jogo exportável
const WIDTH = 1280;
const HEIGHT = 853;

export default {
    type: Phaser.AUTO,
    pixelArt: true,
    width: WIDTH,
    height: HEIGHT,
    loader: {
        baseURL: '/g03/',
        maxParallelDownloads: 1,  // Reduce to 1 to avoid HTTP/2 protocol errors
        timeout: 30000,  // Increase timeout for slow loads
        maxRetries: 3  // Retry failed loads
    },
    // scenes serão atribuídas em main.js para evitar dependência circular
    scene: []
};

export { WIDTH, HEIGHT };
