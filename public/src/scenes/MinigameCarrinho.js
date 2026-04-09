// Cena do Minigame: Lançamento de produto no carrinho
// Objetivo: Acertar o carrinho usando física cinemática manual para ganhar desconto
// Regras: 4 lançamentos | cada acerto = +5% desconto | carrinho avança 1 frame por acerto

import GameState from '../utils/GameState.js';

export default class MinigameCarrinho extends Phaser.Scene {

    constructor() {
        super({ key: 'MinigameCarrinho' });
    }

    preload() {
        this.load.image('barra','assets/images/cenarios/TelaMinigame/barra.png');
        this.load.image('controle','assets/images/cenarios/TelaMinigame/controle.png');
        this.load.image('dica', 'assets/images/cenarios/TelaMinigame/dica.png');
        this.load.image('fundoHud', 'assets/images/cenarios/TelaMinigame/fundoHud.png');
        this.load.image('fundoMinigame', 'assets/images/cenarios/TelaMinigame/fundoMinigame.png');
        this.load.image('objetivo', 'assets/images/cenarios/TelaMinigame/objetivo.png');
        this.load.image('porcentagemDeDesconto', 'assets/images/cenarios/TelaMinigame/porcentagemDeDesconto.png');
        this.load.image('lancamento', 'assets/images/cenarios/TelaMinigame/lancamentos.png');


        // ── ESTILINGUE EM 2 CAMADAS ──────────────────────────────────
        // depth 1 → parte de trás (tronco + base) — fica atrás do produto
        // depth 3 → parte da frente (galhos) — tapa o produto, dando profundidade
        this.load.spritesheet('estilingue_tras', 'assets/images/cenarios/TelaMinigame/spriteEstilingueAtras.png', {
            frameWidth:  150,
            frameHeight: 200
        });
        this.load.spritesheet('estilingue_frente', 'assets/images/cenarios/TelaMinigame/spriteEstilingueFrente.png', {
            frameWidth:  150,
            frameHeight: 200
        });

        // Spritesheet do carrinho: 1410x307, 4 frames em 1 linha
        this.load.spritesheet('carrinho', 'assets/images/cenarios/TelaMinigame/carrinho.png', {
            frameWidth:  352,
            frameHeight: 307
        });

        // Spritesheet dos produtos
        this.load.spritesheet('produtos', 'assets/images/cenarios/TelaMinigame/produtos.png', {
            frameWidth:  65,
            frameHeight: 65
        });
    }

    create() {
        const { width, height } = this.scale;
        this.transitionLocked = false;

        // ── 1. FUNDO E HUD ──────────────────────────────────────────

        this.add.image(width / 2, height / 2, 'fundoMinigame').setDepth(0);
        this.add.image(width / 2, 720, 'fundoHud').setScale(1).setDepth(10);
        this.add.image(width / 2, 90, 'porcentagemDeDesconto').setScale(1).setDepth(10);
        this.add.image(width/7.5, 120, 'lancamento').setScale(0.7).setDepth(11);

        this.textoDesconto = this.add.text(width / 2, 100, 'DESCONTO: 0%', {
            fontSize: '24px', fill: '#000000', fontFamily: 'Courier'
        }).setOrigin(0.5).setDepth(10);

        this.textoContador = this.add.text(175, 107, '0 / 4', {
            fontSize: '24px', fill: '#2C180F', fontFamily: 'Courier'
        }).setDepth(12);

        this.add.image(150,         height - 80, 'controle').setScale(0.8).setDepth(10);
        this.add.image(width / 2,   height - 80, 'objetivo').setScale(0.8).setDepth(10);
        this.add.image(width - 190, height - 80, 'dica').setScale(0.8).setDepth(10);

        // ── 2. ANIMAÇÕES ─────────────────────────────────────────────
        // Criadas para as duas camadas com a mesma lógica de frames

        ['estilingue_tras', 'estilingue_frente'].forEach(key => {
            this.anims.create({
                key: `${key}_idle`,
                frames: [{ key, frame: 0 }],
                frameRate: 1,
                repeat: -1
            });
            this.anims.create({
                key: `${key}_lancar`,
                frames: this.anims.generateFrameNumbers(key, { start: 0, end: 4 }),
                frameRate: 10, // 5 frames × 10fps = 0.5s
                repeat: 0
            });
        });

        // ── 3. SPRITES COM DEPTH ─────────────────────────────────────
        //
        //  depth 1 → estilingue_tras   (tronco, fica atrás do produto)
        //  depth 2 → produto            (entre as duas partes do estilingue)
        //  depth 3 → estilingue_frente  (galhos da frente tampam o produto)
        //  depth 5 → carrinho
        //  depth 9 → barra de timing
        //  depth 10 → HUD
        //  depth 20 → popup de resultado

        const ex = 150, ey = 450, escala = 1.32;

        this.estilingue_tras = this.add.sprite(ex, ey, 'estilingue_tras', 0)
            .setScale(escala)
            .setDepth(1);
        this.estilingue_tras.play('estilingue_tras_idle');

        this.estilingue_frente = this.add.sprite(ex, ey, 'estilingue_frente', 0)
            .setScale(escala)
            .setDepth(3);
        this.estilingue_frente.play('estilingue_frente_idle');

        this.carrinho = this.add.sprite(width - 200, 500, 'carrinho', 0)
            .setScale(0.8)
            .setDepth(5);

        // ── 4. BARRA DE TIMING ───────────────────────────────────────
        this.criarBarraDeTiming(width, height);

        // ── 5. ESTADO DO JOGO ────────────────────────────────────────
        this.state            = 'AIMING';
        this.acertos          = 0;
        this.totalLancados    = 0;
        this.totalLancamentos = 4;

        this.spaceKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);

