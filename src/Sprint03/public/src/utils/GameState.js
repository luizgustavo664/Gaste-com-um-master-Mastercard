const SALARIO_FIXO_INICIAL = 134;
const GANHO_POR_ACERTO = 6.75;
const PERDA_POR_ERRO = 3.35;
const clamp = (valor, min, max) => Math.min(max, Math.max(min, valor));

/**
 * Classe responsavel por guardar e atualizar o estado global do jogo.
 *
 * "Estado global" significa tudo aquilo que precisa continuar existindo
 * mesmo quando o jogador troca de cena. Por exemplo:
 * - saldo acumulado
 * - quantidade de acertos e erros
 * - dia atual
 * - qual decisao esta sendo analisada no momento
 * - qual foi o resultado da ultima escolha feita
 *
 * Ela usa o padrao Singleton, ou seja:
 * existe apenas uma instancia compartilhada por todo o projeto.
 * Assim, qualquer cena que importar este arquivo vai acessar os mesmos dados.
 */
class GameState {
    constructor() {
        // Lista simples de ouvintes para componentes de HUD e cenas reagirem
        // a mudancas do estado sem acoplamento direto.
        this.ouvintes = new Set();

        // Assim que o jogo cria a instancia, os dados sao inicializados.
        // Isso garante que o estado comece sempre de forma previsivel.
        this.resetar();
    }

    /**
     * Reinicia completamente o estado do jogo.
     *
     * Esse metodo e util quando queremos comecar uma nova partida do zero.
     * Tudo volta ao estado inicial:
     * - saldo volta ao salario fixo inicial
     * - contadores zerados
     * - dia volta para 1
     * - nenhuma decisao fica carregada
     * - nenhum resultado anterior fica salvo
     */
    resetar() {
        // Quantidade de dinheiro acumulado pelo jogador.
        // O jogador sempre comeca com um salario fixo base.
        this.saldo = SALARIO_FIXO_INICIAL;

        // Total geral de respostas corretas ao longo de toda a partida.
        this.acertos = 0;

        // Total geral de respostas erradas ao longo de toda a partida.
        this.erros = 0;

        // Quantidade de acertos apenas no dia atual.
        this.acertosDia = 0;

        // Quantidade de erros apenas no dia atual.
        this.errosDia = 0;

        // Valor da barra diaria: 0, 1, 2 ou 3 estagios preenchidos.
        this.progressoBarraDia = 0;

        // Controla se as contas do dia já foram deduzidas do saldo.
        this.contasPagasHoje = false;

        // Armazena a porcentagem de desconto ganha no minigame (0 a 100).
        this.porcentagemDescontoAlimentacao = 0;

        // Dia atual do jogo. O jogo comeca no dia 1.
        this.dia = 1;

        // Fila de NPCs para o dia atual.
        this.filaNPCs = [];

        // Guarda os dados do caso/decisao que o jogador esta analisando agora.
        // Exemplo: qual opcao e a correta, qual a recompensa e quais mensagens mostrar.
        this.decisaoAtual = null;

        // Guarda o resultado mais recente que o jogador produziu.
        // Esse objeto costuma ser usado pelas telas de feedback e resumo.
        this.ultimoResultado = null;

        this.emitirMudanca('estadoResetado', {
            resumo: this.getResumo(),
            barraProgresso: this.getBarraProgressoDia()
        });
    }

    /**
     * Define a lista de NPCs que serao atendidos em sequencia.
     */
    adicionarFila(lista) {
        this.filaNPCs = lista;
    }

    /**
     * Retorna o proximo NPC da fila e o remove da lista.
     */
    getProximoNpc() {
        return this.filaNPCs.shift();
    }

    /**
     * Verifica se ainda existem NPCs para atender no dia.
     */
    temMaisNpc() {
        return this.filaNPCs.length > 0;
    }

    /**
     * Registra uma resposta correta.
     *
     * O que acontece quando o jogador acerta:
     * - aumenta o total geral de acertos
     * - aumenta o total de acertos do dia atual
     * - soma a recompensa ao saldo
     *
     * @param {number} recompensa valor somado ao saldo
     */
    registrarAcerto(recompensa = GANHO_POR_ACERTO) {
        this.acertos++;
        this.acertosDia++;
        this.saldo += recompensa;
        console.log(`Acerto registrado! Saldo: ${this.saldo} | Acertos: ${this.acertos}`);
    }

