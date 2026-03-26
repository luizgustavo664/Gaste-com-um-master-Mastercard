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
            'Agora vamos fazer um teste.',
            'Eu vou simular um cliente para voce analisar.',
            'Imagine que estou no lugar dele.'
        ],

        // Falas principais do cliente durante a simulacao.
        falasNPC: [
            'Ola meu nome e Dante',
            'Cara... a minha banda finalmente conseguiu uma gig legal...',
            'So que eu nao sei se devo gastar com isso agora',
            'Me de sua opiniao, por favor.'
        ],

        // Configuracao da decisao usada pela cena e pelo GameState.
        configDecisao: {
            id: 'tutorial-dante',
            titulo: 'Caso Dante',
            opcaoCorreta: 'red',
            feedbackAcerto: [
                'Boa decisao. Nem todo gasto deve virar prioridade so porque parece empolgante.',
                'Voce ajudou Dante a pensar no impacto financeiro antes de agir.'
            ],
            feedbackErro: [
                'Essa escolha pode incentivar um gasto fora de hora.',
                'Dante precisava avaliar melhor o momento financeiro antes de assumir essa despesa.'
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
            'Pressione espaço para iniciar a conversa'
        ],

        // Falas especificas deste cliente.
        falasNPC: [
            ' Oi, consultor… eu estou tentando organizar melhor minhas finanças.',
            ' Eu vi uma geladeira por R$ 1.200,00, mas no momento tenho só R$ 300,00 disponíveis.',
            ' Eu até conseguiria parcelar no crédito… mas isso ia comprometer meu orçamento nos próximos meses.',
            'Não é uma compra urgente agora, ainda dá pra segurar um pouco.',
            'Eu estava pensando em esperar e me planejar melhor antes de comprar.',
            'Você acha que eu devo adiar essa compra por enquanto?'
        ],

        // Regras da decisao para este atendimento.
        configDecisao: {
            id: 'caso-carlos',
            titulo: 'Caso Carlos',
            opcaoCorreta: 'green',
            feedbackAcerto: [
                'Faz sentido… assim eu consigo me organizar antes de assumir esse gasto.',
                'Posso juntar o dinheiro e evitar parcelamentos desnecessários.',
                'Isso me dá mais controle sobre o meu orçamento.',
                ' Nesse caso, planejar antes foi a melhor escolha.'
            ],
            feedbackErro: [
                'Entendi… então eu compro agora mesmo.',
                'Mas isso vai me deixar comprometido com parcelas por vários meses…',
                'Acho que estou antecipando uma compra sem estar preparado.',
                'Talvez eu devesse ter me planejado melhor antes.'   
            ]
        }
    },

    marcos: {
        spriteCliente: 'npcEmo',
        imagemDados: 'quadroDados',
        intro: [
          "pressione espaço para iniciar a conversa"
        ],
        falasNPC: [
            'Oi, meu nome e Marcos.',
            'Meu fogao quebrou e encontrei um novo por R$ 500,00.',
            'Tenho o dinheiro para pagar a vista, mas pensei em parcelar.',
            'Voce acha que eu devo parcelar essa compra?'
        ],
        configDecisao: {
            id: 'caso-marcos',
            titulo: 'Caso Marcos',
            opcaoCorreta: 'red',
            feedbackAcerto: [
                'Faz sentido… melhor pagar tudo de uma vez.',
                'Assim eu não crio nenhuma dívida.',
                'Resolvo isso agora e sigo tranquilo.',
                'Foi uma decisão mais simples e segura.'
            ],
            feedbackErro: [
                'Entendi… assim eu não gasto tudo agora.',
                'Mas vou ficar com parcelas sem precisar…',
                'Acho que acabei complicando algo que era simples.',
                'Talvez não tenha sido a melhor escolha…'   
            ]
        }
    }
};

// Exporta o mapa completo de NPCs para qualquer cena ou sistema que precisar.
export default NpcData;