        this.xi             = 0;
        this.yi             = 0;
        this.vx             = 0;
        this.vy0            = 0;
        this.gravity        = 0;
        this.tempoDecorrido = 0;
        this.duracaoTotal   = 0;
        this.marcadorSpeed  = 400;

        // Offset do produto em relação ao centro do estilingue
        this.produtoOffsetX = 45;
        this.produtoOffsetY = -60;

        // Produto criado por último (offsets e sprites já existem)
        this.produto = this.criarProdutoAleatorio();
    }

    // ────────────────────────────────────────────────────────────────
    // Cria (ou recria) o produto entre as camadas do estilingue
    // ────────────────────────────────────────────────────────────────
    criarProdutoAleatorio() {
        if (this.produto) this.produto.destroy();

        const texturaFrames  = this.textures.get('produtos');
        const totalFrames    = texturaFrames.frameTotal - 1;
        const frameAleatorio = Phaser.Math.Between(0, totalFrames - 1);

        console.log(`Produto sorteado: frame ${frameAleatorio} de ${totalFrames}`);

        return this.add.sprite(
            this.estilingue_tras.x + this.produtoOffsetX,
            this.estilingue_tras.y + this.produtoOffsetY,
            'produtos',
            frameAleatorio
        ).setScale(1.25).setDepth(2); // depth 2: entre trás(1) e frente(3)
    }

    // ────────────────────────────────────────────────────────────────
    // Barra de timing
    // ────────────────────────────────────────────────────────────────
    criarBarraDeTiming(width, height) {
        const barraY      = height - 235;
        const barraWidth  = 600;
        const barraHeight = 32;
        const barraX      = width / 2  - 20;

        const graphics = this.add.graphics().setDepth(15);

        graphics.fillStyle(0xff0000, 1);
        graphics.fillRect(barraX - barraWidth / 2, barraY, barraWidth, barraHeight);

        graphics.fillStyle(0xffff00, 1);
        graphics.fillRect(barraX - 100, barraY, 200, barraHeight);

        graphics.fillStyle(0x00ff00, 1);
        graphics.fillRect(barraX - 30, barraY, 60, barraHeight);

        this.add.image(barraX, barraY + barraHeight / 2, 'barra')
            .setDisplaySize(barraWidth + 20, barraHeight + 10)
            .setDepth(15);

        this.marcador = this.add.rectangle(
            barraX - barraWidth / 2,
            barraY - 10,
            10, barraHeight + 20,
            0xffffff
        ).setStrokeStyle(2, 0x000000).setDepth(16);

        this.limiteEsq   = barraX - barraWidth / 2;
        this.limiteDir   = barraX + barraWidth / 2;
        this.centroBarra = barraX;
    }

    // ────────────────────────────────────────────────────────────────
    // Loop principal
    // ────────────────────────────────────────────────────────────────
    update(time, delta) {
        const dt = delta / 1000;

        if (this.state === 'AIMING') {
            this.atualizarMira(dt);
            if (Phaser.Input.Keyboard.JustDown(this.spaceKey)) {
                this.iniciarAnimacaoEstilingue();
            }
        }
        else if (this.state === 'PULLING') {
            this.atualizarPuxada(dt);
        }
        else if (this.state === 'SHOOTING') {
            this.atualizarFisicaManual(dt);
        }
    }

    atualizarMira(dt) {
        this.marcador.x += this.marcadorSpeed * dt;
        if (this.marcador.x >= this.limiteDir || this.marcador.x <= this.limiteEsq) {
            this.marcadorSpeed *= -1;
        }
    }

    // ────────────────────────────────────────────────────────────────
    // Fase 1: puxada — produto recua enquanto o estilingue anima
    // ────────────────────────────────────────────────────────────────
    iniciarAnimacaoEstilingue() {
        this.state = 'PULLING';

        const distCentro = Math.abs(this.marcador.x - this.centroBarra);

        if (distCentro < 30) {
            this.resultado   = "PERFEITO";
            this.intensidade = 10;
        } else if (distCentro < 100) {
            this.resultado   = "PARCIAL";
            this.intensidade = 100;
        } else {
            this.resultado   = "ERRO";
            this.intensidade = 300;
        }

        this.puxadaXInicio = this.produto.x;
        this.puxadaYInicio = this.produto.y;
        this.puxadaXFim    = this.puxadaXInicio - 70;
        this.puxadaYFim    = this.puxadaYInicio + 15;
        this.puxadaTempo   = 0;
        this.puxadaDuracao = 0.5;

        // Ambas as camadas animam em sincronia
        this.estilingue_tras.play('estilingue_tras_lancar');
        this.estilingue_frente.play('estilingue_frente_lancar');

        // Quando a frente termina (mesmo frameRate), lança o produto
        this.estilingue_frente.once('animationcomplete', () => {
            this.estilingue_tras.play('estilingue_tras_idle');
            this.estilingue_frente.play('estilingue_frente_idle');
            this.lancarProduto();
        });
    }

    atualizarPuxada(dt) {
        this.puxadaTempo += dt;
        const progresso = Math.min(this.puxadaTempo / this.puxadaDuracao, 1);
        this.produto.x = this.puxadaXInicio + (this.puxadaXFim - this.puxadaXInicio) * progresso;
        this.produto.y = this.puxadaYInicio + (this.puxadaYFim - this.puxadaYInicio) * progresso;
    }

    // ────────────────────────────────────────────────────────────────
    // Fase 2: lançamento com parábola real
    // ────────────────────────────────────────────────────────────────
    lancarProduto() {
        this.state = 'SHOOTING';

        const erroX = (Math.random() - 0.5) * this.intensidade;
        const erroY = (Math.random() - 0.5) * (this.intensidade / 2);
        const xf    = this.carrinho.x + erroX;
        const yf    = this.carrinho.y + erroY;

        this.animarMovimento(this.produto.x, this.produto.y, xf, yf, 1.5);
    }

    // ── MATEMÁTICA OBRIGATÓRIA ────────────────────────────────────────
    animarMovimento(xi, yi, xf, yf, duracao) {
        this.xi             = xi;
        this.yi             = yi;
        this.duracaoTotal   = duracao;
        this.tempoDecorrido = 0;

        // Eixo X — MU: Vx = Δx / t
        this.vx = (xf - xi) / duracao;

        // Eixo Y — Parábola: Y(t) = Yi + Vy0·t + ½·g·t²
        // Vy0 calculado para chegar em yf exatamente no tempo T
        this.gravity = 800; // px/s²
        this.vy0     = (yf - yi - 0.5 * this.gravity * duracao * duracao) / duracao;

        console.log(`Lançamento → Vx: ${this.vx.toFixed(1)} | Vy0: ${this.vy0.toFixed(1)} | g: ${this.gravity}`);
    }

    atualizarFisicaManual(dt) {
        this.tempoDecorrido += dt;
        const t = this.tempoDecorrido;

        if (t >= this.duracaoTotal) {
            this.finalizarLancamento();
            return;
        }

        // X(t) = Xi + Vx·t
        const x  = this.xi + this.vx * t;

        // Y(t) = Yi + Vy0·t + ½·g·t²
        const y  = this.yi + this.vy0 * t + 0.5 * this.gravity * (t * t);

        // vy(t) = Vy0 + g·t
        const vy = this.vy0 + this.gravity * t;

        this.produto.x        = x;
        this.produto.y        = y;
        this.produto.rotation += 5 * dt;

        console.log("X → v:", this.vx.toFixed(2), "pos:", x.toFixed(2));
        console.log("Y → Vy0:", this.vy0.toFixed(2), "vy:", vy.toFixed(2), "pos:", y.toFixed(2));
    }

    // ────────────────────────────────────────────────────────────────
    // Fim de cada lançamento individual
    // ────────────────────────────────────────────────────────────────
    finalizarLancamento() {
        if (this.state === 'FINISHED') return;
        this.state = 'WAITING';

        this.totalLancados++;

        const dist    = Phaser.Math.Distance.Between(
            this.produto.x, this.produto.y,
            this.carrinho.x, this.carrinho.y
        );
        const acertou = dist < 60 && this.resultado !== "ERRO";

        if (acertou) {
            this.acertos++;
            this.produto.setVisible(false);
            const novoFrame = Math.min(this.acertos, 3);
            this.carrinho.setFrame(novoFrame);
            console.log(`Acerto! Carrinho frame ${novoFrame}`);
        }

        const descontoAtual = this.acertos * 5;
        this.textoDesconto.setText(`DESCONTO: ${descontoAtual}%`);
        this.textoContador.setText(`${this.totalLancados} / ${this.totalLancamentos}`);

        console.log(`Lançamento ${this.totalLancados}: ${this.resultado} | dist: ${dist.toFixed(0)} | acertos: ${this.acertos}`);

        if (this.totalLancados < this.totalLancamentos) {
            this.time.delayedCall(800, () => {
                this.produto = this.criarProdutoAleatorio();
                this.state = 'AIMING';
            });
        } else {
            this.time.delayedCall(600, () => this.encerrarMinigame());
        }
    }

    // ────────────────────────────────────────────────────────────────
    // Resultado final
    // ────────────────────────────────────────────────────────────────
    encerrarMinigame() {
        this.state = 'FINISHED';

        // Cada acerto concede 5% de desconto (máximo 20% com 4 acertos)
        const desconto = this.acertos * 5;

        // Salva a porcentagem real no GameState para uso no FimDoDia
        GameState.porcentagemDescontoAlimentacao = desconto;

        this.textoDesconto.setText(`DESCONTO: ${desconto}%`);

        let mensagem, cor;
        if (this.acertos === 4) {
            mensagem = `PERFEITO! TODOS OS 4! (-${desconto}%)`;  cor = '#00ff00';
        } else if (this.acertos === 3) {
            mensagem = `ÓTIMO! 3 de 4 acertados (-${desconto}%)`; cor = '#aaff00';
        } else if (this.acertos === 2) {
            mensagem = `BOM! 2 de 4 acertados (-${desconto}%)`;   cor = '#ffff00';
        } else if (this.acertos === 1) {
            mensagem = `1 de 4 acertados (-${desconto}%)`;         cor = '#ff8800';
        } else {
            mensagem = "NENHUM ACERTO! (0%)";
            cor = '#ff0000';
            this.textoDesconto.setFill('#ff0000');
        }

        // Aumentei o retângulo para caber o novo botão
        this.add.rectangle(this.scale.width / 2, this.scale.height / 2, 500, 180, 0x000000, 0.85).setDepth(20);
        
        this.add.text(this.scale.width / 2, this.scale.height / 2 - 30, mensagem, {
            fontSize: '26px', fill: cor, fontFamily: 'Courier', align: 'center'
        }).setOrigin(0.5).setDepth(20);

        // Adiciona o botão Home para voltar ao quarto (FimDoDia)
        const btnHome = this.add.image(this.scale.width / 2, this.scale.height / 2 + 50, 'buttonHome')
            .setScale(1.5) // Escala aumentada conforme solicitado
            .setInteractive({ cursor: 'pointer' })
            .setDepth(21);

        btnHome.on('pointerdown', () => {
            if (this.transitionLocked) return;
            this.transitionLocked = true;
            btnHome.disableInteractive();
            if (this.cache.audio.exists('somBotoes')) {
                this.sound.play('somBotoes');
            }
            this.cameras.main.fadeOut(500, 0, 0, 0);
            this.cameras.main.once('camerafadeoutcomplete', () => {
                this.scene.start('FimDoDia');
            });
        });
    }
}
