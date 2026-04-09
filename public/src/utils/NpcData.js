// Centraliza os dados dos NPCs usados pela cena SimularCli.
// A ideia deste arquivo e evitar textos e regras "hardcoded" dentro da cena.
// Assim, cada novo cliente pode ser cadastrado aqui sem duplicar logica.
const NpcData = {
    // NPC padrao do tutorial (usado no tutorial de botoes/zoom).
    katia: {
        // Chave da imagem usada para representar o cliente na cena.
        spriteCliente: 'katianpc',

        // Escalas especificas para a Katia (tutorial)
        escalaNPC: 4.0,
        escalaQuadro: 0.35,

        // Chave da imagem exibida no quadro de dados do cliente.
        imagemDados: 'KatiaDados',

        // Mantem o mesmo formato dos demais NPCs para que a SimularCli
        // consiga carregar este caso sem precisar de tratamentos especiais.
        intro: [
            'Pressione espaco para iniciar a conversa'
        ],
        falasNPC: [
            'Ola! Vamos revisar um atendimento de exemplo.',
            'Analise os dados do cliente e depois escolha aprovar (verde) ou rejeitar (vermelho).'
        ],
        configDecisao: {
            id: 'tutorial-katia',
            titulo: 'Caso Katia',
            // No tutorial, qualquer opcao segue o fluxo; escolhemos uma por padrao.
            opcaoCorreta: 'green',
            feedbackAcerto: [
                'Boa! No tutorial, o importante e entender o fluxo.'
            ],
            feedbackErro: [
                'Tudo bem! No tutorial, o importante e entender o fluxo.'
            ]
        }
    },
    dante: {
        // Chave da imagem usada para representar o cliente na cena.
        spriteCliente: 'katianpc',

        // Escalas específicas para a Kátia (tutorial)
        escalaNPC: 4.0,
        escalaQuadro: 0.35,

        // Chave da imagem exibida no quadro de dados do cliente.
        imagemDados: 'KatiaDados',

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
        spriteCliente: 'carlos',

        // Escalas para NPCs padrão
        escalaNPC: 4.0,
        escalaQuadro: 0.20,

        // Enquanto nao houver documento proprio, este NPC reutiliza o quadro padrao.
        imagemDados: 'quadroDadosCarlos',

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
        spriteCliente: 'marcos',
        escalaNPC: 4.0,
        escalaQuadro: 0.20,
        imagemDados: 'quadroDadosMarcos',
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
    },

    jessica: {
        spriteCliente: 'jessica',
        escalaNPC: 4.0,
        escalaQuadro: 0.20,
        imagemDados: 'quadroDadosJessica',
        intro: [
            "pressione espaço para iniciar a conversa"
        ],
        falasNPC: [
            'Oi, meu nome e Jéssica.',
            'Eu preciso comprar material escolar para eles, vai dar cerca de R$ 300,00.',
            'Esse valor é exatamente o que eu tenho disponível esse mês..',
            'Eu estou tentando não me desorganizar… porque qualquer erro pode me apertar depois.',
            'Pensei em usar o cartão pré-pago com esse valor que a escola do meu filho forneceu, para não correr o risco de gastar mais do que posso.',
            'Você acha que faz sentido usar o cartão pré-pago nesse caso?'
        ],
        configDecisao: {
            id: 'caso-jessica',
            titulo: 'Caso Jéssica',
            opcaoCorreta: 'green',
            feedbackAcerto: [
                ' Entendi… assim eu limito exatamente o quanto posso gastar.',
                ' Isso me ajuda a não sair do controle, mesmo usando todo o valor.',
                'Evito gastar além do que eu tenho.',
                'Nesse caso, o cartão pré-pago me dá mais segurança.'
            ],
            feedbackErro: [
                'Certo… então eu não uso o cartão pré-pago.',
                'Mas assim eu fico mais sujeita a perder o controle do valor…',
                'Como meu orçamento está bem justo, qualquer erro pode me prejudicar.',
                'Acho que nesse caso eu deveria ter buscado mais controle.'
            ]
        }
    },

    roberto: {
        spriteCliente: 'roberto',
        escalaNPC: 4.0,
        escalaQuadro: 0.20,
        imagemDados: 'quadroDadosRoberto',
        intro: [
            "pressione espaço para iniciar a conversa"
        ],
        falasNPC: [
            'Vi um tênis de R$ 400,00 que gostei muito.',
            'Mas tenho só R$ 200,00 sobrando.',
            'Não é uma necessidade agora.',
            'Você acha que eu devo comprar?'
        ],
        configDecisao: {
            id: 'caso-roberto',
            titulo: 'Caso Roberto',
            opcaoCorreta: 'red',
            feedbackAcerto: [
                'É… melhor segurar.',
                'Tenho outras prioridades.',
                'Posso comprar depois com mais tranquilidade.',
                'Foi mais consciente esperar.'
            ],
            feedbackErro: [
                'Boa… eu pego agora.',
                'Mas vou ficar sem dinheiro depois…',
                'Acho que coloquei vontade na frente do essencial.',
                'Talvez eu devesse pensar melhor…'
            ]
        }
    },

    alex: {
        spriteCliente: 'alex',
        escalaNPC: 4.0,
        escalaQuadro: 0.20,
        imagemDados: 'quadroDadosAlex',
        intro: [
            "pressione espaço para iniciar a conversa"
        ],
        falasNPC: [
            'Quero comprar um smartwatch de R$ 1.650,00.',
            'Tenho renda para pagar.',
            'Mas não tenho reserva de emergência.',
            'Você acha que eu devo comprar agora?',

        ],
        configDecisao: {
            id: 'caso-alex',
            titulo: 'Caso Alex',
            opcaoCorreta: 'red',
            feedbackAcerto: [
                'Entendi… então eu compro agora mesmo.',
                'Mas isso vai me deixar comprometido com parcelas por vários meses…',
                'Acho que estou antecipando uma compra sem estar preparado.',
                'Foi uma escolha mais equilibrada.'
            ],
            feedbackErro: [
                'Consigo pagar sem problema.',
                'Mas fico sem nenhuma segurança.',
                'Estou assumindo risco desnecessário.',
                'Talvez não seja a melhor decisão…'
            ]
        }
    },

    julia: {
        spriteCliente: 'julia',
        escalaNPC: 4.0,
        escalaQuadro: 0.20,
        imagemDados: 'quadroDadosJulia',
        intro: [
            "pressione espaço para iniciar a conversa"
        ],
        falasNPC: [
            'Tenho um negócio de lanches.',
            'Quero comprar uma chapa de R$ 3.500,00.',
            'Parcelas de R$ 350,00.',
            'Isso pode aumentar minha renda.',
            'Devo investir agora?'
        ],

        configDecisao: {
            id: 'caso-julia',
            titulo: 'Caso Júlia',
            opcaoCorreta: 'green',
            feedbackAcerto: [
                'Entendi… isso é um investimento.',
                'Pode aumentar minha produção.',
                'Não é um gasto, é uma ferramenta.',
                'Faz sentido assumir esse investimento.'
            ],
            feedbackErro: [
                'Posso esperar…',
                'Mas isso pode atrasar meu crescimento.',
                'Acho que posso estar perdendo uma oportunidade.',
                'Talvez eu devesse avaliar melhor isso…'
            ]
        }
    }




};

// Exporta o mapa completo de NPCs para qualquer cena ou sistema que precisar.
export default NpcData;
