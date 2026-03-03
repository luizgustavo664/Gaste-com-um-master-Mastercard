// Funções auxiliares para reutilização entre cenas

/**
 * desenha elementos gráficos base que aparecem em quase todas as cenas
 * @param {Phaser.Scene} scene
 */
export function createBaseScene(scene) {
    const { width, height } = scene.scale;
    scene.add.image(200, 410, 'cabine').setScale(0.4);
    scene.add.image(width / 2, height / 4.8, 'fundoBanco').setScale(1.3);
    scene.add.image(width / 6, height / 1.75, 'npcEmo').setScale(0.7);
    scene.add.image(width / 2, height / 1.40, 'desk').setScale(2.25);
}

// outras funções utilitárias poderão ser adicionadas aqui, por exemplo
// criar botões de hover, painéis de diálogo pré-inicializados, etc.
