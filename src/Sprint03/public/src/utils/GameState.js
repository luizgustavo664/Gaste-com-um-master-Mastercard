const SALARIO_FIXO_INICIAL = 134;
const GANHO_POR_ACERTO = 6.75;
const PERDA_POR_ERRO = 3.35;

/**
 * Guarda e atualiza o estado global compartilhado entre as cenas.
 */
class GameState {
    constructor() {
        this.resetar();
    }

    /**
     * Reinicia o progresso para o estado inicial.
     */
    resetar() {
        this.saldo = SALARIO_FIXO_INICIAL;
        this.acertos = 0;
        this.erros = 0;
        this.acertosDia = 0;
        this.errosDia = 0;
        this.dia = 1;
        this.decisaoAtual = null;
        this.ultimoResultado = null;
    }

    /**
     * @param {number} recompensa valor somado ao saldo
     */
    registrarAcerto(recompensa = GANHO_POR_ACERTO) {
        this.acertos++;
        this.acertosDia++;
        this.saldo += recompensa;
        console.log(`Acerto registrado! Saldo: ${this.saldo} | Acertos: ${this.acertos}`);
    }

    /**
     * Registra uma resposta incorreta sem deixar o saldo negativo.
     *
     * @param {number} penalidade valor descontado do saldo
     */
    registrarErro(penalidade = PERDA_POR_ERRO) {
        this.erros++;
        this.errosDia++;
        this.saldo = Math.max(0, this.saldo - penalidade);
        console.log(`Erro registrado! Saldo: ${this.saldo} | Erros: ${this.erros}`);
    }

    /**
     * @param {Object} config configuracoes da decisao atual
     */
    configurarDecisao(config = {}) {
        this.decisaoAtual = {
            id: config.id || null,
            titulo: config.titulo || '',
            opcaoCorreta: config.opcaoCorreta || null,
            recompensa: GANHO_POR_ACERTO,
            penalidade: PERDA_POR_ERRO,
            feedbackAcerto: config.feedbackAcerto || [],
            feedbackErro: config.feedbackErro || []
        };
    }

    /**
     * @param {string} opcaoSelecionada opcao clicada pelo jogador
     * @returns {Object|null} resultado da escolha ou null se nao houver decisao configurada
     */
    registrarEscolha(opcaoSelecionada) {
        const decisao = this.decisaoAtual;

        if (!decisao || !decisao.opcaoCorreta) {
            console.warn('Nenhuma decisao atual configurada. A escolha nao foi registrada.');
            return null;
        }

        const acertou = opcaoSelecionada === decisao.opcaoCorreta;

        if (acertou) {
            this.registrarAcerto(decisao.recompensa);
        } else {
            this.registrarErro(decisao.penalidade);
        }

        this.ultimoResultado = {
            id: decisao.id,
            titulo: decisao.titulo,
            opcaoSelecionada,
            opcaoCorreta: decisao.opcaoCorreta,
            acertou,
            feedback: acertou ? decisao.feedbackAcerto : decisao.feedbackErro
        };

        return this.ultimoResultado;
    }

    /**
     * Avanca para o proximo dia e zera os contadores diarios.
     */
    proximoDia() {
        this.dia++;
        this.acertosDia = 0;
        this.errosDia = 0;
    }

    /**
     * @returns {Object|null}
     */
    getUltimoResultado() {
        return this.ultimoResultado;
    }

    /**
     * @returns {Object} resumo com dados gerais e o ultimo resultado
     */
    getResumo() {
        return {
            dia: this.dia,
            saldo: this.saldo,
            acertos: this.acertos,
            erros: this.erros,
            acertosDia: this.acertosDia,
            errosDia: this.errosDia,
            salarioBase: SALARIO_FIXO_INICIAL,
            ganhoPorAcerto: GANHO_POR_ACERTO,
            perdaPorErro: PERDA_POR_ERRO,
            ultimoResultado: this.ultimoResultado
        };
    }
}

const instance = new GameState();
export default instance;
