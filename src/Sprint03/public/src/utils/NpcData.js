// Centraliza os dados dos NPCs usados pela cena SimularCli.
// A ideia deste arquivo e evitar textos e regras "hardcoded" dentro da cena.
// Assim, cada novo cliente pode ser cadastrado aqui sem duplicar logica.
const NpcData = {
    // NPC padrao do tutorial.
    dante: {
        // Chave da imagem usada para representar o cliente na cena.
        spriteCliente: 'npcEmo',

        // Chave da imagem exibida no quadro de dados do cliente.
        imagemDados: 'quadroDados',

        // Falas exibidas antes do atendimento propriamente comecar.
        intro: [
            "Agora vamos fazer um teste.",
            "Eu vou simular um cliente para voce analisar.",
            "Imagine que estou no lugar dele."
        ],

        // Falas principais do cliente durante a simulacao.
        falasNPC: [
            "Ola meu nome e Dante",
            "Cara... a minha banda finalmente conseguiu uma gig legal...",
            "So que eu nao sei se devo gastar com isso agora",
            "Me de sua opiniao, por favor."
        ],

        // Configuracao completa da decisao que sera enviada ao GameState.
        configDecisao: {
            // Identificador interno do caso.
            id: 'tutorial-dante',

            // Titulo apresentado nas telas de controle/resumo.
            titulo: 'Caso Dante',

            // Cor correta para a resposta esperada deste caso.
            opcaoCorreta: 'red',

            // Valor que o jogador recebe se acertar a decisao.
            recompensa: 150,

            // Valor descontado se o jogador errar.
            penalidade: 50,

            // Mensagens disponiveis para feedback positivo.
            feedbackAcerto: [
                "Boa decisao. Nem todo gasto deve virar prioridade so porque parece empolgante.",
                "Voce ajudou Dante a pensar no impacto financeiro antes de agir."
            ],

            // Mensagens disponiveis para feedback negativo.
            feedbackErro: [
                "Essa escolha pode incentivar um gasto fora de hora.",
                "Dante precisava avaliar melhor o momento financeiro antes de assumir essa despesa."
            ]
        }
    },

    // Exemplo de segundo NPC para reaproveitar a mesma cena.
    carlos: {
        // Enquanto nao houver arte propria, este NPC reutiliza o sprite padrao.
        spriteCliente: 'npcEmo',

        // Enquanto nao houver documento proprio, este NPC reutiliza o quadro padrao.
        imagemDados: 'quadroDados',

        // Introducao usada quando a cena e iniciada com o caso do Carlos.
        intro: [
            "Temos um novo atendimento para voce analisar.",
            "Leia a situacao com calma antes de decidir.",
            "Cada detalhe pode mudar a melhor orientacao."
        ],

        // Falas especificas deste cliente.
        falasNPC: [
            "Oi, eu sou Carlos.",
            "Recebi uma oferta de emprestimo muito facil no celular.",
            "A parcela parece pequena, mas eu nem conferi os juros ainda.",
            "Voce acha que eu devo aceitar agora?"
        ],

        // Regras da decisao para este atendimento.
        configDecisao: {
            // Identificador unico do caso.
            id: 'caso-carlos',

            // Titulo do atendimento.
            titulo: 'Caso Carlos',

            // Resposta correta para este cenario.
            opcaoCorreta: 'red',

            // Bonus por orientar corretamente.
            recompensa: 120,

            // Penalidade por orientar incorretamente.
            penalidade: 60,

            // Textos de acerto para a tela de feedback.
            feedbackAcerto: [
                "Correto. Aceitar credito sem avaliar juros e condicoes pode gerar endividamento.",
                "Carlos precisava analisar o custo total antes de decidir."
            ],

            // Textos de erro para a tela de feedback.
            feedbackErro: [
                "Essa orientacao ignora um risco importante.",
                "Antes de contratar um emprestimo, Carlos deveria comparar juros e entender o impacto no orçamento."
            ]
        }
    }
};

// Exporta o mapa completo de NPCs para qualquer cena ou sistema que precisar.
export default NpcData;