    /**
     * Registra uma resposta incorreta.
     *
     * O que acontece quando o jogador erra:
     * - aumenta o total geral de erros
     * - aumenta o total de erros do dia atual
     * - desconta a penalidade do saldo
     *
     * O uso de Math.max(0, ...) impede que o saldo fique negativo.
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
     * Configura os dados da decisao atual.
     *
     * Antes de o jogador escolher uma resposta, a cena precisa dizer ao GameState
     * qual e o caso em andamento. Esse metodo salva:
     * - identificador do caso
     * - titulo
     * - opcao correta
     * - recompensa por acerto
     * - penalidade por erro
     * - mensagens de feedback para acerto e erro
     *
     * Exemplo de uso:
     * uma cena chama este metodo antes de mostrar os botoes verde/vermelho.
     * Quando o jogador clicar em um deles, o GameState ja sabera como avaliar.
     *
     * @param {Object} config configuracoes da decisao atual
     */
    configurarDecisao(config = {}) {
        this.decisaoAtual = {
            // Identificador interno do caso.
            id: config.id || null,

            // Nome ou titulo exibido para representar o caso.
            titulo: config.titulo || '',

            // Opcao considerada correta pela regra da fase.
            opcaoCorreta: config.opcaoCorreta || null,

            // Valor ganho se o jogador acertar.
            recompensa: GANHO_POR_ACERTO,

            // Valor perdido se o jogador errar.
            penalidade: PERDA_POR_ERRO,

            // Lista de mensagens que podem aparecer quando o jogador acerta.
            feedbackAcerto: config.feedbackAcerto || [],

            // Lista de mensagens que podem aparecer quando o jogador erra.
            feedbackErro: config.feedbackErro || []
        };
    }

    /**
     * Registra a escolha do jogador e calcula o resultado.
     *
     * Fluxo:
     * 1. Busca a decisao atual configurada anteriormente.
     * 2. Verifica se a opcao escolhida bate com a opcao correta.
     * 3. Se acertou, chama registrarAcerto().
     * 4. Se errou, chama registrarErro().
     * 5. Monta e salva um objeto em ultimoResultado.
     * 6. Retorna esse resultado para a cena que chamou o metodo.
     *
     * Esse retorno costuma ser usado para decidir qual tela abrir depois,
     * por exemplo: feedbackBom ou feedbackRuim.
     *
     * @param {string} opcaoSelecionada opcao clicada pelo jogador
     * @returns {Object|null} resultado da escolha ou null se nao houver decisao configurada
     */
    registrarEscolha(opcaoSelecionada) {
        // Recupera a regra do caso atual.
        const decisao = this.decisaoAtual;

        // Se nenhuma decisao foi configurada antes, nao ha como validar a escolha.
        if (!decisao || !decisao.opcaoCorreta) {
            console.warn('Nenhuma decisao atual configurada. A escolha nao foi registrada.');
            return null;
        }

        // Compara a opcao escolhida com a opcao correta cadastrada.
        const acertou = opcaoSelecionada === decisao.opcaoCorreta;

        // Atualiza os contadores e o saldo de acordo com o resultado.
        if (acertou) {
            this.registrarAcerto(decisao.recompensa);
        } else {
            this.registrarErro(decisao.penalidade);
        }

        const barraProgresso = this.aplicarResultadoNaBarra(acertou);

        // Salva os detalhes da ultima escolha feita pelo jogador.
        // Esse objeto e importante para cenas de feedback e tela de resumo.
        this.ultimoResultado = {
            id: decisao.id,
            titulo: decisao.titulo,
            opcaoSelecionada,
            opcaoCorreta: decisao.opcaoCorreta,
            acertou,
            feedback: acertou ? decisao.feedbackAcerto : decisao.feedbackErro,
            barraProgresso
        };

        // Retorna o resultado para quem chamou este metodo.
        return this.ultimoResultado;
    }

    /**
     * Avanca para o proximo dia.
     *
     * O que muda:
     * - o numero do dia aumenta
     * - os contadores diarios voltam para zero
     *
     * O que permanece:
     * - saldo acumulado
     * - total geral de acertos
     * - total geral de erros
     *
     * Isso permite ter um resumo "do dia" sem perder o progresso total da partida.
     */
    proximoDia() {
        this.dia++;
        this.acertosDia = 0;
        this.errosDia = 0;
        this.contasPagasHoje = false; // Permite pagar contas no novo dia.
        this.porcentagemDescontoAlimentacao = 0; // Reseta o desconto para o novo dia.
        this.atualizarBarraProgresso(0, { motivo: 'novo-dia', animado: false });

        this.emitirMudanca('diaAlterado', {
            resumo: this.getResumo(),
            barraProgresso: this.getBarraProgressoDia()
        });
    }

    /**
     * Retorna o resultado mais recente registrado.
     *
     * Normalmente e usado por cenas de feedback, para descobrir:
     * - se o jogador acertou ou errou
     * - qual opcao ele escolheu
     * - qual era a opcao correta
     * - quais mensagens devem ser exibidas
     *
     * @returns {Object|null}
     */
    getUltimoResultado() {
        return this.ultimoResultado;
    }

    /**
     * Retorna um resumo do estado atual do jogo.
     *
     * Esse metodo e util quando uma cena quer montar uma tela de resumo,
     * HUD, relatorio ou qualquer interface com informacoes do progresso.
     *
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
            barraProgressoDia: this.getBarraProgressoDia(),
            salarioBase: SALARIO_FIXO_INICIAL,
            ganhoPorAcerto: GANHO_POR_ACERTO,
            perdaPorErro: PERDA_POR_ERRO,
            ultimoResultado: this.ultimoResultado
        };
    }

    /**
     * Permite que cenas e componentes reajam a mudancas no estado.
     *
     * @param {(evento: Object) => void} callback
     * @returns {() => void} funcao para cancelar a inscricao
     */
    inscrever(callback) {
        if (typeof callback !== 'function') {
            return () => {};
        }

        this.ouvintes.add(callback);
        return () => {
            this.ouvintes.delete(callback);
        };
    }

    /**
     * Retorna o estado atual da barra diaria em formato amigavel para a HUD.
     *
     * @returns {{valor: number, percentual: number, etapa: string}}
     */
    getBarraProgressoDia() {
        const valor = clamp(this.progressoBarraDia, 0, 3);
        const percentual = [0, 0.33, 0.66, 1][valor] ?? 0;
        const etapa = ['vazia', 'vermelha', 'amarela', 'verde'][valor] || 'vazia';

        return {
            valor,
            percentual,
            etapa
        };
    }

    /**
     * Ajusta o estagio atual da barra e notifica a interface quando houver mudanca.
     *
     * @param {number} novoValor
     * @param {{motivo?: string, animado?: boolean}} options
     * @returns {{valor: number, percentual: number, etapa: string}}
     */
    atualizarBarraProgresso(novoValor, options = {}) {
        const valorAjustado = clamp(Math.round(novoValor), 0, 3);
        const houveMudanca = valorAjustado !== this.progressoBarraDia;

        this.progressoBarraDia = valorAjustado;

        const barraProgresso = this.getBarraProgressoDia();

        if (houveMudanca) {
            this.emitirMudanca('barraProgressoAtualizada', {
                barraProgresso,
                motivo: options.motivo || 'manual',
                animado: options.animado !== false
            });
        }

        return barraProgresso;
    }

    /**
     * Sobe a barra em um estagio quando ha acerto e desce quando ha erro.
     *
     * @param {boolean} acertou
     * @returns {{valor: number, percentual: number, etapa: string}}
     */
    aplicarResultadoNaBarra(acertou) {
        const delta = acertou ? 1 : -1;
        const motivo = acertou ? 'acerto' : 'erro';
        return this.atualizarBarraProgresso(this.progressoBarraDia + delta, { motivo });
    }

    emitirMudanca(tipo, payload = {}) {
        this.ouvintes.forEach((callback) => {
            callback({
                tipo,
                ...payload
            });
        });
    }
}

// Exporta uma unica instancia da classe.
// Isso faz com que todo o projeto compartilhe exatamente o mesmo estado.
// Em vez de criar varios GameState diferentes, todas as cenas usam este mesmo objeto.
const instance = new GameState();
export default instance;
