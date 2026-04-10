<img src="./assets/logointeli.png">


# GDD - Game Design Document - Módulo 1 - Inteli

**_Os trechos em itálico servem apenas como guia para o preenchimento da seção. Por esse motivo, não devem fazer parte da documentação final_**

## Nome do Grupo

#### Nomes dos integrantes do grupo

Arthur Dantas Pereira Loyola 
<br>
Bento Rodrigues Tenório
<br>
Dominique Lacerda Miller
<br>
Luiz Gustavo Campos Cazelatto
<br>
Luca Mancuso Ferraresi
<br>
Mateus Villas Boas Fischel
<br>
Rafael Campos Bibancos Rivieri
<br>
Rafael Morgado Ferreira
<br>

## Sumário

[1. Introdução](#c1)

[2. Visão Geral do Jogo](#c2)

[3. Game Design](#c3)

[4. Desenvolvimento do jogo](#c4)

[5. Casos de Teste](#c5)

[6. Conclusões e trabalhos futuros](#c6)

[7. Referências](#c7)

[Anexos](#c8)

<br>


# <a name="c1"></a>1. Introdução (sprints 1 a 4) <!-- Seção 1 revisada por Luca após feedback da sprint 2 -->

## 1.1. Plano Estratégico do Projeto

### 1.1.1. Contexto da indústria (sprint 2)

O setor de pagamentos e serviços financeiros digitais, tanto no Brasil quanto internacionalmente, inclui grandes players como Mastercard, Visa e Paypal (IE UNIVERSITY, 2026), além de empresas nacionais e fintechs como Cielo, Nubank e Mercado Pago (DISTRITO, 2026). A indústria atua principalmente no modelo B2B2C (Business-to-Business-to-Consumer), onde as bandeiras conectam bancos, lojas e consumidores para que os pagamentos aconteçam, e geram receita cobrando taxas por transação e oferecendo serviços como segurança e análise de dados (ADOBE, 2025). Com o crescimento dos pagamentos digitais, a digitalização do crédito, o avanço do Embedded Finance e o uso de IA para prevenção de fraudes (DOCK, 2025), o mercado torna-se cada vez mais competitivo, inovador e promissor para a inclusão financeira e o fortalecimento das práticas de sustentabilidade e métricas ESG. 

DISTRITO. Maiores fintechs do mercado brasileiro. Disponível em: https://www.distrito.me/blog/maiores-fintechs-do-mercado-brasileiro. Acesso em: 23 fev. 2026.
IE UNIVERSITY. Top fintech companies. Disponível em: https://www.ie.edu/uncover-ie/top-fintech-companies-master-in-financial-technology/. Acesso em: 23 fev. 2026.
ADOBE. What is B2B2C ecommerce? Disponível em: https://business.adobe.com/blog/basics/what-is-b2b2c-ecommerce. Acesso em: 23 fev. 2026.
DOCK. Tendências 2026 no setor financeiro. Disponível em: https://dock.tech/fluid/blog/financeiro/tendencias-2026/. Acesso em: 23 fev. 2026.
<!-- revisado por Luca-->

#### 1.1.1.1. Modelo de 5 Forças de Porter (sprint 2) 
<!-- Seção 1.1.1.1 artefato 4 revisado por Dominique -->

**Ameaça de Novos Entrantes:**
A ameaça de novos entrantes no setor em que o jogo da Mastercard está inserido pode ser considerada baixa. Criar uma empresa que concorra diretamente com a Mastercard exige alto investimento em tecnologia, segurança cibernética e infraestrutura global de processamento de pagamentos (DOCK, 2024). 
Além disso, existem barreiras regulatórias impostas por órgãos como o Banco Central do Brasil, que regulam arranjos de pagamento e exigem forte conformidade regulatória (BANCO CENTRAL DO BRASIL, 2026; MATTOS FILHO, 2026). Outro fator relevante é a confiança da marca e as parcerias com bancos emissores no mundo todo. Segundo relatório da própria Mastercard, a empresa opera em mais de 200 países e territórios (MASTERCARD, 2026), o que demonstra elevada escala global e forte barreira de entrada. Assim, embora outras fintechs possam criar soluções digitais, competir diretamente no nível de bandeira global é difícil.

**Análise da Ameaça de Produtos ou Serviços Substitutos:** 

A ameaça de substitutos, por outro lado, é mais significativa. No Brasil, o sistema de pagamentos instantâneos Pix, já representa parcela relevante das transações financeiras e reduz a dependência do cartão em algumas situações  (BANCO CENTRAL DO BRASIL, 2026). 	
Somando a isso, carteiras digitais como PayPal e Apple Pay ampliam as opções de pagamento disponíveis ao consumidor (CAPITALONESHOPPING, 2026). Segundo estatísticas globais de redes de pagamento, alternativas digitais e métodos emergentes tendem a crescer em volume e participação de mercado (COINLAW, 2026). Criptomoedas também surgem como alternativa em determinados nichos.
Esses substitutos podem reduzir parcialmente o poder das bandeiras tradicionais, especialmente em pagamentos do dia a dia. Portanto, a ameaça de substitutos é alta, pois oferecem conveniência e, em alguns casos, custos menores.

**Poder de barganha dos fornecedores:**
O poder de barganha dos fornecedores é moderado. No caso da Mastercard, os principais fornecedores incluem bancos emissores, empresas de tecnologia, infraestrutura digital e desenvolvedores de software. Embora a Mastercard tenha grande poder econômico, ela depende de bancos parceiros para emitir cartões e expandir sua base de clientes  (WISE, 2026). 	
Ademais, plataformas tecnológicas globais e sistemas de nuvem possuem relevância estratégica para a operação (DOCK, 2024). No entanto, devido ao porte da Mastercard e à sua capacidade de negociar em escala global, esses fornecedores dificilmente conseguem pressioná-la de forma significativa. Assim, o poder de barganha existe, mas é limitado.

Poder de barganha dos clientes:
Já o poder de barganha dos clientes pode ser considerado moderado. A Mastercard, sendo uma rede de processamento de pagamentos e não um banco emissor  (WISE, 2026), considera seus clientes as instituições financeiras, fintechs e grandes corporações que emitem seus cartões e utilizam sua tecnologia. Bancos podem optar por trabalhar com mais de uma bandeira, como Visa e Mastercard simultaneamente, aumentando seu poder de negociação. Grandes varejistas também pressionam por redução de taxas de transação. 
Nesse contexto, consumidores finais podem migrar para meios alternativos como Pix ou carteiras digitais (BANCO CENTRAL DO BRASIL, 2026). Dessa forma, embora a Mastercard tenha forte posição de mercado (QUARTR, 2026), seus clientes possuem alternativas viáveis, elevando seu poder de barganha.

**Rivalidade entre concorrentes existentes:**
A rivalidade entre os concorrentes no setor de pagamentos é alta, especialmente entre as grandes redes como Visa e Mastercard. Dados de 2025 mostram que a Visa detém cerca de 52,2% do mercado global de cartões por participação de mercado, enquanto a Mastercard representa aproximadamente 21,6%, uma diferença significativa, mas ainda assim indicativa de competição intensa, já que juntas dominam grande parte do setor (QUARTR, 2026).
Essa posição de liderança das duas empresas é tão consolidada que, fora da China, Visa e Mastercard respondem por cerca de 90 % do processamento de pagamentos eletrônicos, ou seja, as duas empresas dominam a maior parte do mercado de forma conjunta, criando um cenário de forte rivalidade entre elas para manter e expandir participação (QUARTR, 2026).
Adicionalmente, estatísticas de transações e volumes reforçam essa disputa: segundo análises setoriais, em setores de varejo, a Visa processa volumes mais elevados do que a Mastercard com grande domínio em transações físicas e online, ao mesmo tempo em que a Mastercard foca também em segmentos premium e mercados emergentes, o que intensifica a competição por nichos (PAVIC, 2026).
Mesmo com esse domínio de mercado, outros players como a China UnionPay e fintechs como PayPal e Stripe estão crescendo em segmentos específicos ou integrando-se a novas formas de pagamento, o que pode aumentar a pressão competitiva no futuro. Embora esses concorrentes não superem diretamente Mastercard e Visa em escala global, eles contribuem para um ambiente competitivo mais dinâmico. Portanto a rivalidade é considerada alta (QUARTR, 2026).

BANCO CENTRAL DO BRASIL. Instituição de pagamento. Disponível em: https://www.bcb.gov.br/estabilidadefinanceira/instituicaopagamento. Acesso em: 24 fev. 2026.
MATTOS FILHO. Banco Central: normas de segurança. Disponível em: https://www.mattosfilho.com.br/unico/banco-central-normas-seguranca/. Acesso em: 24 fev. 2026.
DOCK. Infraestrutura de pagamentos e a importância da tecnologia. Disponível em: https://dock.tech/fluid/blog/financeiro/infraestrutura-de-pagamentos/. Acesso em: 24 fev. 2026.
COINLAW. Global payment network statistics. Disponível em: https://coinlaw.io/global-payment-network-statistics/. Acesso em: 24 fev. 2026.
CAPITALONESHOPPING. Digital Wallet Statistics (2026): Users, Growth Rate & Trends. Disponível em: https://capitaloneshopping.com/research/digital-wallet-statistics. Acesso em: 24 fev. 2026.
WISE. Mastercard: o que é e como funciona o cartão de crédito. Disponível em: https://wise.com/br/blog/mastercard-cartao-de-credito. Acesso em: 24 fev. 2026.
BANCO CENTRAL DO BRASIL. Pix em números — estatísticas. Disponível em: https://www.bcb.gov.br/estabilidadefinanceira/pix-em-numeros-estatisticas. Acesso em: 24 fev. 2026.
REVENUE MEMO. Payment processing industry statistics. Disponível em: https://www.revenuememo.com/p/payment-processing-industry-statistics. Acesso em: 24 fev. 2026.
QUARTR. Visa and Mastercard: the global payment duopoly. Disponível em: https://quartr.com/insights/company-research/visa-and-mastercard-the-global-payment-duopoly. Acesso em: 24 fev. 2026.
PAVIC, Marko. Analysis & comparison: Visa & Mastercard’s latest results (LinkedIn). Disponível em: https://www.linkedin.com/pulse/analysis-comparison-visa-mastercards-latest-results-fiscal-pavic--dzsee. Acesso em: 24 fev. 2026.

### 1.1.2. Análise SWOT (sprint 2) 
<!-- Seção 1.1.2 artefato 4 revisado por Dominique e Arthur -->

<img src="./assets/imagenssecao1/swot.png">

Forças

Tema educativo relevante: Esta é uma força pois o tema é real e impacta a qualidade de vida de diversas pessoas, aumentando assim o valor do jogo.
Mecânica simples e acessível: É uma vantagem pois facilita o aprendizado para qualquer jogador.
Plataforma mobile acessível: Este é um ponto forte, pois o jogo tem um maior alcance de muitos jogadores.
Orientação de uma marca global consolidada e reconhecida: A orientação da Mastercard é positiva pois concede uma maior credibilidade ao jogo.
Público-alvo bem definido: Com isso, o jogo pode alcançar seu público-alvo desejo de uma forma mais eficaz.

Fraquezas

Número baixo de níveis: É um problema pois reduz o tempo de jogo.
Ciclo de jogo repetitivo: Este é um ponto fraco, pois reduz a motivação dos jogadores.
Tempo de produção limitado: É uma fraqueza pois pode afetar a qualidade do jogo.
Conteúdo inicial reduzido: Ponto fraco pois reduz a variedade de experiências que os jogadores podem ter.
Experiência limitada da equipe: Falha pois pode causar desafios técnicos no jogo.
Limitações de recursos: É problemático pois podem dificultar melhorias e expansões do jogo.

Oportunidades

Crescimento da educação financeira: Esta é uma oportunidade, pois cria mais demanda pelo jogo, que é uma ferramenta educacional.
Possibilidade de uso em escolas: Isso se torna positivo pois abre mais possibilidades para o jogo de uma forma educativa.
Expansão futura do jogo: Vantagem pois o jogo pode ser expandido no futuro.
Mercado mobile em expansão: Com um maior público, abre mais possibilidades para o jogo.

Ameaças

Concorrência no mercado de jogos de plataforma mobile: Esta é uma ameaça, pois o jogo pode ser substituído por outro.
Baixo interesse em jogos educativos: Ameaçador pois algumas pessoas podem preferir jogar por diversão.
Baixo nível de engajamento dos jogadores ao longo do tempo: Se torna um problema pois os jogadores só jogam por um curto período de tempo e não voltariam mais a jogá-lo.

A Mastercard possui diversas vantagens competitivas, como marca global consolidada, forte presença no Brasil e expertise tecnológica (NUBANK, 2024), relevantes para a análise e as escolhas do projeto Spend Like a Master (SWOOTEMPLATE, 2025). Contudo, no ambiente interno, apresenta limitações como a dependência de seus bancos parceiros e a ausência de um relacionamento direto com o consumidor final (ADOBE, 2025). No ambiente externo, por sua vez, o mercado apresenta oportunidades significativas como o baixo nível de educação financeira no país (BRASIL, 2024), o uso da gamificação e as iniciativas ESG. Por outro lado, ameaças incluem a ascensão das fintechs educacionais (BRASIL, 2024) a regulamentação e a popularização do PIX, que pode reduzir o uso de cartões (REUTERS, 2024).
SWOTTEMPLATE. Mastercard competitors. Disponível em: https://swottemplate.com/blogs/competitors/mastercard-competitors. Acesso em: 23 fev. 2026.
ADOBE. What is B2B2C ecommerce? Disponível em: https://business.adobe.com/blog/basics/what-is-b2b2c-ecommerce. Acesso em: 23 fev. 2026.
NUBANK. Nubank and Mastercard exclusive study reveals path to advancing beyond access toward financial health. Disponível em: https://international.nubank.com.br/company/nubank-and-mastercard-exclusive-study-reveals-path-to-advancing-beyond-access-toward-financial-health/. Acesso em: 23 fev. 2026.
BRASIL. Tecnologia e finanças digitais: uma revolução em movimento. Disponível em: https://www.gov.br/investidor/pt-br/penso-logo-invisto/tecnologia-e-financas-digitais-uma-revolucao-em-movimento. Acesso em: 23 fev. 2026.
REUTERS. Brazil’s Pix payments are killing cash. Are credit cards next? Disponível em: https://www.reuters.com/business/finance/brazils-pix-payments-are-killing-cash-are-credit-cards-next-2024-04-02/. Acesso em: 23 fev. 2026.



### 1.1.3. Missão / Visão / Valores (sprint 2) 
<!-- Seção 1.1.3 artefato 4 revisado por Dominique -->

Missão:

Promover educação financeira de forma prática e acessível por meio de uma experiência digital gamificada, incentivando os jogadores a aprender a organizar seus gastos, tomar decisões conscientes e melhorar sua saúde financeira enquanto se divertem.

Visão:

Tornar-se uma ferramenta digital de referência no ensino de educação financeira para jovens e iniciantes, utilizando a gamificação como meio de promover aprendizado significativo e mudança de comportamento financeiro.

Valores:

- Inclusão e acessibilidade
O jogo é desenvolvido para ser acessível a diferentes públicos, garantindo que qualquer pessoa possa aprender e participar da experiência.

- Educação financeira prática
O aprendizado acontece por meio da prática, incentivando o jogador a tomar decisões financeiras e entender suas consequências.

- Consciência e responsabilidade financeira
O jogo estimula escolhas conscientes sobre gastos, planejamento e priorização de recursos.

- Pensamento estratégico
Os jogadores são incentivados a analisar situações, planejar ações e tomar decisões financeiras de forma estratégica.

- Melhoria contínua da experiência
O projeto busca evoluir constantemente, aprimorando a jogabilidade e a experiência do usuário com base em testes e feedback.

NATIONS UNIES – BRASIL. Objetivos de Desenvolvimento Sustentável (ODS). Disponível em: https://brasil.un.org/pt-br/sdgs. Acesso em: 23 fev. 2026.

MASTERCARD. Encontre um cartão. Disponível em: https://www.mastercard.com/br/pt/personal/find-a-card.html. Acesso em: 23 fev. 2026.

### 1.1.4. Proposta de Valor (sprint 4)
<!-- Seção 1.1.4. artefato 9 revisado por Dominique -->

<img src="./assets/imagenssecao1/imagemPVC.png">

O Canvas de Proposta de Valor parte da análise de um problema estrutural no contexto brasileiro: a dificuldade de transformar o acesso ao crédito em decisões financeiras eficientes. Dados da Confederação Nacional do Comércio (CNC), por meio da Pesquisa de Endividamento e Inadimplência do Consumidor (PEIC, 2024), indicam que aproximadamente 78% das famílias brasileiras estão endividadas, enquanto a Serasa aponta cerca de 73 milhões de inadimplentes. Esse cenário evidencia que o principal desafio não está na oferta de crédito, mas na forma como ele é utilizado no cotidiano. Complementarmente, dados do Banco Central do Brasil demonstram que o crédito rotativo do cartão pode ultrapassar 300% ao ano, configurando-se como uma das modalidades mais caras do sistema financeiro. Nesse contexto, estudos da OCDE indicam que baixos níveis de educação financeira estão diretamente associados à pior qualidade na tomada de decisão e a maiores níveis de endividamento.


No que se refere ao perfil do cliente, as tarefas do usuário (customer jobs) envolvem administrar uma renda limitada, tomar decisões frequentes de consumo, escolher entre diferentes formas de pagamento, controlar o uso do cartão de crédito e organizar prioridades financeiras diante de restrições orçamentárias. Além disso, o usuário precisa planejar gastos futuros e lidar com imprevistos, o que exige uma visão estruturada da própria realidade financeira.


Em relação às dores (pains), essas tarefas são frequentemente comprometidas pela dificuldade de compreender o custo total das decisões, especialmente em situações que envolvem juros compostos e parcelamentos. Observa-se também a presença de comportamento impulsivo, com priorização do curto prazo, além do uso recorrente de crédito de alto custo, como o rotativo do cartão. Soma-se a isso a ausência de planejamento financeiro consistente e a dificuldade de visualizar os impactos das decisões no longo prazo. Evidências do Banco Central reforçam que parte significativa da população não compreende plenamente o funcionamento dos juros, enquanto a OCDE aponta a relação direta entre baixa educação financeira e maior vulnerabilidade econômica.


No que diz respeito aos ganhos esperados (gains), destaca-se o aumento do controle financeiro, permitindo decisões baseadas no custo total das operações e não apenas no valor das parcelas. Espera-se também a redução do uso de crédito de alto custo, maior previsibilidade financeira e capacidade de antecipar consequências futuras. Além disso, há ganhos relacionados à segurança no uso de instrumentos financeiros, como cartão de crédito e financiamentos, bem como maior autonomia na gestão do dinheiro.


No mapa de valor, a solução proposta consiste em um jogo educacional gamificado (produto/serviço) que simula situações financeiras do cotidiano, no qual o usuário assume o papel de um consultor e toma decisões com base em dados financeiros apresentados.


Como aliviadores de dores (pain relievers), a solução torna visível o impacto dos juros e do tempo sobre as decisões, reduzindo a abstração desses conceitos. Ao expor o usuário às consequências acumuladas de suas escolhas em um ambiente seguro, o sistema reduz a impulsividade e incentiva uma análise mais criteriosa. Além disso, o feedback educativo contextualizado permite compreender não apenas o resultado da decisão, mas também o raciocínio financeiro envolvido.


Como criadores de ganho (gain creators), a solução promove aprendizado ativo por meio da prática e repetição, facilitando a internalização de conceitos financeiros e sua aplicação no cotidiano. A progressão por níveis e o aumento da complexidade dos cenários contribuem para o desenvolvimento de uma visão estruturada sobre o uso do crédito e o planejamento financeiro. Esse processo aumenta a confiança do usuário e reduz a probabilidade de erros recorrentes. Adicionalmente, a abordagem gamificada eleva o engajamento e a retenção do conteúdo, superando limitações comuns de métodos tradicionais de educação financeira.


Dessa forma, observa-se um alinhamento consistente entre as dores do cliente e os elementos da solução proposta. O problema central, relacionado à baixa qualidade das decisões financeiras, é diretamente abordado por meio da simulação prática e da experimentação em ambiente controlado, permitindo que o usuário compreenda, de forma concreta, os impactos de suas escolhas. Esse direcionamento está alinhado ao contexto estratégico da Mastercard, ao incentivar o uso consciente do crédito, reduzir o risco de inadimplência e contribuir para a formação de consumidores mais preparados, fortalecendo a sustentabilidade do sistema financeiro.


REFERÊNCIAS


CONFEDERAÇÃO NACIONAL DO COMÉRCIO (CNC). Pesquisa de Endividamento e Inadimplência do Consumidor (PEIC), 2024. Disponível em: https://portaldocomercio.org.br/?s=Pesquisa+de+Endividamento+e+Inadimpl%C3%AAncia+do+Consumidor
. Acesso em: 27 mar. 2026.


SERASA. Indicadores de inadimplência no Brasil. Disponível em: https://www.serasa.com.br/imprensa/
. Acesso em: 27 mar. 2026.


BANCO CENTRAL DO BRASIL. Relatório de Economia Bancária. Disponível em: https://www.bcb.gov.br/publicacoes/relatorioeconomiabancaria
. Acesso em: 27 mar. 2026.


ORGANISATION FOR ECONOMIC CO-OPERATION AND DEVELOPMENT (OCDE). Educação financeira. Disponível em: https://www.oecd.org/financial/education/
. Acesso em: 27 mar. 2026.



### 1.1.5. Descrição da Solução Desenvolvida (sprint 4)

Descrição da solução


A solução, denominada Gaste como um Master, consiste em um jogo digital de educação financeira voltado ao uso consciente de instrumentos de pagamento, especialmente crédito e débito. Baseada em dados da CNC, Serasa, Banco Central e OCDE, que mostram que o principal problema está na forma como o crédito é utilizado e não no acesso, a proposta busca transformar esse cenário por meio de uma experiência prática e acessível.


No jogo, o usuário aprende de forma progressiva, começando por conceitos básicos e avançando em desafios que simulam situações reais do dia a dia. Ao longo da jornada, ele entende quando faz mais sentido usar crédito ou débito, além de utilizar ferramentas simples de simulação de juros e planejamento financeiro para visualizar o impacto de cada decisão.


A experiência é dinâmica e próxima da realidade, com feedback imediato que permite ao usuário aprender com seus erros e acertos. Assim, o Gaste como um Master contribui para decisões financeiras mais conscientes, reduz erros comuns no uso do crédito e débito e fortalece a educação financeira, gerando valor para as pessoas, para a Mastercard e para a sociedade.




REFERÊNCIAS:
 
CONFEDERAÇÃO NACIONAL DO COMÉRCIO (CNC). Pesquisa de Endividamento e Inadimplência do Consumidor (PEIC). Disponível em: https://portaldocomercio.org.br/?s=Pesquisa+de+Endividamento+e+Inadimpl%C3%AAncia+do+Consumidor
. Acesso em: 27 mar. 2026.


SERASA. Indicadores de inadimplência no Brasil. Disponível em: https://www.serasa.com.br/imprensa/
. Acesso em: 27 mar. 2026.


BANCO CENTRAL DO BRASIL. Relatório de Economia Bancária. Disponível em: https://www.bcb.gov.br/publicacoes/relatorioeconomiabancaria
. Acesso em: 27 mar. 2026.


BANCO CENTRAL DO BRASIL. Estatísticas de crédito e taxas de juros. Disponível em: https://www.bcb.gov.br/estatisticas/txjuros
. Acesso em: 27 mar. 2026.


ORGANISATION FOR ECONOMIC CO-OPERATION AND DEVELOPMENT (OCDE). Financial Education and Financial Literacy. Disponível em: https://www.oecd.org/financial/education/
. Acesso em: 27 mar. 2026.


MASTERCARD. TAPI – Projeto Jogo Digital para Educação Financeira, 2026. Material fornecido em contexto acadêmico.



### 1.1.6. Matriz de Riscos (sprint 4)

<img src="./assets/imagenssecao1/Matriz_de_risco_GCM.png">
“A matriz de riscos é uma ferramenta que ajuda a identificar, analisar e priorizar os principais riscos de um projeto, considerando a probabilidade de acontecerem e o impacto que podem gerar, auxiliando na definição de como lidar com cada situação.” A matriz de riscos foi elaborada com base no modelo de probabilidade e impacto (FERRAMENTAS DA QUALIDADE, 2026).

Ameaças:

Risco (Tecnológicos): Falha no sistema de decisão (aprovar/reprovar) 
Descrição: O sistema pode não aplicar corretamente os efeitos das decisões do jogador nos indicadores do jogo, como risco de endividamento, satisfação do cliente e reputação. Além disso, podem ocorrer inconsistências entre a decisão tomada, os dados apresentados nos cards e o feedback educativo exibido, gerando respostas incoerentes. Isso compromete a lógica interna do jogo, reduz a confiabilidade do sistema e prejudica diretamente o aprendizado do jogador.
Probabilidade: Baixa - 30%
Impacto: Alto
Classificação: Média prioridade
Plano de resposta:
Prevenção: definição detalhada das regras de impacto de cada decisão nos indicadores
Mitigação: testes contínuos com múltiplos cenários e validação da coerência entre decisão, dados e feedback
Contingência: correção imediata da lógica de decisão e ajuste dos cálculos dos indicadores


Risco (Tecnológicos): Erro na mecânica do fluxo do jogo
(atendimento, fim do dia e tela de feedback) 
Descrição: Podem ocorrer falhas na transição entre as etapas do jogo, como o atendimento dos NPCs, a finalização do dia e a exibição da tela de feedback. Isso pode gerar interrupções no fluxo, perda de informações ou inconsistência na progressão do jogador, dificultando a compreensão das consequências das decisões tomadas. Além disso, erros nesse fluxo podem comprometer a experiência do usuário e reduzir a clareza do aprendizado ao longo do jogo.
Probabilidade: Média - 50%
Impacto: Muito alto
Classificação: Alta prioridade
Plano de resposta:
Prevenção: definição clara do fluxo do jogo e mapeamento das transições entre estados
Mitigação: testes contínuos do fluxo completo (início -> decisão -> feedback -> próximo dia)
Contingência: correção rápida de bugs e ajustes nas transições e salvamento de progresso


Risco (Usuário): Baixo engajamento devido à repetição das mecânicas
Descrição: A repetição da dinâmica principal do jogo, baseada na análise de dados e tomada de decisão (aprovar ou recusar), pode tornar a experiência previsível e pouco estimulante ao longo do tempo . Caso não haja variação suficiente nos cenários e desafios, o jogador pode perder o interesse, reduzindo seu engajamento e comprometendo a continuidade da experiência e do aprendizado. Além disso, a falta de diversidade nas situações apresentadas pode limitar o desenvolvimento do raciocínio financeiro do jogador, impedindo que ele seja exposto a diferentes tipos de decisões e contextos, o que reduz a efetividade do aprendizado proposto pelo jogo (NIELSEN, 1994).
Probabilidade: Alta - 90%
Impacto: Muito alto
Classificação: Alta prioridade
Plano de resposta:
Prevenção: introdução gradual de novos tipos de clientes, cenários e níveis de complexidade
Mitigação: realização de testes com usuários para identificar pontos de desinteresse
Contingência: adaptação das mecânicas e inclusão de novos elementos de interação e desafio


Risco (Negócio): Baixa aderência da solução ao comportamento financeiro do público-alvo 
Descrição: A solução pode não refletir de forma precisa como o público jovem brasileiro lida com dinheiro no dia a dia, especialmente em relação ao uso de crédito, parcelamentos e organização do orçamento. Caso os cenários não estejam alinhados com essas práticas reais, o jogador pode ter dificuldade em se identificar com as situações apresentadas, reduzindo o engajamento e o impacto da proposta educativa.
Probabilidade: Alta - 70%
Impacto: Alto
Classificação: Alta probabilidade
Plano de resposta:
Prevenção: desenvolvimento de conteúdos alinhados à realidade financeira do público brasileiro
Mitigação: validação da proposta com usuários reais durante o desenvolvimento
Contingência: ajustes na linguagem, cenários e mecânicas para aumentar a identificação do público


Risco (Conteúdo): Limitação e falta de progressão dos conteúdos financeiros
Descrição: O jogo pode não contemplar todas as variáveis e cenários financeiros possíveis e, ao mesmo tempo, não apresentar uma evolução adequada da complexidade ao longo das fases. Isso pode levar a uma visão simplificada das decisões financeiras e limitar o aprendizado do jogador, que deixa de ser exposto a diferentes níveis de dificuldade e a situações mais completas e próximas da realidade.
Probabilidade: Média - 50%
Impacto: Alto
Classificação: Alta prioridade
Plano de resposta: 
Prevenção: planejamento estruturado dos conteúdos com progressão gradual de complexidade
Mitigação: revisão contínua dos cenários e dos objetivos de aprendizado de cada NPC
Contingência: inclusão de novos casos e reorganização das fases


Risco (Éticos/regulatórios): Simplificação que pode levar a interpretações incorretas
Descrição: A simplificação dos conceitos financeiros, necessária para tornar o jogo acessível, pode resultar em explicações incompletas ou generalizadas. Isso pode levar o jogador a interpretações equivocadas sobre temas como uso do crédito, juros e planejamento financeiro.
Probabilidade: Baixa - 30%
Impacto: Moderado
Classificação: Média prioridade
Plano de resposta:
Prevenção: utilização de fontes confiáveis e validação dos conteúdos
Mitigação: inclusão de feedbacks educativos claros e contextualizados
Contingência: revisão e ajuste dos conteúdos


Risco (Design): Falta de coesão visual do jogo
Descrição: Inconsistências nos assets do jogo, como variações no estilo visual (por exemplo, mistura de elementos em 2D e 3D) e falta de padronização nas imagens utilizadas, podem comprometer a identidade visual da solução. Essas diferenças podem causar estranhamento no jogador, dificultar a leitura das informações e gerar confusão na interpretação das decisões. Isso impacta diretamente a experiência do usuário e pode comprometer a efetividade do aprendizado proposto.
Probabilidade: Alta - 70%
Impacto: Moderado
Classificação: Alta prioridade
Plano de resposta:
Prevenção: definição de um padrão visual consistente (guia de estilo)
Mitigação: revisão contínua das telas e validação com usuários
Contingência: ajustes no layout e padronização dos elementos visuais
	

Risco (Acessibilidade): Dificuldade de acesso e uso por diferentes perfis de usuários
Descrição: O jogo pode não ser igualmente acessível para todos os perfis de usuários, especialmente em relação à leitura das informações, compreensão dos elementos visuais ou navegação nas telas. Isso pode dificultar o uso por pessoas com diferentes níveis de familiaridade com tecnologia ou com limitações visuais e cognitivas, reduzindo o alcance da solução e comprometendo a experiência e o aprendizado (W3C, 2018).
Probabilidade: Média - 50%
Impacto: Moderado
Classificação: Média prioridade
Plano de resposta:
Prevenção: uso de linguagem clara, layout simples e boa legibilidade (cores, contraste, tamanho de fonte)
Mitigação:testes com diferentes perfis de usuários
Contingência: ajustes na interface e simplificação da navegação


Oportunidades:

Oportunidade (Educação): Desenvolvimento de aprendizado prático em educação financeira
Descrição: O  jogo permite que o usuário aprenda conceitos financeiros por meio da prática, tomando decisões e observando suas consequências. Isso contribui para um aprendizado mais efetivo, pois o jogador vivencia situações próximas da realidade e compreende os impactos de suas escolhas.
Probabilidade: Média - 50%
Impacto: Alto
Classificação: Alta prioridade
Plano de resposta:
Exploração: reforçar a clareza dos feedbacks educativos após cada decisão
Aproveitamento: estruturar os cenários para evidenciar diferentes conceitos financeiros
Potencialização: incluir indicadores de evolução do aprendizado do jogador
Oportunidade (Produto): Possibilidade de expansão e escalabilidade do jogo
Descrição: A estrutura do jogo permite a criação de novos NPCs, cenários e níveis de complexidade, possibilitando expansão contínua do conteúdo e evolução da experiência do usuário ao longo do tempo.
Probabilidade: Alta - 70%
Impacto: Alto
Classificação: Média prioridade
Plano de resposta:
Exploração: planejar a inclusão de novos níveis e conteúdos
Aproveitamento: estruturar o jogo de forma modular
Potencialização: desenvolver trilhas de aprendizado mais avançadas


REFERÊNCIAS
FERRAMENTAS DA QUALIDADE. Matriz de riscos: matriz de probabilidade e impacto. Disponível em: https://ferramentasdaqualidade.org/matriz-de-riscos-matriz-de-probabilidade-e-impacto/. Acesso em: 25 mar. 2026.- imagem matriz de risco
NIELSEN, Jakob. 10 usability heuristics for user interface design. Nielsen Norman Group, 1994 (atualizado). Disponível em: https://www.nngroup.com/articles/ten-usability-heuristics/. Acesso em: 25 mar. 2026.
W3C. Web Content Accessibility Guidelines (WCAG) 2.1. World Wide Web Consortium, 2018. Disponível em: https://www.w3.org/TR/WCAG21/. Acesso em: 25 mar. 2026.



### 1.1.7. Objetivos, Metas e Indicadores (sprint 4) <!-- revisado por Luca-->

Objetivos 

Desenvolver a capacidade do jogador de interpretar corretamente os dados financeiros apresentados nos cards (renda, gastos, saldo e limites) para apoiar a tomada de decisão.
Ensinar o uso consciente de instrumentos financeiros (crédito, parcelamento e cartão pré-pago) por meio de situações simuladas com NPCs baseados no cotidiano.
Estimular o planejamento financeiro, incentivando o jogador a avaliar prioridades, evitar decisões impulsivas e considerar o impacto futuro das escolhas.
Promover o aprendizado por meio de feedbacks educativos imediatos, explicando as consequências de cada decisão tomada.
Manter o engajamento do jogador ao longo dos dias de atendimento, utilizando mecânicas interativas e variedade de cenários e perfis de clientes.

Metas SMART

As metas foram definidas com base no conceito de metas SMART (RD STATION, 2026).
Garantir que pelo menos 70% dos jogadores completem os 2 dias de atendimento do jogo.
Alcançar uma taxa mínima de 75% de decisões corretas ao final da experiência.
Aumentar em pelo menos 30% o desempenho do jogador entre o início e o final do jogo.
Garantir que 80% dos jogadores compreendam corretamente o feedback educativo após cada decisão (medido por testes ou validação).
Garantir que pelo menos 70% dos jogadores tomem decisões consistentes com o perfil financeiro apresentado nos cenários.

Indicadores (KPIs)

Os indicadores de desempenho (KPIs) foram definidos com base no conceito de métricas aplicado à avaliação de resultados em produtos digitais, conforme apresentado por TOTVS (2026).
Taxa de conclusão da experiência (%) (DIPLOMA GARANTIDO BRASIL, 2026):  Mede a porcentagem de jogadores que completam os 2 dias de atendimento. - Relacionado à Meta 1
Taxa de acerto nas decisões (%) (INVESTING, 2026):  Mede a proporção de decisões corretas ao longo do jogo. - Relacionado à Meta 2
Evolução do desempenho do jogador (%): Compara o desempenho inicial e final do jogador. - Relacionado à Meta 3
Taxa de compreensão do feedback (%):  Mede se o jogador entendeu o motivo do acerto ou erro após cada decisão. - Relacionado à Meta 4
Taxa de coerência das decisões (%): Mede se as decisões tomadas estão alinhadas com os dados financeiros apresentados. - Relacionado à Meta 5

REFERÊNCIAS 

RD STATION. Metas SMART: o que são, como definir e exemplos práticos. Disponível em: https://www.rdstation.com/blog/vendas/metas-smart/. Acesso em: 23 mar. 2026.
DIPLOMA GARANTIDO BRASIL. Taxa de conclusão: importância e cálculo. Disponível em: https://diplomagarantidobrasil.com/glossario/taxa-de-conclusao-importancia-e-calculo/. Acesso em: 23 mar. 2026.
INVESTING. Day trade: taxa de acerto é importante, mas só isso não basta. Disponível em: https://br.investing.com/analysis/day-trade-taxa-de-acerto-e-importante-mas-so-isso-nao-basta-200455907. Acesso em: 27 mar. 2026.
TOTVS. O que é KPI: entenda o conceito e como aplicar. Disponível em: https://www.totvs.com/blog/negocios/o-que-e-kpi/. Acesso em: 27 mar. 2026.


## 1.2. Requisitos do Projeto (sprints 1 e 2) <!-- Revisado por luca -->


\# | Requisitos  
--- | ---
1 | Implementar sistema de feedback educativo contextualizado. - Definir o modelo de feedback educativo.         
2 | Permitir escolhas envolvendo conceitos de débito e crédito. - Definir as opções de decisão financeira e seus impactos.
3 | Implementar planejamento de gastos. - Definir categorias de gastos e regra de cálculo.
4 | Criar mecânica de diálogo com personagens. - Definir estrutura de diálogos e ramificações.
5 | Organizar fila de personagens para consultoria financeira. - Definir lógica de funcionamento da fila (FIFO).
6 | Implementar o personagem principal como consultor financeiro. - Definir indicadores do consultor.
7 | Implementar fases do jogo por meio de um contador de dias. - Definir estrutura de progressão por dias.
8 | Disponibilizar uma ferramenta simples de simulação de juros. - Definir fórmula e parâmetros de juros.
9| Desenvolver mecânica de bonificação ao usuário. - Definir critérios de recompensa.
10| Implementar sistema de customização para o personagem principal. - Definir opções visuais.
11| Implementar sistema de informações bancárias dos personagens - Definir modelo de dados financeiros dos NPCs.
12| Criar mecânica de gastos para o personagem principal.  


## 1.3. Público-alvo do Projeto (sprint 2) <!-- Revisado por luca -->

O público-alvo de Spend Like a Master é formado principalmente por jovens entre 18 e 25 anos e microempreendedores que estão dando os primeiros passos na organização da própria vida financeira. São pessoas que começaram a receber sua própria renda, usar cartão de crédito, parcelar compras e tomar decisões financeiras por conta própria, muitas vezes aprendendo na prática, e errando no processo. Esse público já vive conectado, está acostumado com jogos mobile e prefere experiências dinâmicas, interativas e com retorno imediato sobre suas escolhas. Ao mesmo tempo, enfrenta desafios reais, como impulsividade no consumo, dificuldade em planejar gastos e pouco entendimento sobre como os juros realmente funcionam.
Para tornar a experiência mais próxima da realidade, o jogo apresenta diferentes tipos de personagens, cada um com sua própria bagagem financeira, perfil de consumo e contexto de vida, como o jovem endividado, o consumidor impulsivo, o empreendedor iniciante ou o cliente mais conservador. Essa diversidade permite que os usuários se identifiquem com as situações apresentadas, observem como cada personagem age diante de desafios financeiros e reflitam sobre as consequências dessas escolhas. Dessa forma, o jogo se torna não apenas uma simulação, mas um espaço seguro de aprendizado, incentivando decisões mais conscientes e responsáveis no uso do crédito e na gestão do dinheiro.

# <a name="c2"></a>2. Visão Geral do Jogo (sprint 2) <!-- Seção 2 revisada por Luca após feedback da sprint 2 -->    
<!-- Seção 2 artefato 3 revisado por Dominique -->
O objetivo desta seção é contextualizar a experiência do jogo, apresentando sua visão geral, incluindo objetivos, principais características, gênero, plataforma, número de jogadores e inspirações utilizadas na construção da proposta.

## 2.1. Objetivos do Jogo (sprint 2)
O objetivo geral do jogo é educar financeiramente o jogador por meio de situações simuladas de decisão de compra, ensinando de forma interativa e lúdica como administrar seu dinheiro,escolher a forma de pagamento mais adequada e compreender suas vantagens e desvantagens.

## 2.2. Características do Jogo (sprint 2)

### 2.2.1. Gênero do Jogo (sprint 2)
O gênero do jogo foi feito a partir da combinação de alguns estilos, que tornam a experiência proposta mais completa. O jogo inclui elementos de simulação, pois retrata situações financeiras que podem ocorrer diariamente. Também apresenta características de point and click, uma vez que o jogador interage com a interface através de escolhas feitas na tela para tomar decisões com base na análise de informações. Além disso, possui um caráter educacional, pois tem como objetivo ensinar conceitos de educação financeira no decorrer da experiência. Gaste como um Master também se aproxima do estilo deskjob, no qual o jogador cumpre atividades relacionadas a um ambiente de trabalho, recriando a rotina de um consultor financeiro que avalia situações de clientes.

### 2.2.2. Plataforma do Jogo (sprint 2)
O jogo foi desenvolvido para plataforma web, permitindo que seja acessado diretamente pelo navegador. A escolha dessa plataforma foi feita por conta da facilidade de acesso e principalmente pela possibilidade de alcançar o público-alvo de forma ampla, sem a necessidade de instalação de aplicativos. Esse tipo de formato traz alguns tipos de vantagem, sendo uma delas como proporcionar uma experiência muito mais interativa e acessível para os jogadores. 

### 2.2.3. Número de jogadores (sprint 2)
O jogo foi projetado para um único jogador, que assume o papel de um consultor financeiro responsável por analisar as solicitações de diferentes clientes. Durante a experiência, o jogador deve avaliar e entender as informações financeiras apresentadas e tomar decisões que podem impactar positivamente ou negativamente os indicadores como satisfação do cliente, risco de endividamento e reputação profissional. Desse jeito, a experiência se torna focada unicamente na tomada de decisão individual e no aprendizado contínuo do jogador.

### 2.2.4. Títulos semelhantes e inspirações (sprint 2)
Unimos elementos de dois jogos diferentes que consideramos interessantes para o desenvolvimento do Gaste como um Master. Usamos características específicas de cada um com o objetivo de adaptar as mecânicas para um contexto educacional. 
A primeira inspiração para o jogo foi Papers, Please, onde o jogador assume o papel de um agente de imigração responsável por analisar documentos e decidir se uma pessoa (NPC’s) pode ou não entrar em um país. A mecânica de análise de informações e tomada de decisão foi a principal referência para a construção da mecânica do nosso jogo.
Outra inspiração foi Quarantine Zone, no qual o jogador atua como segurança de uma base durante um apocalipse zumbi, analisando uma fila de pessoas que desejam entrar no local. A dinâmica de observar personagens em fila e avaliar cada caso individualmente inspirou a estrutura de atendimento do jogo, onde diferentes clientes aguardam para que o consultor avalie suas demandas.

# <a name="c3"></a>3. Game Design (sprints 2 e 3)

## 3.1. Enredo do Jogo (sprints 2 e 3)

O enredo do jogo é centrado na trajetória de um consultor, um jovem que representa o jogador que trabalha em um banco como especialista em tomada de decisões. Embora ainda esteja no início de sua carreira e não seja o profissional mais experiente da equipe, ele demonstra grande dedicação em ajudar seus clientes a resolverem seus problemas financeiros. Sua rotina é marcada por atendimentos constantes, nos quais diferentes pessoas procuram orientação para lidar com desafios como dívidas, investimentos, financiamentos, planejamento de aposentadoria e riscos relacionados ao mercado financeiro.
Cada cliente que chega ao banco apresenta uma situação específica, com necessidades e perfis distintos. Cabe ao jogador, no papel do consultor, analisar dados bancários, compreender o contexto apresentado e tomar a decisão mais adequada para cada caso. Para auxiliar nesse processo, o jogador possui um celular corporativo, que funciona como ferramenta de apoio durante os atendimentos. Nesse dispositivo estão disponíveis aplicativos que ajudam o jogador a entender as opções de decisão e fornecem orientações educacionais sobre conceitos financeiros.
O conflito da narrativa se desenvolve à medida que os desafios se tornam mais complexos. Com o passar dos dias, surgem situações que exigem maior responsabilidade e precisão nas escolhas, além de eventos externos que impactam o ambiente econômico, como quedas na bolsa de valores ou oportunidades inesperadas de investimento. Decisões corretas aumentam a renda do personagem e seu índice de progresso, refletindo crescimento profissional e reconhecimento dentro do banco. Por outro lado, decisões equivocadas podem retardar sua evolução e afetar sua reputação como consultor.
Além da vida profissional, o jogo também explora a dimensão pessoal do personagem. Ao final de cada expediente, o consultor retorna para casa e precisa administrar suas próprias finanças por meio do monitor, realizando planejamento financeiro e lidando com imprevistos do cotidiano. Eventos aleatórios, como gastos inesperados ou oportunidades de investimento, reforçam o realismo da experiência.
O clímax da história ocorre quando o consultor passa a lidar com casos mais complexos e clientes mais exigentes, exigindo maior maturidade e domínio dos conhecimentos adquiridos ao longo do jogo. A resolução se dá quando o personagem alcança estabilidade financeira e reconhecimento profissional, podendo resultar em uma promoção no banco ou em uma vida financeira equilibrada.
O jogo se passa em um ambiente urbano contemporâneo, estruturado principalmente em dois espaços centrais: o banco e a residência do personagem. O banco representa o ambiente profissional, onde ocorrem os atendimentos e os desafios principais do jogo. A residência, por sua vez, representa o espaço pessoal, onde o personagem aplica em sua própria vida os conhecimentos utilizados no trabalho.
O mundo do jogo busca simular aspectos do sistema financeiro real, incluindo variações de mercado e eventos inesperados. Dessa forma, o ambiente não funciona apenas como um cenário estático, mas como um sistema que reage às escolhas do jogador, reforçando o caráter educativo e estratégico da experiência.

## 3.2. Personagens (sprints 2 e 3)

### 3.2.1. Controláveis
O único personagem controlável pelo jogador é o consultor financeiro, protagonista do jogo. Um jovem profissional que está no início de sua carreira no setor bancário. Seu principal objetivo é auxiliar clientes a tomar decisões financeiras mais conscientes e responsáveis. Ao longo da experiência, o jogador assume o papel de consultor e precisa analisar diferentes situações financeiras apresentadas pelos clientes, oferecendo orientações baseadas nas informações disponíveis.
O personagem não possui habilidades irreais ou poderes especiais. Em vez disso, ele utiliza ferramentas profissionais comuns no ambiente de trabalho, como o acesso a dados bancários dos clientes e um celular corporativo com aplicativos de apoio educacional.
O principal recurso disponível no aparelho é a função de guia informativo, contendo informações sobre crédito, débito, pré-pago e juros.
Visualmente, o personagem é representado como um jovem adulto com cabelo cacheado, óculos de grau e traje formal, reforçando sua identidade profissional dentro do ambiente bancário.<br>
<img src="./assets/imagenssecao3/personagemNeutro.png">

Criado por: Gemini (Nano Banana)
Prompt para desenvolvimento do personagem:
Personagem em pixel art para jogo 2D. Jovem profissional com cabelo cacheado castanho escuro, pele morena clara e óculos retangulares. Ele está vestindo um terno preto, camisa branca e gravata vermelha. Expressão facial neutra, visão frontal. Estilo retrô de pixel art semelhante a jogos clássicos de RPG. Contorno limpo, sombreamento simples e pixels consistentes. Personagem centralizado, fácil de reconhecer em interface de jogo. Escala de sprite 32x32 ou 64x64, fundo transparente.

<img src="./assets/imagenssecao3/celularInterface.png">
<br>Visual do celular

### 3.2.2 Non-Playable Characters (NPCs)
<!--Revisado por Dominique-->

| NPC | Perfil / Conceito | Diálogo | Salário | Saldo | Item Desejado | Valor | Classe Financeira | Mecânica Ensinada | Diferencial de Gameplay | Sprite |
|-----|--------------------|---------|---------|-------|----------------|-------|-------------------|-------------------|--------------------------|---------------|
| Carlos | Consumidor doméstico com renda limitada | "Consultor, me ajude! Comprei uma geladeira nova e preciso saber como parcelar ela, pois no momento não tenho fundos suficientes para pagar agora." | 2500 | 300 | Geladeira Electrolux | 2300 | Baixa renda com compra essencial | Parcelamento e juros | Ensina a controlar parcelas e juros | <img src="./assets/imagenssecao3/personagemDeficiente.png"> |
| Marcos | Consumidor indeciso pós-compra | "Socorro! Fiz o investimento em um fogão novo e não sei se foi uma boa decisão…" | 3000 | 400 | Fogão 4 Bocas | 500 | Renda média com dúvida financeira | Avaliação de decisão | Ensina a julgar compras já feitas |<img src="./assets/imagenssecao3/personagemCego.png"> |
| Jéssica | Mãe responsável com orçamento apertado | "Preciso de ajuda… meus filhos precisam de material escolar e roupas, mas o dinheiro nunca parece suficiente." | 2500 | 600 | Material e roupas | 750 | Renda limitada familiar | Prioridades financeiras | Ensina análise de necessidade vs orçamento | <img src="./assets/imagenssecao3/personagemMulher2.png"> |
| Julia | Profissional estável planejando futuro | "Quero comprar um apartamento, mas tenho medo de me apertar todo mês." | 6000 | 25000 | Apartamento | 300000 | Classe média planejadora | Planejamento longo prazo | Ensina financiamento e comprometimento de renda | <img src="./assets/imagenssecao3/personagemMulher.png"> |
| Roberto | Estagiário iniciante | "Preciso de um tênis novo… mas a grana é curta." | 1500 | 500 | Tênis | 400 | Baixa renda iniciante | Consumo consciente | Ensina custo-benefício e prioridade | <img src="./assets/imagenssecao3/personagemMexicano.png"> |
| Mariana | Consumidora prática e impulsiva | "Quero um smartwatch… mas teria que parcelar. Vale a pena?" | 2800 | 350 | Smartwatch | 1500 | Classe média consumidora | Crédito vs poupança | Ensina riscos do parcelamento | <img src="./assets/imagenssecao3/personagemAndrogena.png"> |
| Dante | Artista freelancer | "Minha banda conseguiu show… mas preciso de um amplificador e posso ficar sem dinheiro." | 1800 (variável) | 700 | Amplificador | 650 | Renda variável | Investimento vs gasto | Ensina reserva financeira e capital de giro | <img src="./assets/imagenssecao3/personagemEmo.png">|

Referências:
Carlos
Referência: Sprite criado com Gemini (Nano Banana Pro) a partir de prompt para geração de personagem em pixel art estilo retrô 16-bits.
Prompt: "Crie um sprite em pixel art no mesmo estilo retrô 16-bits dos personagens do meu jogo, mantendo a mesma densidade de pixels, bordas limpas e sombreamento simples, sem blur ou efeitos modernos. O personagem se chama Carlos, é um homem de cerca de 30 anos, com cabelo castanho curto, pele clara e olhos verdes, com uma expressão amigável. Ele veste uma camisa social branca e possui um braço robótico metálico com detalhes em azul. O personagem deve aparecer do peito para cima, centralizado, em fundo neutro, mantendo exatamente o mesmo estilo visual dos outros personagens do jogo."<br>

Marcos
Referência: Base de sprite retirada de [https://www.vecteezy.com/free-vector/pixel-avatar](https://www.vecteezy.com/free-vector/pixel-avatar) e modificada com Gemini para representar um personagem cego mantendo o mesmo estilo pixel art.
prompt:"Use exatamente o mesmo estilo de pixel art da imagem de referência, mantendo o design do personagem, a paleta de cores, o sombreamento e as proporções originais. O personagem deve permanecer idêntico ao original: mesmo rosto, cabelo castanho curto, tom de pele, expressão amigável e mesmas roupas. O estilo deve continuar sendo pixel art retrô de 16 bits, com densidade de pixels consistente, bordas limpas e sem blur ou efeitos modernos. A única modificação deve ser representar que o personagem é cego. Para isso, altere apenas a região dos olhos, adicionando óculos escuros simples em pixel art ou ajustando os olhos para indicar deficiência visual, sem modificar o restante do personagem. Não redesenhe o personagem, não mude o estilo artístico e não adicione novos elementos além dessa pequena modificação visual."<br>

Jéssica
Referência: Personagem criado com ChatGPT a partir de prompt para retrato em pixel art estilo retrô 8/16 bits.
prompt:"Retrato em pixel art de uma jovem mulher em estilo retrô de 8/16 bits. Ela tem um corte de cabelo curto castanho-escuro, estilo chanel, com as pontas levemente desarrumadas e uma franja lateral que cobre parte de um dos olhos. Seu olho visível é azul brilhante. Ela tem pele clara, traços faciais simples em pixel art, lábios pequenos e vermelhos e uma expressão neutra e calma. A personagem é mostrada do peito para cima, olhando para frente. Ela veste uma blusa vermelha simples de mangas curtas. O sprite utiliza contornos pretos nítidos, sombreamento mínimo e paleta de cores clássica de jogos retrô. Fundo transparente com um padrão quadriculado típico de softwares de edição de sprites. Personagem centralizada, bordas de pixel nítidas, tamanho de pixel consistente."<br>

Roberto
Referência: Sprite criado com Gemini (Nano Banana Pro) a partir de prompt para personagem masculino em pixel art 16-bit.
prompt: "Homem adulto de bigode em pixel art 16-bit. Ele tem pele bronzeada, cabelo preto cacheado e olhos castanhos. Ele veste uma jaqueta de moletom cinza escura aberta sobre uma camiseta vermelha. Fundo branco puro, pose de busto direta. Estilo retrô detalhado."<br>

Júlia
Referência: [https://in.pinterest.com/pin/593771532167070857/](https://in.pinterest.com/pin/593771532167070857/)

Mariana
Referência: Sprite criado com Gemini (Nano Banana Pro) a partir de prompt para personagem em pixel art estilo retrô 16-bits.
Prompt:"Crie um sprite de personagem em pixel art no mesmo estilo retrô 16-bits dos personagens do meu jogo, mantendo a mesma densidade de pixels, bordas limpas e sombreamento simples, sem blur ou efeitos modernos. A personagem se chama Mariana, é uma jovem adulta com cabelo ruivo preso em um coque alto, pele clara e expressão confiante. Ela tem um estilo andrógino e veste uma camiseta branca simples com um pequeno detalhe em cores do arco-íris, representando sua identidade LGBT. O personagem deve aparecer do peito para cima, centralizado, com fundo neutro, mantendo exatamente o mesmo estilo visual dos outros personagens do jogo."<br>

### 3.2.2.1. Antagonistas
<!--Revisado por Bento-->
O jogo não possui vilões e antagonistas tradicionais. Os principais desafios enfrentados pelo jogador são as próprias situações financeiras complexas apresentadas pelos clientes. Esses desafios exigem análise, pensamento crítico e tomada de decisões responsáveis. Dessa forma, o foco da experiência está na resolução de problemas financeiros e no aprendizado prático sobre educação financeira.

### 3.2.3. Diversidade e Representatividade dos Personagens
<!-- a-->

A construção dos personagens do nosso jogo foi pensada para ser um reflexo fiel do nosso público-alvo: microempreendedores e pessoas de classe média e baixa. Os NPCs trazem para o balcão de atendimento dilemas financeiros reais e muito comuns no dia a dia do brasileiro.
Temos, por exemplo, um cliente que deseja comprar um smartphone parcelado em várias vezes, mas não tem certeza se a dívida realmente vale a pena. Esse e outros casos que aparecem no jogo são um espelho dos desafios que a classe trabalhadora enfrenta com frequência.
O grande impacto que queremos causar com esses personagens é gerar um forte sentimento de identificação. Quando o jogador enxerga no jogo uma situação parecida com a sua própria realidade, ele se conecta muito mais rápido com a história. O resultado disso é que o aprendizado sobre educação financeira acontece de uma forma muito mais leve, natural e sem ser entediante.

## 3.3. Mundo do jogo (sprints 2 e 3)
<!---Revisado por Bento-->
O mundo do jogo se passa em um contexto cotidiano e contemporâneo relacionado ao ambiente financeiro. A experiência é centrada na rotina de trabalho de um consultor financeiro que atende clientes e auxilia na tomada de decisões relacionadas a compras, investimentos e organização financeira.
A ambientação do jogo alterna principalmente entre dois contextos distintos. O primeiro é o ambiente de trabalho do consultor, representado pelo escritório onde ocorrem os atendimentos aos clientes. Esse espaço possui uma atmosfera mais corporativa, focada em análise de dados financeiros, tomada de decisões e interação com os NPCs.
O segundo ambiente é a tela de Fim do Dia, que representa o momento em que o personagem retorna para casa após o expediente. Esse espaço possui uma atmosfera mais tranquila e funciona como um momento de pausa na experiência principal, permitindo ao jogador visualizar seu desempenho e realizar atividades relacionadas ao planejamento financeiro do personagem.
Essa alternância entre os dois ambientes busca representar o equilíbrio entre a vida profissional e a organização financeira pessoal, reforçando a proposta educativa do jogo.

### 3.3.1. Locações Principais e/ou Mapas (sprints 2 e 3)
<!--Revisado por Bento-->
O jogo possui duas principais locações que estruturam a experiência do jogador: o escritório do consultor financeiro e o ambiente de fim de dia.
O escritório é o cenário onde ocorre a maior parte da jogabilidade. Nesse ambiente, o jogador permanece na mesa de trabalho do consultor enquanto diferentes clientes chegam para apresentar suas situações financeiras. A interação acontece por meio dos elementos presentes na interface do jogo, como fichas com informações financeiras dos NPCs, opções de diálogo e ferramentas de análise utilizadas para orientar as decisões.
A segunda locação é a tela de Fim do Dia, que representa a casa do personagem após o expediente. Esse ambiente funciona como um espaço complementar ao escritório, no qual o jogador pode visualizar seu desempenho no trabalho e acessar elementos relacionados ao planejamento financeiro do consultor. Diferentes objetos presentes nesse cenário permitem acessar funcionalidades específicas do jogo, como o monitor, e o calendário.

### 3.3.2. Navegação pelo mundo (sprints 2 e 3)
<!--Revisado por Bento-->
- **Ambientação e Navegação:**<br>
O jogo se passa inteiramente dentro da sala do consultor. A navegação não consiste em andar por mapas, mas sim em interagir com os elementos do escritório e tomar decisões.<br><br>

- **Interação do Jogador:**<br>
Tudo acontece na mesa de trabalho, no estilo Point and Click (apontar e clicar). O jogador usa o mouse para acessar o computador do jogo, ler fichas com a realidade financeira de cada cliente e escolher as melhores opções de diálogo.<br><br>

- **Dinâmica Principal:**<br>
A mecânica central é a análise e a tomada de decisão. Em cada atendimento, o jogador precisa entender o que o cliente (NPC) deseja comprar, cruzar essa informação com a situação financeira dele e decidir se a compra faz sentido, orientando-o da melhor forma possível.<br><br>

- **Progressão do Jogo:**<br>
Como não há mudança de cenário, o avanço é marcado pela passagem do tempo. O jogo é dividido em dias de trabalho ou turnos. Ao final de cada expediente, o jogador recebe um painel de desempenho e então avança para o próximo dia.<br><br>

- **Progresso e Recompensas:**<br>
Para transmitir evolução ao jogador, o jogo utiliza um sistema de customização. O dinheiro (bônus) obtido ao realizar bons atendimentos pode ser gasto em uma loja virtual acessada pelo computador do escritório, permitindo a compra de itens para personalizar o personagem e trazer novidades visuais à tela.


### 3.3.3. Condições climáticas e temporais (sprints 2 e 3)


A condição climática do jogo não impacta a jogabilidade, pois o personagem principal estará sempre em um local fechado. Nosso jogo é estruturado por fases, e cada fase corresponde a um dia. <br><br>

O tempo do jogo é relativo a cada pessoa. Assim que o jogador finalizar todos os deveres daquele dia, a fase termina, exibindo seu desempenho e sua recompensa.



### 3.3.4. Concept Art (sprint 2)  <!-- Revisado por Luiz Gustavo-->

[Link de acesso para Concept Art](https://drive.google.com/file/d/1xXAa-S_cixaoNk7KpCmvlZYygJ52QH2y/view?usp=sharing)
<!--<img src="./assets/imagenssecao3/tela-dados-exemplo.png">

Concept da tela de dados bancários do cliente e sua proposta de compra.

<img src="./assets/imagenssecao3/tela-mecanica.jpeg">      

Concept da tela principal de jogo, em que o jogador se localiza atrás de sua mesa para atender os clientes.

<img src="./assets/imagenssecao3/conceptDados.png">

Concept da tela de dados tanto do cliente quanto da proposta debatida.
### 3.3.5. Trilha sonora (sprint 4)

*Descreva a trilha sonora do jogo, indicando quais músicas serão utilizadas no mundo e nas fases. Utilize listas ou tabelas para organizar esta seção. Caso utilize material de terceiros em licença Creative Commons, não deixe de citar os autores/fontes.*

*Exemplo de tabela*
\# | titulo | ocorrência | autoria
--- | --- | --- | ---
1 | tema de abertura | tela de início | própria
2 | tema de combate | cena de combate com inimigos comuns | Hans Zimmer
3 | ... 

## 3.4. Inventário e Bestiário (sprint 3)

No estado atual do projeto, o jogo não possui sistema de inventário nem bestiário implementados.

O design do jogo foi focado em mecânicas centrais de gameplay, não sendo necessário armazenar itens coletáveis nem registrar criaturas ou inimigos encontrados pelo jogador.

Dessa forma:

Inventário: Não há coleta ou armazenamento de itens durante a jogabilidade.

Bestiário: O jogo não possui sistema de registro ou catalogação de inimigos/criaturas.

Esses sistemas podem ser considerados para versões futuras caso haja expansão do conteúdo ou introdução de novos elementos de progressão.
-->

### 3.3.5. Coleta de arquivos sonoros para o jogo (sprint 4)
*Em um jogo, os sons tem um papel enorme em prender o jogador, dar contexto e aumetar sua imersão no game. Sabendo disso, houve uma coleta de sons variados para serem inseridos no jogo.
## 🎧 Sistema de Áudio

| Tipo de Som       | Descrição                                      | Função no Jogo                         | Referência
|------------------|-----------------------------------------------|---------------------------------------| -----------------------------------------------|
| Trilha sonora     | Música ambiente de elevador                  | Criar imersão e ambientação           | Thepostfk. Refreshing Elevator music. Disponível em: https://www.youtube.com/watch?v=9v9-Nw4nAZg. Acesso em 27 mar. 2026.
| Clique de botão   | Som curto estilo teclado                     | Feedback ao interagir com menus       | Creatorassets. Click sound effect. Disponível em: https://creatorassets.com/a/10-click-sound-effects. Acesso em 25 mar. 2026
| Bip maquininha    | Som de bip                                   | Dar feedback ao aproximar o cartão da máquina | Soundbag619. Shop scanner beep sound effect. Disponível em: https://www.youtube.com/shorts/Y5psTvYOnKI. Acesso em 27 mar. 2026
| Diálogo do NPC    | Som de beep de voz                           | Indicar que o NPC está falando com o jogador  | Pixel Pug Games. Toriel Dialogue sound effect. Disponível em: https://www.youtube.com/watch?v=sZ7fOC8QaAw. Acesso em 27 mar. 2026
| Trilha sonora     | Música ambiente na cutsecene do jogo         | Criar ambientação e imersão na cutscene | Pixabay. Disponível em: https://pixabay.com/pt/sound-effects/. Acesso em 27 mar. 2026
| Papel             | Som de papel                                 | Criar imersão ao abrir o zoom nos dados do cliente | Creatorassets. Paper sound effect. Disponível em: https://creatorassets.com/a/paper-sound-effects. Acesso em 25 mar. 2026
| Cartão            | Som do cartão aparecendo na mesa             | Indicar que o cartão está disponível para ser arrastado até a máquina | Boom sounds. Stamp sound effect. Disponível em: https://www.youtube.com/watch?v=zhWJjJitGD4. Acesso em 25 mar. 2026



## 3.5. Gameflow (Diagrama de cenas) (sprint 2) 



<img src="./assets/imagenssecao3/diagramaDeCenas.png">   <!-- Revisado por Luiz Gustavo, Arthur e Dominique-->
*O Diagrama explicando e detalhando oque foi implementado nessa sprint.

<!--<img src="./assets/imagenssecao3/diagramaDeCenas2.jpeg">
* ##EXTRA Wireframe mostrando o fluxo de decisões do jogador no jogo.-->

## 3.6. Regras do jogo (sprint 3)

1. Objetivo do Jogo 
- O jogador assume o papel de um consultor financeiro e deve orientar clientes na tomada de decisões financeiras responsáveis, buscando equilibrar:
    - Satisfação do cliente
    - Risco de endividamento
    - Sustentabilidade financeira
- O objetivo é concluir os 5 dias de consultoria com reputação positiva e risco controlado.
 
2. Estrutura Geral
- O jogo é dividido em 5 dias de atendimento.
- A cada dia, há uma fila de clientes (NPCs).
- Cada cliente apresenta um cenário financeiro podendo envolver: 
    - compras
    - dívidas
    - parcelamentos
    - investimentos
    - gestão de gastos
- O jogador analisa os dados e toma uma decisão.
- O sistema calcula os impactos automaticamente e apresenta um feedback educativo explicando o resultado.

3. Regras Financeiras
- Débito
    - Só pode ser utilizado se houver saldo suficiente.
    - Não gera juros.
    - Reduz saldo imediatamente.
- Crédito à vista
    - Pode ser usado dentro do limite de crédito.
    - Pode gerar juros se não houver pagamento integral.
    - Afeta o risco de endividamento.
- Parcelamento
    - Divide valor em parcelas.
    - Aplica juros conforme taxa definida.
    - Aumenta comprometimento de renda.
- Adiamento
    - Mantém saldo atual.
    - Pode reduzir satisfação do cliente.
    - Pode ser indicado em caso de risco elevado.
 
4. Regras de Atendimento
- Os clientes são atendidos em ordem FIFO.
- Cada cliente possui um cenário financeiro que influencia nas decisões do jogo:
    - renda mensal
    - saldo disponível
    - limite de crédito
    - dívidas existentes
    - composição de gastos (moradia, alimentação, lazer, transporte, dívidas)
- Essas informações são exibidas ao jogador durante o atendimento para permitir análise financeira antes da tomada de decisão.
- O jogador pode:
    - Aprovar
    - Recusar
- Cada decisão ativa cálculo automático.

5. Sistema de Risco Financeiro
Indica o nível de exposição do cliente a problemas financeiros com base nas decisões tomadas.
- O jogo calcula o nível de risco de endividamento do cliente com base em fatores como:
    - comprometimento da renda
    - valor da dívida
    - taxa de juros
    - uso do crédito
- O risco pode ser classificado em quatro níveis:
    - Baixo risco
        - gastos dentro de uma proporção segura da renda 
        - uso controlado do crédito
    - Médio risco
        - parte significativa da renda comprometida
        - uso moderado de crédito ou parcelamentos
    - Alto risco
        - grande parte da renda comprometida
        - dependência frequente de crédito
    - Risco crítico
        - renda muito comprometida
        - dívidas elevadas ou juros muito altos
        - alta probabilidade de endividamento
- Quanto maior o risco, maior o impacto negativo nas decisões.
 
6. Sistema de Indicadores
- O jogo possui três indicadores principais:
        - Saldo / Caixa
            - Atualizado conforme decisão.
        - Satisfação do Cliente
            - Aumenta quando a solução é adequada.
            - Diminui quando a decisão prejudica o cliente.
        - Reputação do Consultor
            - Sobe quando decisões são financeiramente responsáveis.
            - Cai quando decisões geram risco elevado.
 
7. Progressão do Jogo
- Cada novo dia aumenta a complexidade:
    - Juros maiores
    - Clientes mais complexos
    - Situações envolvendo microempreendedores
- Novos cenários são desbloqueados conforme avanço.

8. Regras de Penalidade
- Se risco atingir nível crítico → alerta.
- Se reputação chegar a zero → penalidade ou reinício do dia.
- Se satisfação for muito baixa → reputação reduzida.

9. Bonificação
- O jogador pode receber recompensas quando:
    - Mantém risco baixo
    - Mantém alta satisfação média
    - Conclui o dia sem erros graves
- Recompensas possíveis:
    - Aumento de reputação
    - Itens de customização
    - Pontuação bônus

10. Barra de Progressão
- O jogo possui uma barra de progressão que representa o desempenho do jogador ao longo de cada dia de atendimento.
- A barra começa vazia no início do dia e é preenchida conforme o jogador toma decisões corretas durante os atendimentos.
- Cada decisão correta preenche 20% da barra. Decisões incorretas não aumentam o progresso.
- Conforme a barra é preenchida, sua cor muda gradualmente para indicar o desempenho do jogador:
    - 20% – Vermelho
    - 40% – Amarelo escuro
    - 60% – Amarelo claro
    - 80% – Verde claro
    - 100% – Verde
- Ao final do dia, o nível de preenchimento da barra influencia a pontuação e as bonificações recebidas pelo jogador.

11. Feedback Educativo
- Após cada decisão, o jogo apresenta um feedback explicativo que mostra:
    - se a decisão foi adequada ou não
    - como os juros impactaram o resultado
    - qual seria a alternativa financeira mais adequada
- Esse feedback reforça o aprendizado de educação financeira.

12. Sistema de Customização
- O jogador pode personalizar o personagem consultor alterando elementos visuais como:
    - roupas
    - acessórios
- A customização pode ser desbloqueada com recompensas obtidas durante o jogo.

13. Encerramento do Dia
- Ao final do dia:
    - É exibido um resumo:
    - Decisões tomadas
    - Impacto financeiro
    - Aprendizado aplicado
- O contador de dias é atualizado.
- O próximo dia é desbloqueado.






## 3.7. Mecânicas do jogo (sprint 3)

Arraste do cartão: O jogador consegue arrastar o cartão do cliente para dentro da
maquininha para fazer a efetuação de um pagamento.

<!--img src="documents/assets/mecanicas-secao3/mec-arraste.png">-->
  
Celular: O celular é a ferramenta que ajuda o jogador a entender as opções disponíveis e tomar decisões conscientes durante as fases. Sempre que surgir uma situação financeira, o jogador poderá usar o celular para consultar explicações rápidas sobre cada forma de pagamento e seus impactos. Na tela de mecânicas, aparecem as opções de Crédito, Débito, Pré-pago e Juros. Ao tocar em cada botão, o jogador recebe uma explicação clara sobre como aquela opção funciona, quando é mais indicada e quais podem ser suas consequências. O botão Crédito explica sobre compras parceladas e a possibilidade de cobrança de juros. O débito mostra que o valor sai diretamente do saldo disponível. O Pré-pago apresenta a ideia de gastar apenas o valor previamente carregado. Já a opção Juros explica o que acontece quando há atraso ou uso excessivo do crédito.

<!--<img src="documents/assets/mecanicas-secao3/mec-celular.png"> -->
Lupa: O jogador consegue usar a lupa para observar o erro de uma decisão e ter uma observação maior a partir do uso da notificação do celular.

<!--<img src="documents/assets/mecanicas-secao3/mec-lupa.png"> -->
Zoom: O jogador consegue inspecionar os dados do cliente para conferir com maior clareza suas informações e melhor visibilidade.

<!--<img src="documents/assets/mecanicas-secao3/mec-zoom.png"> -->
Escolha de decisão: O jogador consegue aprovar a decisão do cliente como certa ou errada.

<!--<img src="documents/assets/mecanicas-secao3/mec-escolha.png"> -->
Sistema do fim do dia: O jogador consegue ver sua devida pontuação após passar por todos os clientes do dia, sendo visível se ajudou ou não o cliente, quantos foram ajudados e dinheiro ganho.

Clique: O jogador consegue interagir com certos objetos ao clicar na tela.

Apertar espaço para avançar diálogos: Com isso, o jogador pode ler os diálogos com calma e pular quando quiser.


## 3.8. Implementação Matemática de Animação/Movimento (sprint 4)

<!--*Descreva aqui a função que implementa a movimentação/animação de personagens ou elementos gráficos no seu jogo. Sua função deve se basear em alguma formulação matemática (e.g. fórmula de aceleração). A explicação do funcionamento desta função deve conter notação matemática formal de fórmulas/equações. Se necessário, crie subseções para sua descrição.* -->

# 3.8. Implementação Matemática de Animação/Movimento

No minigame **Spend Like a Master**, o jogador utiliza um estilingue para lançar produtos em direção a um carrinho de compras. A animação desse lançamento é calculada inteiramente por cinemática bidimensional, sem o uso de motores de física da biblioteca Phaser. A função responsável por essa animação é a `iniciarAnimacaoCinematica`, implementada no arquivo `MinigameCarrinho.js`.

<!-- 🖼️ IMAGEM SUGERIDA: print da tela do minigame mostrando o estilingue e o carrinho -->
![Tela do Minigame-Carrinho](./assets/imagenssecao3/imagensseção3.8/minigameInterface.png)
*Figura 1 — Tela do minigame: estilingue à esquerda e carrinho à direita.*

---

## 3.8.1. Visão Geral da Função

A função recebe quatro parâmetros de entrada e configura o estado interno da animação, que é avançado quadro a quadro pelo método `atualizarAnimacaoCinematica`, chamado dentro do loop principal `update()`.

| Parâmetro | Notação | Descrição |
|-----------|---------|-----------|
| `xi, yi` | $x_i,\ y_i$ | Posição inicial do elemento gráfico (em pixels) |
| `xf, yf` | $x_f,\ y_f$ | Posição final do elemento gráfico (em pixels) |
| `duracao` | $T$ | Duração total da animação (em segundos) |
| `elemento` | — | Referência ao sprite Phaser a ser animado |

---

## 3.8.2. Modelagem Matemática

O movimento do produto é decomposto em dois eixos independentes, cada um governado por um regime cinemático diferente:

- **Eixo X →** Movimento Uniforme (MU): velocidade constante, sem aceleração.
- **Eixo Y →** Movimento Uniformemente Variado (MUV): velocidade inicial nula, aceleração constante.

### Eixo X — Movimento Uniforme (MU)

Como a velocidade é constante no eixo horizontal, ela é obtida dividindo o deslocamento total pelo tempo total $T$:

$$v_x = \frac{x_f - x_i}{T}$$

A posição em função do tempo é dada por:

$$X(t) = x_i + v_x \cdot t$$

<!-- 🖼️ IMAGEM SUGERIDA: diagrama ou print mostrando a trajetória horizontal do produto -->
![Trajetória horizontal do produto]  documents/assets/imagenssecao3/imagensseção3.8/minigameInterface.png)
*Figura 2 — Deslocamento horizontal uniforme do produto durante o lançamento.*

### Eixo Y — Movimento Uniformemente Variado (MUV)

O produto parte com velocidade vertical nula $(v_{y0} = 0)$. A aceleração é calculada para que o elemento parta do repouso e alcance a posição final exatamente no instante $T$. Partindo da equação horária geral do MUV:

$$y_f = y_i + v_{y0} \cdot T + \frac{1}{2} a_y T^2$$

Como $v_{y0} = 0$, isolando $a_y$:

$$a_y = \frac{2(y_f - y_i)}{T^2}$$

A velocidade e posição vertical em função do tempo são:

$$v_y(t) = a_y \cdot t$$

$$Y(t) = y_i + \frac{1}{2} a_y t^2$$

---

## 3.8.3. Implementação em Código

As funções abaixo implementam a modelagem acima usando apenas operações aritméticas elementares, sem uso de funções de física da biblioteca Phaser.

**Localização:** arquivo `MinigameCarrinho.js` — função `iniciarAnimacaoCinematica` (linha ~100) e `atualizarAnimacaoCinematica` (linha ~123).

```js
// Eixo X: MU
const vx = (xf - xi) / T;

// Eixo Y: MUV com vy0 = 0
// De: yf = yi + vy0·T + ½·ay·T²  e  vy0 = 0  →  ay = 2·(yf−yi) / T²
const ay = 2 * (yf - yi) / (T * T);

// Atualização frame a frame (chamada em update):
const x  = xi + vx * t;               // X(t) = xi + vx·t
const vy = ay * t;                     // vy(t) = ay·t
const y  = yi + 0.5 * ay * (t * t);   // Y(t) = yi + ½·ay·t²
```

---

## 3.8.4. Logs de Verificação

A cada frame, enquanto a animação está ativa, o código imprime no console os valores cinemáticos de cada eixo, permitindo verificar e validar o modelo matemático em tempo real:

```js
// MU — imprime velocidade (constante) e posição a cada frame
console.log(`[MU  X] t=${t.toFixed(3)}s | vx=${vx.toFixed(2)} px/s | x=${x.toFixed(2)} px`);

// MUV — imprime aceleração, velocidade e posição a cada frame
console.log(`[MUV Y] t=${t.toFixed(3)}s | ay=${ay.toFixed(2)} px/s² | vy=${vy.toFixed(2)} px/s | y=${y.toFixed(2)} px`);
```

No eixo X (MU), o valor de `vx` permanece constante em todos os frames, enquanto `x` cresce linearmente. No eixo Y (MUV), `vy` começa em 0 e cresce proporcionalmente a `t`, e `y` segue uma curva quadrática — confirmando o comportamento esperado do MUV com velocidade inicial nula.

<!-- 🖼️ IMAGEM SUGERIDA: print do console do navegador mostrando os logs [MU X] e [MUV Y] -->
![Logs do console durante o lançamento](./assets/imagenssecao3/imagensseção3.8/console.log.png)

*Figura 3 — Saída do console durante um lançamento, exibindo os valores de posição e velocidade a cada frame.*

---

### 3.8.5. Fonte

HALLIDAY, D.; RESNICK, R.; WALKER, J. *Fundamentos de Física, Vol. 1 — Mecânica*. 10. ed. Rio de Janeiro: LTC, 2016. Capítulos 2 (Cinemática em uma dimensão) e 4 (Movimento em duas e três dimensões).

## 3.9. Referências e Processo de Criação dos Elementos Visuais (adicionado na sprint 3)

1. Tela de Fim de Dia

- Referências:
    - Arte da série de games: Papa's Freezeria
    - Jogos de 7 erros

- Ferramentas utilizadas:
    - Geração de imagem generativa — ChatGPT
    - Edição gráfica — Photoshop (efeito de hover)

- Processo de criação do cenário (prompt):

    - “fundo de quarto aconchegante em pixel art, estilo jogo indie retrô, parede azul com textura suave, prateleiras de madeira na parede, lâmpada pendente emitindo luz quente, janela redonda mostrando céu noturno com lua crescente e estrelas, pequeno calendário na parede marcando 10 de março, iluminação suave e acolhedora, atmosfera tranquila noturna, cenário vazio sem móveis principais, pixel art detalhado estilo 16-bit, cenário de jogo 2D visto de frente, estética de videogame retrô, background para jogo”

- Elementos criados com IA generativa:
    - Tela de fundo
    - Armário aberto e fechado
    - Livro aberto e fechado
    - Monitor desligado e ligado
    - Calendário

- Processo de criação de elementos separados (assets):

    - “objetos de quarto em pixel art estilo jogo indie, assets de jogo em pixel art, mesa de madeira, monitor de computador, livro fechado, gaveteiro, armário de madeira, prateleiras de madeira, lâmpada pendente, janela com lua e estrelas, calendário de parede, cada objeto isolado, fundo transparente ou fundo simples, estilo pixel art 16-bit, arte limpa para assets de jogo, vista frontal, estilo retrô de videogame”

- Edição adicional:
    - Para o efeito de hover, foi utilizado Photoshop para adicionar uma outline amarela.

---

2. Cutscene

- Ferramentas utilizadas:
    - Geração de imagem generativa — ChatGPT

- Prompt utilizado:

    - Cena em pixel art mostrando um jovem empresário dentro de um elevador corporativo. Ele usa terno preto e gravata vermelha e olha para o relógio preocupado. O elevador possui painel de botões e indicador de andares. Estilo pixel art retrô com iluminação simples e ambiente minimalista.

---

3. Personagens

- Referências:
    - Artes produzidas por ChatGPT e Gemini (temporárias, serão substituídas na próxima sprint).

---

4. Celular (Interface In-game)

- Ferramentas utilizadas:
    - Geração de imagem generativa — ChatGPT

- Prompt utilizado:

    - “Chat, eu quero que você crie a imagem de um celular para o meu jogo Gaste como um Master, mostrando a tela como se fosse um guia financeiro interno do jogo. O design deve parecer parte da interface do game, fundo escuro e botões bem destacados com os títulos ‘Crédito’, ‘Débito’, ‘Pré-pago’ e ‘Juros’. Quero que o celular seja centralizado, com estilo 2D.”

---

5. Barra de Progressão

- Ferramentas utilizadas:
    - Geração de imagem generativa — ChatGPT

- Prompt utilizado:

    - Interface de jogo em pixel art mostrando várias barras de progresso horizontais com um estilo retrô de RPG. Cada barra possui uma moldura espessa em pixel art laranja com sombreamento mais escuro e um fundo branco no interior. As barras estão dispostas sobre um fundo cinza claro.

    - Na parte superior central, há uma barra de progresso vazia (sem preenchimento).

    - Abaixo dela, há duas barras menores lado a lado:
        - barra da esquerda preenchida com cerca de 25% de vermelho
        - barra da direita preenchida com cerca de 40% de amarelo

    - Abaixo delas, há uma barra centralizada preenchida com cerca de 50% de amarelo.

    - Na parte inferior, há duas barras lado a lado:
        - barra da esquerda preenchida com cerca de 60%, com transição de amarelo para verde claro
        - barra da direita 100% preenchida com verde brilhante

    - Elementos de interface de usuário em pixel art retrô, bordas limpas, sombreamento minimalista, estilo clássico de barra de vida/mana de RPG.

---

6. Elementos de HUD

- Ferramentas utilizadas:
    - Geração de imagem generativa — ChatGPT

- Prompt utilizado:

    - Elementos de interface (UI) em pixel art para um jogo de gestão financeira ambientado em um escritório corporativo. Criar vários elementos de gameplay no mesmo estilo visual: barras de progresso, botões de decisão, pop-ups de notificação, ícones de moedas, marcações de acerto (check), símbolos de erro, pequenos gráficos financeiros, ícones de documentos, calculadora e caixas de diálogo de clientes.

    - O estilo deve seguir pixel art retrô de 16-bits, com clusters de pixels limpos, paleta de cores limitada e contornos bem definidos para boa leitura na interface.

    - A ambientação deve remeter a um escritório corporativo aconchegante, com mesas de madeira, computadores, papéis, gráficos financeiros e iluminação suave.

    - Os elementos devem parecer profissionais, mas ao mesmo tempo lúdicos, inspirados em jogos de gerenciamento em pixel art.

---

7. Tela de Feedback

- Ferramentas utilizadas:
    - Geração de imagem generativa — ChatGPT

- Prompt utilizado:

    - “Utilizando o meu personagem, e na tela verde, informações do salário do personagem e na tela vermelha informações sobre quantos clientes o jogador acertou e errou, refaça a primeira tela.”

---
### 3.9.1 Concepts que precisam de mudanças

1. Concepts dos NPC's (alinhar os estilos para manter uma ordem visual);

2. Cenário do banco na tela principal de atendimento;

3. Tela de feedback;

4. Personagem principal;

5. Ampliação das imagens da cutscene no Photoshop.


# <a name="c4"></a>4. Desenvolvimento do Jogo

## 4.1. Desenvolvimento preliminar do jogo (sprint 1)

<img src="./assets/imagenssecao4/captura1.png">


<img src="./assets/imagenssecao4/captura2.png">


<img src="./assets/imagenssecao4/captura3.png">


<img src="./assets/imagenssecao4/captura4.png">


<img src="./assets/imagenssecao4/tela-inicial.png">
*Imagem da tela inicial do jogo, com botões interativos em que o botão "jogar" leva para a seguinte tela:*
<img src="assets/tela-desenvolvimento.png">
*Tela de desenvolvimento com botão "voltar ao menu" interativo que volta para a tela da imagem anterior*

Desenvolvimento da Primeira Versão do Jogo
1. Visão Geral da Primeira Versão

A primeira versão do jogo foi desenvolvida a partir de um brainstorming focado no tema educação financeira para jovens adultos, considerando referências de jogos que utilizam análise de informações, tomada de decisão e progressão por ciclos.

Entre as principais referências analisadas estão:

The Game of Life

Papers, Please

Stardew Valley

Not Tonight

A partir dessas inspirações, definiu-se que o jogador assumiria o papel de um consultor financeiro responsável por analisar decisões de diferentes clientes ao longo de dias de trabalho.

2. O que foi entregue na Primeira Versão

A primeira versão contemplou a estrutura base do jogo, com foco na mecânica principal de atendimento e tomada de decisão.

2.1 Implementações realizadas

A seguir, os requisitos atendidos nesta versão:

Requisito 1 – Ensinar conceitos de educação financeira para jovens adultos
Implementado por meio de situações práticas envolvendo análise de saldo, gastos mensais e decisões de consumo. O aprendizado ocorre pela experiência e pelo feedback das escolhas.

Requisito 2 – Permitir escolhas envolvendo conceitos de débito e crédito
A mecânica de aprovação ou reprovação de compras permite que o jogador avalie se a decisão compromete negativamente a situação financeira do cliente.

Requisito 3 – Implementar planejamento de gastos
Os clientes apresentam saldo e gastos mensais fixos, exigindo que o jogador considere o comprometimento da renda antes de aprovar uma compra.

Requisito 4 – Criar mecânica de diálogo com personagens
Foi estruturado um sistema básico de diálogo, no qual cada cliente apresenta seu contexto antes da decisão.

Requisito 5 – Organizar fila de personagens para consultoria financeira
A estrutura de atendimento sequencial foi implementada, permitindo que clientes apareçam em ordem para análise.

Requisito 6 – Implementar o personagem principal como consultor financeiro
O jogador assume explicitamente o papel de consultor, sendo responsável pelas decisões e suas consequências.

Requisito 7 – Implementar fases do jogo por meio de um contador de dias
Foi estruturado o conceito de ciclos diários, com encerramento de dia e análise de desempenho.

Requisito 9 – Utilizar o VSCode como IDE
O desenvolvimento da primeira versão foi realizado utilizando o Visual Studio Code como ambiente principal de programação.


2.2 Requisitos parcialmente implementados ou planejados

Requisito 8 – Disponibilizar ferramenta simples de simulação de juros
Ainda não implementado nesta versão. Está previsto para as próximas iterações, como ferramenta auxiliar de análise.

Requisito 11 – Implementar sistema de customização do personagem principal
Ainda não implementado. A personalização será integrada em versões futuras como elemento de progressão e engajamento.

3. Estrutura da Jogabilidade na Primeira Versão

O fluxo principal da versão inicial funciona da seguinte forma:

Início do dia de trabalho;

Atendimento sequencial de clientes;

Exibição de dados financeiros (saldo e gastos mensais);

Análise da proposta de compra;

Decisão do jogador (aprovar ou reprovar);

Feedback imediato;

Encerramento do dia com resumo de desempenho.

Essa estrutura estabelece a base mecânica do jogo e permite expansão futura.

4. Dificuldades Encontradas

Durante o desenvolvimento da primeira versão, foram identificadas as seguintes dificuldades:

Definição de critérios objetivos para validar decisões;

Balanceamento entre realismo financeiro e simplicidade de jogabilidade;

Organização visual clara das informações financeiras;

Transformação de conceitos abstratos (como comprometimento de renda) em decisões binárias.

5. Próximos Passos

Para as próximas versões, pretende-se:

Implementar a ferramenta de simulação de juros (Requisito 8);

Adicionar sistema de customização do personagem (Requisito 11);

Desenvolver sistema de consequências acumulativas;

Expandir a variedade de perfis financeiros dos clientes;

Refinar o sistema de bonificação.
## 4.2. Desenvolvimento básico do jogo (sprint 2) <!-- Revisado por Luiz Gustavo-->

Durante o desenvolvimento da versão básica do jogo, foi realizada uma reorganização estrutural do código, com divisão em pastas para separar cenas, classes auxiliares e assets. Também foi implementado um arquivo Boot.js para centralizar o carregamento de recursos e criada uma classe reutilizável para a mecânica de arraste, reduzindo repetição de código e facilitando a manutenção.
Em termos de jogo, a versão básica já apresenta um menu funcional com animações simples e música de fundo, além da cena principal onde ocorre o atendimento ao cliente. O jogador insere o cartão para visualizar dados bancários, interage com um sistema de diálogo animado com áudio e deve decidir entre aprovar ou negar a solicitação apresentada. A mecânica de lupa e o sistema de feedback visual também já estão implementados, estabelecendo o ciclo principal de gameplay.
As principais dificuldades envolveram a organização do fluxo entre múltiplas cenas e a integração entre áudio, animações e interações de arraste. Como próximos passos, pretende-se expandir o sistema de consequências, implementar uma tela de progresso do jogador e aprimorar os aspectos visuais e sonoros.

<img src="./assets/imagenssecao4/menuPrincipal4.2.png" width="50%">
(Imagem do menu, com hover interativo sobre os botões)
<img src="./assets/imagenssecao4/maquinhaDadosEscolha.png" width="50%">
(Opção de escolha do jogador)
<img src="./assets/imagenssecao4/popUpFeedBack.png" width="50%">
(PopUp de feedback imediato e aprendizado intuitivo)
<img src="./assets/imagenssecao4/MecânicaLupa.png" width="50%">
(Interface com a mecânica de lupa, ao selecionar a lupa, aparece um círculo indicando onde há o erro)
<img src="./assets/imagenssecao4/proximoDia.png" width="50%">
(Fala de gratidão do cliente e ícone para encerrar o dia)
<img src="./assets/imagenssecao4/boot.png" width="50%">
(Aquivo Boot.Js -classe para preload de assets)
<img src="./assets/imagenssecao4/organizacaoCodigo.png" width="25%">
(Organização da estrutura do game) <br>
<img src="./assets/imagenssecao4/hoverAnimacao.png" width="50%">
(Animação de Hover) <!-- Revisado por Bento -->
<img src="./assets/imagenssecao4/Mecanica.png" width="50%">
(Estrutura base do cenário) <!-- Revisado por Bento -->
<img src="./assets/imagenssecao4/maquinhaDadosEscolha.png" width="50%"> (Ramificação de decisões, dois botões, um para sim outro para não e aplicação de diálogo)
 <!-- Revisado por Bento -->

<Img src="./assets/imagenssecao4/codigomaquininha.png" width="50%"> <!-- Revisado por Rafael Rivieri -->
(O código responsável pela função da maquininha)


## 4.3. Desenvolvimento intermediário do jogo (sprint 3) 
<img src="./assets/imagenssecao3/DiagramaFinal.png">   <!-- Revisado por Luiz Gustavo, Arthur e Dominique -->

Diagrama do que foi implementado nessa sprint

Durante o desenvolvimento da versão intermediária do jogo, foi realizada uma organização estrutural das pastas, separadas por sprint, além de uma organização das imagens, separadas por seção, e uma separação das classes auxiliares. Em relação ao jogo, foi implementada uma mecânica de zoom, adicionada para auxiliar o usuário a ler os dados do cliente, sendo acionada quando clicada. Foi adicionada também uma cutscene, implementada logo após o usuário clicar no botão de jogar, na tela inicial, ela tem o propósito de dar uma maior fluidez ao jogo, mantendo o jogador engajado. Após a cutscene, foi implementado um tutorial, que explica as mecânicas do jogo e dar uma imersão inicial ao jogador no mercado financeiro. Na Sprint 3 também foi implementado um botão de "voltar" na tela de desenvolvimento, acessada após clicar na tela de configuração. Como próximos passos, pretendemos implementar novos NPCs, e com eles novos diálogos, além da tela de fim do dia, incluindo uma tela de feedback.
## Reorganização do código/estrutura de pasta
Logo no início da sprint a estrutura de pasta do jogo foi reorganizada, tanto para o GDD quanto para o código foi adicionado uma pasta com subpastas para a melhor distribuição de assets e o código foi otimizado e padronizado em CamelCase. <br>
Exemplo: <Img src="./assets/imagenssecao4/Estruturadeassets.png" width="25%">
## Tutorial <!--Feito por Luiz-->
Durante a Sprint 3, o foco do desenvolvimento foi a implementação do tutorial inicial do jogo, responsável por introduzir o jogador às mecânicas principais de interação e análise financeira. Essa etapa é fundamental para garantir que o jogador compreenda o funcionamento do sistema antes de iniciar os atendimentos reais com os clientes.

O tutorial foi projetado como um treinamento dentro da narrativa do jogo, conduzido pela chefe Kátia, personagem responsável por orientar o novo consultor financeiro em seu primeiro dia de trabalho. Durante essa sequência, o jogador aprende a utilizar os principais elementos da interface, como a análise de dados bancários, interação com objetos da mesa e o sistema de decisão entre aprovar ou rejeitar uma proposta financeira.

A estrutura do tutorial foi inspirada em jogos de análise documental, como Papers, Please, nos quais o jogador aprende as mecânicas gradualmente por meio de interações diretas com o ambiente de trabalho e instruções de um personagem guia.

O desing de Kátia foi feito a partir de um pacote assets e editado em editores online <br>
Assets utilizados:<br>
BATAREYA. Pixel Art Retro Portraits – Human Pack (50 Portraits). Disponível em:
https://batareya.itch.io/pixel-art-retro-portraits-human-pack-50-portraits
Acesso em: 10 mar. 2026.

Ferramentas utilizadas <br>
Photopea. Editor de imagens online utilizado para modificar a aparência da personagem Kátia. <br>
Piskel. Editor de imagens online e usado para criar sprites, foi também usado para alterar a aparência da personagem Kátia.
<br>
Kátia: <Img src="./assets/imagenssecao4/chefeKatia.png" width="25%">  Exemplo de diálogo: <Img src="./assets/imagenssecao4/exemploDialogo.png" width="35%"> 

Estrura de pasta do tutorial: src/ <br>
Sprint03/ <br>
public/<br>
src/<br>
scenes/<br>
tutorial/<br>
EmoBotoesTutorial.js<br>
FeedbackBom.js<br>
FeedbackRuim.js<br>
SimularCli.js<br>
WelcomeScene.js<br>

Observação: <br>
O tutorial está sujeito a alterações e à adição de novas mecânicas conforme o desenvolvimento do jogo evoluir.

## Código da mecânica de zoom:


<img src= "./assets/imagenssecao4/zoom1.png">
<img src= "./assets/imagenssecao4/zoom2.png">
<img src= "./assets/imagenssecao4/zoom3.png">


Exemplo da mecânica de zoom:


<img src= "./assets/imagenssecao4/mecanicaZoom.png">

A mecânica de zoom foi Implementada para auxiliar o jogador a enxergar os dados do cliente, e decidir se aprovará ou reprovará o pedido.
 
## Implementação do botão de voltar
O botão permite que o jogador retorne à do menu principal. Sua função principal é facilitar a navegação, corrigir escolhas rapidamente e melhorar a usabilidade do sistema. Ao ser acionado, o botão cancela a ação atual de navegação e restaura a tela anterior, mantendo a experiência mais intuitiva e organizada.
![Código 1](assets/imagenssecao4/Código_1_botão.png)
![Código 2](assets/imagenssecao4/Código_2_botão.png)
![Tela VSCode](assets/imagenssecao4/Tela_Vscode_em_desenvolvimento.png)

## Estrutura do código da cutscene 
<!-- Cutscene revisado por Dominique -->
<Img src="./assets/imagenssecao4/cena00.png" width="50%">
Esta estrutura organiza os arquivos da cutscene, separando imagens e áudios por cena para facilitar o uso no código <br>
<Img src="./assets/imagenssecao4/tela1.png" width="50%">
Este código gerencia os frames visuais da cutscene, exibindo as imagens com efeito de fade-in e controlando a sobreposição na tela.<br>
<Img src="./assets/imagenssecao4/tela2.png" width="50%">
Este código inicia o sistema de áudio da cutscene e define como os sons da cena serão reproduzidos.<br>
<Img src="./assets/imagenssecao4/tela3.png" width="50%">
Este trecho controla a reprodução dos áudios, permitindo tocar sons em sequência ou simultaneamente e interrompê-los quando necessário.<br>

<Img src="./assets/imagenssecao4/tela4.png" width="50%">
Este código controla a ordem das cenas da cutscene, exibindo cada frame e iniciando o áudio correspondente.<br>
<Img src="./assets/imagenssecao4/tela5.png" width="50%">
Este método permite que o jogador pule a cutscene, interrompendo o tempo da cena e todos os áudios ativos.<br>
<Img src="./assets/imagenssecao4/tela6.png" width="50%">
Este código define as configurações das primeiras etapas da cutscene, incluindo imagens, sons e duração de cada parte.<br>
<Img src="./assets/imagenssecao4/cena7.png" width="50%">
Este trecho define as cenas finais da cutscene, especificando os sons e as propriedades visuais de cada etapa.<br>
<Img src="./assets/imagenssecao4/cena8.png" width="50%">
Este código prepara os componentes da cutscene, criando os controladores de imagem, áudio e sequência.<br>
<Img src="./assets/imagenssecao4/cena9.png" width="50">
Este código cria o botão que permite ao jogador pular a cutscene e adiciona animações quando o mouse passa sobre ele.<br>
<Img src="./assets/imagenssecao4/cena10.png" width="50%">
Este trecho controla a interação do botão de pular e prepara a transição final da cutscene.<br>
<Img src="./assets/imagenssecao4/cena11.png" width="50%">
Este código finaliza a cutscene com um efeito de fade-out e inicia a próxima cena do jogo.<br>



## 4.4. Desenvolvimento final do MVP (sprint 4)


## Os dias/fases do jogo

Nessa sprint foram introduzidas as fases do nosso jogo, onde cada fase traz um novo npc com um novo "problema" a ser solucionado.

### Dia 1 <!-- Revisado por Rafael Rivieri -->

O Dia 1 tem como objetivo introduzir o jogador às mecânicas básicas de decisão financeira, com foco em formas de pagamento, controle de gastos e priorização.

As fases seguem a lógica de atendimento em fila (FIFO), onde cada cliente apresenta uma situação financeira que deve ser analisada pelo jogador antes da tomada de decisão.

Os dias foram desenvolvidos no mesmo estilo do tutorial abordando as mesmas mecânicas apresentadas.

#### Fase 1 – Marcos

<Img src="./assets/imagenssecao4/npcs/personagemCego.png" width="20%">


Marcos deseja comprar um fogão no valor de R$ 500, possuindo saldo suficiente para pagamento à vista, mas considera parcelar.

O jogador deve identificar que o parcelamento é desnecessário e gera compromisso futuro.

Essa fase ensina a diferença entre débito e crédito e o impacto dos juros.

#### Fase 2 – Jéssica

<Img src="./assets/imagenssecao4/npcs/personagemMulher2.png" width="20%">

Jéssica precisa comprar material escolar no valor de R$ 300, que corresponde exatamente ao seu saldo disponível.

Ela considera utilizar um cartão pré-pago para controlar melhor o gasto.

O jogador deve identificar que o uso do cartão pré-pago ajuda a evitar gastos além do limite.

Essa fase ensina controle de gastos por meio do cartão pré-pago.

#### Fase 3 – Roberto

<Img src="./assets/imagenssecao4/npcs/personagemMexicano.png" width="20%">

Roberto deseja comprar um tênis de R$ 400, mas possui apenas R$ 200 disponíveis.

O jogador deve analisar que a compra não é necessária no momento.

Essa fase ensina priorização de gastos e consumo consciente.

---

### Dia 2

O Dia 2 apresenta maior complexidade nas decisões, introduzindo conceitos como planejamento financeiro, segurança e análise de investimento.

#### Fase 1 – Carlos

<Img src="./assets/imagenssecao4/npcs/personagemDeficiente.png" width="20%">

Carlos deseja comprar uma geladeira de R$ 1.200, mas possui apenas R$ 300 disponíveis.

Ele considera parcelar, mesmo não sendo uma necessidade imediata.

O jogador deve identificar que o ideal é adiar a compra e se planejar.

Essa fase ensina planejamento financeiro e adiamento de consumo.

#### Fase 2 – Alex

<Img src="./assets/imagenssecao4/npcs/personagemAndrogena.png" width="20%">

Alex deseja comprar um smartwatch de R$ 1.650, possuindo renda suficiente, mas sem reserva de emergência.

O jogador deve avaliar o risco de realizar a compra sem segurança financeira.

Essa fase ensina sobre comprometimento da renda futura e importância da reserva.

#### Fase 3 – Júlia

<Img src="./assets/imagenssecao4/npcs/personagemMulher.png" width="20%">

Júlia deseja investir R$ 3.500 em um equipamento para seu negócio, com parcelas de R$ 350.

O jogador deve analisar o impacto das parcelas e o potencial retorno do investimento.

Essa fase ensina avaliação de investimento e impacto financeiro no longo prazo.

---

### A evolução da Sprint 4

Nesta sprint, as fases foram reorganizadas para garantir melhor progressão de dificuldade e maior alinhamento com os perfis e diálogos dos NPCs.

Além disso, há maior integração com o sistema de risco financeiro, reforçando o aprendizado por meio das consequências das decisões.

##

Também vale ressaltar que cada dado do npc é controlado pelo Npcdata.js.
Além dessa as outras mecânicas, que compôem os dias, são explicadas e apontadas logo abaixo.

## Arquivo Npcdata.js:
O arquivo NpcData.js funciona como um banco central de informações dos NPCs usados nas cenas de atendimento do jogo, evitando que falas, imagens e regras fiquem espalhadas ou “hardcoded” em outras partes do código.
Nele, cada personagem é cadastrado como um objeto com seus próprios dados, como o sprite do cliente, a imagem do quadro de informações, as falas de introdução, os diálogos principais e a configuração da decisão do caso, incluindo título, opção correta e mensagens de acerto ou erro. 
Dessa forma, o arquivo facilita a organização, a manutenção e a expansão do sistema, porque para adicionar um novo NPC basta criar uma nova entrada nesse objeto sem precisar reescrever a lógica da cena.

<Img src="./assets/imagenssecao4/npcData/dadosDante.png" width="50%" > 
<Img src="./assets/imagenssecao4/npcData/dadosCarlos.png" width="50%" >
<Img src="./assets/imagenssecao4/npcData/dadosMarcos.png" width="50%" >
<Img src="./assets/imagenssecao4/npcData/dadosJessica.png" width="50%" >
<Img src="./assets/imagenssecao4/npcData/dadosRoberto.png" width="50%" >
<Img src="./assets/imagenssecao4/npcData/dadosAlex.png" width="50%" >
<Img src="./assets/imagenssecao4/npcData/dadosJulia.png" width="50%" >
<Img src="./assets/imagenssecao4/npcData/feedbackJulia.png" width="50%" >
<Img src="./assets/imagenssecao4/npcData/dadosMarcos.png" width="50%" >

## Arquivo GameState.js:
O arquivo GameState.js é responsável por controlar o estado global do jogo, ou seja, os dados que precisam ser mantidos mesmo quando o jogador troca de cena, como saldo, acertos, erros, dia atual, decisão em andamento e resultado da última escolha. 
Ele foi estruturado como um Singleton, exportando uma única instância compartilhada por todo o projeto, o que garante que todas as cenas acessem e atualizem os mesmos dados. Além de reiniciar o progresso, o arquivo também define regras de recompensa e penalidade, registra escolhas do jogador, calcula se a resposta foi correta ou não, salva os feedbacks correspondentes e fornece métodos para avançar de dia e gerar um resumo do progresso da partida.

<Img src="./assets/imagenssecao4/gamestate/gameState1.png" width="50%">
<Img src="./assets/imagenssecao4/gamestate/gameState2.png" width="55%">
<Img src="./assets/imagenssecao4/gamestate/gameState3.png" width="55%">
<Img src="./assets/imagenssecao4/gamestate/gameState4.png" width="50%">
<Img src="./assets/imagenssecao4/gamestate/fimGameState.png" width="50%">

## Arquivo Teladicas.js:
O arquivo Teladicas.js tem como função adicionar um botão de dicas na tela inicial com uma espécie de tutorial das mecânicas principais do jogo, permitindo que o jogador aprenda sobre elas antes mesmo de iniciar o jogo.

<img src="./assets/imagenssecao4/codigo-botoes-dica.png"> <br>
Cria os botões de cada dica e liga eles a sua imagem correspondente

<img src="./assets/imagenssecao4/codigo-hoover.png"> <br>
Cria o botão de uma dica especifica e edita o hoover do botão

<img src="./assets/imagenssecao4/tela-botao-dicas.png"> <br>
Tela inicial com o botão "dicas" implementado

<img src="./assets/imagenssecao4/tela-dicas.png"> <br>
Tela de dicas

## Arquivo FimDoDia.js:
O arquivo FimDoDia.js é responsável por criar toda a lógica e código da tela de fim do dia do jogo, com elementos interativos como o livro, que da acesso a tela de dicas e ao voltar, retorna para a tela de fim do dia.

<img src="./assets/imagenssecao4/codigo-livro.png"> <br>
Conecta a tela de fim do dia com a tela de dicas, permitindo que o objeto livro acesse a cena de dicas

<img src="./assets/imagenssecao4/codigo-voltar.png"> <br>
Faz com que, ao acessar a tela de dicas a partir do livro, o botão de voltar faça o jogador retornar para a tela de fim do dia. Caso a tela seja acessada pelo botão "dicas" na tela inicial, o botão "voltar" retorna para a tela inicial.

<img src="./assets/imagenssecao4/tela-livro.png"> <br>
Tela do fim do dia com o objeto livro interativo


## 4.5. Revisão do MVP (sprint 5)

## Sons novos implementados no jogo

<img src="./assets/imagenssecao4/sons-novos.png"> <br>
Alguns efeitos sonoros novos foram implementados no jogo para dar uma sensação maior de imersão durante a gameplay. Esses sons foram os sons dos botões, o som do cartão que é reproduzido toda vez que o objeto cartão surge, o som de papel que é reproduzido toda vez que o jogador interage com os botões do celular e com a tela de dados e o som do celular para tocar toda vez que o objeto celular surgir.


# <a name="c5"></a>5. Testes

## 5.1. Casos de Teste (sprints 2 a 4)
<!--5.1 revisado por Rafael M-->

Casos de teste são descrições organizadas de situações usadas para verificar se um sistema está funcionando corretamente. Eles definem uma condição inicial, uma ação que deve ser realizada e o resultado esperado, garantindo que cada funcionalidade cumpra o que foi planejado e ajudando a identificar possíveis erros antes de ter lançado a versão final do jogo

\# | pré-condição | descrição do teste | pós-condição 
--- | --- | --- | --- 
1 | Posicionar o jogo na tela de abertura | Testar botão (configurações) da tela de início | Jogo deve transicionar para a tela “em desenvolvimento”
2 | Jogo deve estar posicionado na tela de desenvolvimento | Clicar no botão “Voltar” da tela de desenvolvimento para ver se está funcional | Jogo deve voltar para a tela inicial
3 | Posicionar jogo na tela inicial novamente | Ver se botão “Jogar” está completamente funcional | Jogo deve ir diretamente para a cutscene 
4 | Tela de cutscene deve estar rodando| Testar botão de "pular" a cutsecene |Jogo deve ir para uma tela preta com "tutorial" escrito no meioe diretamente para a tela de mecânicas e o diálogo de tutorial deve aparecer, com explicações de como o jogo funciona e como usar cada mecânica
5 | Deve estar na tela de analisar a proposta do cliente | Arrastar o cartão para a maquininha do cenário da tela | Aparecer uma tela pop-up com descrições financeiras do cliente e uma opção de aprovar ou reprovar o gasto
6 | Tela de mecânicas gerais | Testar a mecânica do zoom para ver se está funcional | Um zoom nos gastos do clinete deveria ser implementado
7 | Estar no zoom com as informações do cliente | Testar se quando clicar fora é funcional | Deveria voltar a tela geral de mecânicas junto com as informações do cliente
8 | Posicionar na tela geral das mecânicas | Testar se o botão de aprovação está funcional | Caso esteja, o "chefe" deveria falar palavras inspiradoras e que o usuário acertou. Caso contrário, deveria incentivar o jogador a acertar da próxima.

## 5.2. Testes de jogabilidade (playtests) (sprint 5)

### 5.2.1 Registros de testes

*O registro de teste é o processo documentado de identificar, relatar e rastrear falhas, erros (bugs), problemas de desempenho ou sugestões de melhoria encontrados durante o desenvolvimento de um jogo.*

#### 5.2.1.1 Registro de testes internos (Teste de guerrilha)

*Durante o Playtest, o grupo anotou algumas observações das ações dos jogadores, seu desenvolvimento durante o jogo e algumas sugestões deles e montou um relatório de cada jogador.*

### 👤 Testador 1

| Questão | Resposta |
|--------|----------|
| Qual a sua idade? | 22 anos |
| Qual sua ocupação no Inteli? | Estudante. |
| Já possui alguma experiência prévia com jogos? | Sim. |
| Conseguiu iniciar o jogo? | Sim. |
|   Conseguiu progredir no jogo?   | Jogador conseguiu progredir, porém com um pouco de dificuldade - Acertou todas as fases. |
|   Apresentou dificuldades?   | Na parte do fim do dia apenas. |
| O jogador entendeu que tem que apertar espaço para avançar nos diálogos? | Não foi intuitivo.  |
| Foi intuitivo o uso do cartão? | Sim. |
| Foi intuitivo o uso do celular? | Bem intuitivo. |
| Foi intuitivo o uso do zoom? | Nem um pouco - tivemos que ajudar no tutorial. |
| O jogador usou a tela de dicas? | Sim. |
| Foi intuitivo o jogador acessar os dados e fazer sua decisão? | Sim, bem intuitivo, acertou a primeira. |
| Foi intuitivo o planejamento financeiro? | Demorou um pouco para entender. |
| Foi intuitivo o uso do mini game para desconto do planejamento financeiro? | Sim. |
| Foi intuitivo acessar o calendário para ir para o próximo dia? | Não, jogador apresentou dificuldades. |
| O jogador acessa o celular outras vezes? | Sim - bem útil.  |
| O jogador identifica os pontos críticos nos dados? | Não. |
|   Que nota você da ao jogo?  | 8 |
|   O que gostou no jogo?   | Ideia boa e simples de executar. |
| Você acha que faltou algum som no jogo? | Esta ótimo, não faltou nada.  |
|   O que poderia melhorar no jogo?   | Na parte da Jéssica, ela fala "para eles" porem não ficou claro que foi para os filhos. Mesmo dinheiro recebido no final do dia, sem recompensa. Calendário com a cor roxa, jogador não entende o que significa. Faltou indicativo para pessoas leigas. Tutorial mais completo.    |

---

### 👤 Testador 2

| Questão | Resposta |
|--------|----------|
| Qual a sua idade? | 20 anos |
| Qual sua ocupação no Inteli? | Sistemas de Informação. |
| Já possui alguma experiência prévia com jogos? | Já jogou bastante. |
| Conseguiu iniciar o jogo? | Sim. |
|   Conseguiu progredir no jogo?   | Conseguiu, com uma certa dificuldade. |
|   Apresentou dificuldades?   | Um pouco na tela de dicas e na tela do fim do dia também. |
| O jogador entendeu que tem que apertar espaço para avançar nos diálogos? | Sim, o jogador apertou espaço todas as vezes para trocar de diálogos. |
| Foi intuitivo o uso do cartão? | Sim, no Tutorial, o jogador entendeu a mecânica do cartão.  |
| Foi intuitivo o uso do celular? | Sim, o jogador usou o celular, porém demorou um pouco para enteder que precisa clicar nos tópicos para funcionar, mas no final conseguiu sozinho. |
| Foi intuitivo o uso do zoom? | Sim, o jogador conseguiu acessar a mecânica de zoom por conta própria. |
| O jogador usou a tela de dicas? | Sim, antes de iniciar o jogo, o jogador foi ver a tela de dicas. |
| Foi intuitivo o jogador acessar os dados e fazer sua decisão? | Sim. |
| Foi intuitivo o planejamento financeiro? | Mais ou menos, o jogagor ficou meio perdido quando chegou até a tela do fim do dia, incluindo todas as telas. |
| Foi intuitivo o uso do mini game para desconto do planejamento financeiro? | Não, o usuário nem acessou essa tela do minigame. Tivemos que explicar pra ele como acessar e como jogar também. |
| Foi intuitivo acessar o calendário para ir para o próximo dia? | Não, o jogador precisou de ajuda para ir para o próxima dia. |
| O jogador acessa o celular outras vezes? | Sim, o jogador acessou o celular multiplas vezes para tomar sua decisão. |
| O jogador identifica os pontos críticos nos dados? | Sim, ele usou os dados para responder as perguntas. |
|   Que nota você da ao jogo?  | 9 |
|   O que gostou no jogo?   | Em geral como um todo, gostou bastante da música e das instruções. |
| Você acha que faltou algum som no jogo? | Não, ele gosotu bastante dos sons, e elogiou bem essa parte. |
|   O que poderia melhorar no jogo?   | Tamanho das letras (as vezes borradas), e legendas para guiar melhor na parte da tela do fim do dia. |

---

### 👤 Testador 3

| Questão | Resposta |
|--------|----------|
| Qual a sua idade? | 18 anos. |
| Qual sua ocupação no Inteli? | Estudante. |
| Já possui alguma experiência prévia com jogos? | Sim. |
| Conseguiu iniciar o jogo? | Sim. |
|   Conseguiu progredir no jogo?   | Teve um pouco de dificuldade no começo, pareceu meio confusa. |
|   Apresentou dificuldades?   | Não, acertou todas as questões.  |
| O jogador entendeu que tem que apertar espaço para avançar nos diálogos? | Sim, perfeitamente. |
| Foi intuitivo o uso do cartão? | Foi bem intuitivo. |
| Foi intuitivo o uso do celular? | Sim. |
| Foi intuitivo o uso do zoom? | Foi bem intuitivo. |
| O jogador usou a tela de dicas? | Não usou a tela de dicas - apenas.  |
| Foi intuitivo o jogador acessar os dados e fazer sua decisão? | Sim, usa os dados e o zoom varias vezes. |
| Foi intuitivo o planejamento financeiro? | Sim. |
| Foi intuitivo o uso do mini game para desconto do planejamento financeiro? | Sim, parece que gostou. |
| Foi intuitivo acessar o calendário para ir para o próximo dia? | Sim, de inicio não entendeu que o primeiro dia era o tutorial, tivemos que explicar. |
| O jogador acessa o celular outras vezes? | Sim. |
| O jogador identifica os pontos críticos nos dados? | Apenas no planejamento financeiro. |
|   Que nota você da ao jogo?  | 9 |
|   O que gostou no jogo?   | Achou bem interativo. |
| Você acha que faltou algum som no jogo? | Não. |
|   O que poderia melhorar no jogo?   | Não entendeu muito a questão do armário, tive que explicar para ela que seria um menu de minigames, algum feedback no final do dia. |

---

### 👤 Testador 4

| Questão | Resposta |
|--------|----------|
| Qual a sua idade? | 18 anos. |
| Qual sua ocupação no Inteli? | Engenharia de Computação. |
| Já possui alguma experiência prévia com jogos? | Sim. |
| Conseguiu iniciar o jogo? | Sim. |
|   Conseguiu progredir no jogo?   | Sim, avançou nos dias por conta própria. |
|   Apresentou dificuldades?   | Um pouco mais na tela do fim do dia. |
| O jogador entendeu que tem que apertar espaço para avançar nos diálogos? | Sim, o jogador apertou o espaço para avançar nos diálogos.  |
| Foi intuitivo o uso do cartão? | Sim, bem intuitivo. |
| Foi intuitivo o uso do celular? | Não muito, o jogador não usou o celular para guia. |
| Foi intuitivo o uso do zoom? | Sim, o jogador entendeu a mecânica do zoom bem no inicio. |
| O jogador usou a tela de dicas? | Acessou a tela de dicas logo antes de começar o jogo. |
| Foi intuitivo o jogador acessar os dados e fazer sua decisão? | Sim. |
| Foi intuitivo o planejamento financeiro? | Sim. |
| Foi intuitivo o uso do mini game para desconto do planejamento financeiro? | Não acessou o Minigame, apenas após nós falarmos. |
| Foi intuitivo acessar o calendário para ir para o próximo dia? | Sim, o jogador utilizou o calendário para ir ao próximo dia. |
| O jogador acessa o celular outras vezes? | Não. |
| O jogador identifica os pontos críticos nos dados? | Sim. |
|   Que nota você da ao jogo?  | 8 |
|   O que gostou no jogo?   | Gostou do visual. |
| Você acha que faltou algum som no jogo? | Não. |
|   O que poderia melhorar no jogo?   | Melhorar os interativos para deixar mais intuitivos, tipo o minigame. |

---

### 👤 Testador 5

| Questão | Resposta |
|--------|----------|
| Qual a sua idade? | 18 |
| Qual sua ocupação no Inteli? | Engenharia de Software. |
| Já possui alguma experiência prévia com jogos? | Bastante, todos os jogos. |
| Conseguiu iniciar o jogo? | Sim. |
|   Conseguiu progredir no jogo?   | Sim. |
|   Apresentou dificuldades?   | Não. |
| O jogador entendeu que tem que apertar espaço para avançar nos diálogos? | Sim. |
| Foi intuitivo o uso do cartão? | Sim. |
| Foi intuitivo o uso do celular? | Sim. |
| Foi intuitivo o uso do zoom? | Sim. |
| O jogador usou a tela de dicas? | Sim. |
| Foi intuitivo o jogador acessar os dados e fazer sua decisão? | Sim. |
| Foi intuitivo o planejamento financeiro? | Não. |
| Foi intuitivo o uso do mini game para desconto do planejamento financeiro? | Não. |
| Foi intuitivo acessar o calendário para ir para o próximo dia? | Sim. |
| O jogador acessa o celular outras vezes? | Sim, ele consultou bastante, mas faltou sanar a opção de parcelamento e compreender erros tipo a do papers please mesmo. |
| O jogador identifica os pontos críticos nos dados? | Sim, porém falta algumas informações para ele ser guiado durante o jogo. Pré pago e outros diálogos parecem estar mal elaborados. |
|   Que nota você da ao jogo?  | 9 |
|   O que gostou no jogo?   | Mecânica de passar o cartão e aparecer os dados, celular como guia foi legal. Barulho cutscene. |
| Você acha que faltou algum som no jogo? | Não. |
|   O que poderia melhorar no jogo?   | Questão do espaço passar o diálogo, mas com celular na frente. |

---

### 👤 Testador 6

| Questão | Resposta |
|--------|----------|
| Qual a sua idade? | 19 |
| Qual sua ocupação no Inteli? | Engenharia da Computação. |
| Já possui alguma experiência prévia com jogos? | bastante - fps e simulacao. |
| Conseguiu iniciar o jogo? | Sim. |
|   Conseguiu progredir no jogo?   | Apresentou alguns erros durante a gameplay. |
|   Apresentou dificuldades?   | Não muita. |
| O jogador entendeu que tem que apertar espaço para avançar nos diálogos? | Sim, bem intuitivo. |
| Foi intuitivo o uso do cartão? | Sim. |
| Foi intuitivo o uso do celular? | Sim, clicou em todos os conceitos. |
| Foi intuitivo o uso do zoom? | Mais ou menos, demorou pra entender que precisa clicar para poder tomar a decisão. |
| O jogador usou a tela de dicas? | Sim, na tela inicial. |
| Foi intuitivo o jogador acessar os dados e fazer sua decisão? | Mais ou menos, demorou pra entender que precisa do zoom para tomar a decisão. |
| Foi intuitivo o planejamento financeiro? | Travou. |
| Foi intuitivo o uso do mini game para desconto do planejamento financeiro? | Sim. |
| Foi intuitivo acessar o calendário para ir para o próximo dia? | Sim. |
| O jogador acessa o celular outras vezes? | Não. |
| O jogador identifica os pontos críticos nos dados? | Cometeu alguns erros, mas entendeu o conceito. |
|   Que nota você da ao jogo?  | 8 |
|   O que gostou no jogo?   | Mecânica principal de análise e aprovação ou reprovação. |
| Você acha que faltou algum som no jogo? | Não. |
|   O que poderia melhorar no jogo?   | Salvar em local host para voltar de onde bugou, minigame muito fácil. |

---

### 👤 Testador 7

| Questão | Resposta |
|--------|----------|
| Qual a sua idade? | 18 |
| Qual sua ocupação no Inteli? | Estudante de Sistemas de Informação. |
| Já possui alguma experiência prévia com jogos? | Não. |
| Conseguiu iniciar o jogo? | Sim. |
|   Conseguiu progredir no jogo?   | Sim. |
|   Apresentou dificuldades?   | Tela de fim do dia - não sabia o que fazer. Clicou no calendário e voltou para o dia 1. |
| O jogador entendeu que tem que apertar espaço para avançar nos diálogos? | Sim. |
| Foi intuitivo o uso do cartão? | Foi. |
| Foi intuitivo o uso do celular? | Mais ou menos. Ela clicou no celular, mas não entendeu que era um espaço de dicas. |
| Foi intuitivo o uso do zoom? | Foi. |
| O jogador usou a tela de dicas? | Não. |
| Foi intuitivo o jogador acessar os dados e fazer sua decisão? | Foi. |
| Foi intuitivo o planejamento financeiro? | Ela não entendeu.  |
| Foi intuitivo o uso do mini game para desconto do planejamento financeiro? | Não entendeu como chegar lá - deveríamos sinalizar para mostrar. |
| Foi intuitivo acessar o calendário para ir para o próximo dia? | Foi. |
| O jogador acessa o celular outras vezes? | Não. |
| O jogador identifica os pontos críticos nos dados? | Não. |
|   Que nota você da ao jogo?  | 9 |
|   O que gostou no jogo?   | O minigame e arrastar o cartão.|
| Você acha que faltou algum som no jogo? | Não. |
|   O que poderia melhorar no jogo?   | Alguma sinalização no fim do dia. Falando o que cada elemento representa. |
---

### 👤 Testador 8

| Questão | Resposta |
|--------|----------|
| Qual a sua idade? | 51 |
| Qual sua ocupação no Inteli? | Professora de computação. |
| Já possui alguma experiência prévia com jogos? | Jogos mais antigos estilo tetris. |
| Conseguiu iniciar o jogo? | Sim. |
|   Conseguiu progredir no jogo?   | Entendeu a mecânica de espaco para pular os diálogos. |
|   Apresentou dificuldades?   | No primeiro teste, não foi intuitivo o arraste do cartão. |
| O jogador entendeu que tem que apertar espaço para avançar nos diálogos? | Sim, foi um processo construído, mas totalmente intuitivo. |
| Foi intuitivo o uso do cartão? | Sim, é um processo bem construído e, como é uma atividade que se repete bastante, os jogadores constroem memória muscular. |
| Foi intuitivo o uso do celular? | Muitos jogadores estão clicando no dados e indo para o celular, e necessário arrumar a hitbox. |
| Foi intuitivo o uso do zoom? | Sim. |
| O jogador usou a tela de dicas? | Nao usou a livro. |
| Foi intuitivo o jogador acessar os dados e fazer sua decisão? | Sim. |
| Foi intuitivo o planejamento financeiro? | Mais ou menos, os players veem os dados mas não tem um sentimento de profundidade. |
| Foi intuitivo o uso do mini game para desconto do planejamento financeiro? | Não.|
| Foi intuitivo acessar o calendário para ir para o próximo dia? | Sim. |
| O jogador acessa o celular outras vezes? | Não, ela explorou tudo de começo. |
| O jogador identifica os pontos críticos nos dados? | Sim |
|   Que nota você da ao jogo?  | 8 |
|   O que gostou no jogo?   | Gostou das cenas, cenário legal, criativos com os desafios, ensinar sobre momentos de pagar a vista e parcelado. |
| Você acha que faltou algum som no jogo? | Não. |
|   O que poderia melhorar no jogo?   | Sair logo no primeiro dia, questão visual do sim e não do feedback, tem que retirar, os players acham que é um botão, questão de mais user experience para o armário e minigames, melhorar botão de voltar no minigame. Questão de acerto nos primeiros dialogos. |

---
## 5.2.1.2  Registros de testes externos (Testes com público-alvo)

*O grupo realizou alguns testes externos com pessoas de diferentes faixas etárias, para que fosse obtido um resultado mais abrangente.*

### 👤 Testador 1

| Questão | Resposta |
|--------|----------|
| Concordância | Declaro que entendi os objetivos, riscos e benefícios de minha participação na pesquisa, e que concordo em participar. |
| Qual a sua faixa etária? | 18 - 25 |
| Qual o seu gênero? | Masculino. |
| Em qual etapa educacional você se encontra? | Ensino Superior. |
| Com qual frequência você joga videogames? | Jogo ao menos uma vez por semana. |
| O jogo foi muito frustrante. | Discordou totalmente. |
| O jogo foi muito confuso. | Discordou totalmente. |
| O jogo foi muito irritante. | Discordou totalmente. |
| O jogo foi muito entediante. | Discordou totalmente. |
| O jogo é muito divertido. | Concordo parcialmente. |
| O jogo foi muito intuitivo. | Concordo totalmente. |
| Achou as regras (informações que determinam o que posso ou não fazer no jogo) confusas | Discordou totalmente. |
| Achou o objetivo (aquilo que o jogo espera que eu cumpra, como objetivo final ou desafio) claro | Concordo totalmente. |
| As mecânicas (uso de teclas e comandos para desempenhar ações no jogo) são muito confusas | Discordou parcialmente. |
| Entendi como utilizar as funções da tela do fim do dia facilmente | Concordo parcialmente. |
| Entendi facilmente como funciona a tela de dados do cliente | Concordo totalmente. |
| O que você mais gostou no jogo? | Ele te ensina com exemplos que acontecem na vida real. |
| O que você menos gostou no jogo? | Falta de uma escrita "espaço para pular" no canto de todo card pulável, visto que fiquei preso em uma etapa e não tinha entendido que deveria pular para continuar. Parece que entrei em looping do dia 1 a partir do que seria o dia 3. |
| Sentiu dificuldade em alguma parte do jogo? Se sim, qual? | Só na parte que não sabia que deveria pular a fala. |
| Gostaria de deixar mais algum comentário ou sugestão para o grupo? | Acredito que a explicação quando o jogador erra poderia ser mais clara, poderia explicar melhor por que ele está errado e por que o certo está certo. |

---

### 👤 Testador 2

| Questão | Resposta |
|--------|----------|
| Concordância | Declaro que entendi os objetivos, riscos e benefícios de minha participação na pesquisa, e que concordo em participar. |
| Qual a sua faixa etária? | 50 + |
| Qual o seu gênero? | Feminino |
| Em qual etapa educacional você se encontra? | Pós-graduada. |
| Com qual frequência você joga videogames? | Nunca jogo |
| O jogo foi muito frustrante. | Não concordou nem discordou |
| O jogo foi muito confuso. | Concordo parcialmente |
| O jogo foi muito irritante. | Concordo parcialmente |
| O jogo foi muito entediante. | Concordo parcialmente |
| O jogo é muito divertido. | Não concordou nem discordou |
| O jogo foi muito intuitivo. | Discordou totalmente |
| Achou as regras (informações que determinam o que posso ou não fazer no jogo) confusas | Concordo parcialmente |
| Achou o objetivo (aquilo que o jogo espera que eu cumpra, como objetivo final ou desafio) claro | Discordou parcialmente |
| As mecânicas (uso de teclas e comandos para desempenhar ações no jogo) são muito confusas | Discordou parcialmente |
| Entendi como utilizar as funções da tela do fim do dia facilmente | Discordou parcialmente |
| Entendi facilmente como funciona a tela de dados do cliente | Discordou parcialmente |
| O que você mais gostou no jogo? | A ideia central sobre endividamento. |
| O que você menos gostou no jogo? | A tela onde tem uma mesa com armário. Não entendi por que o armário leva para um supermercado. |
| Sentiu dificuldade em alguma parte do jogo? Se sim, qual? | Eu não consegui finalizar, não entendi minha pontuação. |
| Gostaria de deixar mais algum comentário ou sugestão para o grupo? | Precisa ser mais intuitivo, sem dúvidas na jornada do jogo. |

---

### 👤 Testador 3

| Questão | Resposta |
|--------|----------|
| Concordância | Declaro que entendi os objetivos, riscos e benefícios de minha participação na pesquisa, e que concordo em participar. |
| Qual a sua faixa etária? | 26 - 50 |
| Qual o seu gênero? | Feminino |
| Em qual etapa educacional você se encontra? | Já terminei. |
| Com qual frequência você joga videogames? | Jogo três vezes por semana ou mais |
| O jogo foi muito frustrante. | Discordou totalmente |
| O jogo foi muito confuso. | Discordou parcialmente |
| O jogo foi muito irritante. | Discordou totalmente |
| O jogo foi muito entediante. | Discordou totalmente |
| O jogo é muito divertido. | Concordo parcialmente |
| O jogo foi muito intuitivo. | Discordou parcialmente |
| Achou as regras (informações que determinam o que posso ou não fazer no jogo) confusas | Não concordou nem discordou |
| Achou o objetivo (aquilo que o jogo espera que eu cumpra, como objetivo final ou desafio) claro | Concordo parcialmente |
| As mecânicas (uso de teclas e comandos para desempenhar ações no jogo) são muito confusas | Não concordou nem discordou |
| Entendi como utilizar as funções da tela do fim do dia facilmente | Não concordou nem discordou |
| Entendi facilmente como funciona a tela de dados do cliente | Concordo parcialmente |
| O que você mais gostou no jogo? | Do minijogo. |
| O que você menos gostou no jogo? | Muitos diálogos. |
| Sentiu dificuldade em alguma parte do jogo? Se sim, qual? | Instruções talvez mais evidentes. |
| Gostaria de deixar mais algum comentário ou sugestão para o grupo? | Parabéns, o jogo ficou incrível! |

---

### 👤 Testador 4

| Questão | Resposta |
|--------|----------|
| Concordância | Declaro que entendi os objetivos, riscos e benefícios de minha participação na pesquisa, e que concordo em participar. |
| Qual a sua faixa etária? | 18 - 25 |
| Qual o seu gênero? | Masculino |
| Em qual etapa educacional você se encontra? | Ensino Superior |
| Com qual frequência você joga videogames? | Jogo três vezes por semana ou mais |
| O jogo foi muito frustrante. | Não concordou nem discordou |
| O jogo foi muito confuso. | Discordou totalmente |
| O jogo foi muito irritante. | Discordou totalmente |
| O jogo foi muito entediante. | Discordou totalmente |
| O jogo é muito divertido. | Não concordou nem discordou |
| O jogo foi muito intuitivo. | Concordo parcialmente |
| Achou as regras (informações que determinam o que posso ou não fazer no jogo) confusas | Discordou totalmente |
| Achou o objetivo (aquilo que o jogo espera que eu cumpra, como objetivo final ou desafio) claro | Concordo totalmente |
| As mecânicas (uso de teclas e comandos para desempenhar ações no jogo) são muito confusas | Discordou totalmente |
| Entendi como utilizar as funções da tela do fim do dia facilmente | Discordou totalmente |
| Entendi facilmente como funciona a tela de dados do cliente | Concordo totalmente |
| O que você mais gostou no jogo? | A parte de análise. |
| O que você menos gostou no jogo? | A parte de ir para casa. |
| Sentiu dificuldade em alguma parte do jogo? Se sim, qual? | Não. |
| Gostaria de deixar mais algum comentário ou sugestão para o grupo? | Sim, o jogo tem bastante problema rodando. Travou algumas vezes, demorou para iniciar e tive que parar no meio porque parou de rodar. Fora isso, a parte de análise financeira é bem legal. |

---

### 👤 Testador 5

| Questão | Resposta |
|--------|----------|
| Concordância | Declaro que entendi os objetivos, riscos e benefícios de minha participação na pesquisa, e que concordo em participar. |
| Qual a sua faixa etária? | 18 - 25 |
| Qual o seu gênero? | Masculino |
| Em qual etapa educacional você se encontra? | Ensino Superior |
| Com qual frequência você joga videogames? | Jogo ao menos uma vez por mês |
| O jogo foi muito frustrante. | Discordou parcialmente |
| O jogo foi muito confuso. | Não concordou nem discordou |
| O jogo foi muito irritante. | Discordou totalmente |
| O jogo foi muito entediante. | Discordou parcialmente |
| O jogo é muito divertido. | Não concordou nem discordou |
| O jogo foi muito intuitivo. | Discordou parcialmente |
| Achou as regras (informações que determinam o que posso ou não fazer no jogo) confusas | Discordou totalmente |
| Achou o objetivo (aquilo que o jogo espera que eu cumpra, como objetivo final ou desafio) claro | Não concordou nem discordou |
| As mecânicas (uso de teclas e comandos para desempenhar ações no jogo) são muito confusas | Não concordou nem discordou |
| Entendi como utilizar as funções da tela do fim do dia facilmente | Discordou totalmente |
| Entendi facilmente como funciona a tela de dados do cliente | Não concordou nem discordou |
| O que você mais gostou no jogo? | O objetivo principal. |
| O que você menos gostou no jogo? | Confusão em algumas telas. |
| Sentiu dificuldade em alguma parte do jogo? Se sim, qual? | A do monitor. |
| Gostaria de deixar mais algum comentário ou sugestão para o grupo? | O jogo está bom. |

---

### 👤 Testador 6

| Questão | Resposta |
|--------|----------|
| Concordância | Declaro que entendi os objetivos, riscos e benefícios de minha participação na pesquisa, e que concordo em participar. |
| Qual a sua faixa etária? | 18 - 25 |
| Qual o seu gênero? | Feminino |
| Em qual etapa educacional você se encontra? | Ensino Superior |
| Com qual frequência você joga videogames? | Nunca jogo |
| O jogo foi muito frustrante. | Discordou totalmente |
| O jogo foi muito confuso. | Discordou parcialmente |
| O jogo foi muito irritante. | Discordou totalmente |
| O jogo foi muito entediante. | Discordou totalmente |
| O jogo é muito divertido. | Discordou totalmente |
| O jogo foi muito intuitivo. | Discordou parcialmente |
| Achou as regras (informações que determinam o que posso ou não fazer no jogo) confusas | Discordou totalmente |
| Achou o objetivo (aquilo que o jogo espera que eu cumpra, como objetivo final ou desafio) claro | Concordo parcialmente |
| As mecânicas (uso de teclas e comandos para desempenhar ações no jogo) são muito confusas | Discordou totalmente |
| Entendi como utilizar as funções da tela do fim do dia facilmente | Não concordou nem discordou |
| Entendi facilmente como funciona a tela de dados do cliente | Concordo totalmente |
| O que você mais gostou no jogo? | Design. |
| O que você menos gostou no jogo? | Nada.  |
| Sentiu dificuldade em alguma parte do jogo? Se sim, qual? | Não. |
| Gostaria de deixar mais algum comentário ou sugestão para o grupo? | Parabéns pelo trabalho desenvolvido.  |

---

### 👤 Testador 7

| Questão | Resposta |
|--------|----------|
| Concordância | Declaro que entendi os objetivos, riscos e benefícios de minha participação na pesquisa, e que concordo em participar. |
| Qual a sua faixa etária? | 15 - 17 |
| Qual o seu gênero? | Feminino |
| Em qual etapa educacional você se encontra? | Ensino Médio |
| Com qual frequência você joga videogames? | Jogo três vezes por semana ou mais |
| O jogo foi muito frustrante. | Discordou totalmente |
| O jogo foi muito confuso. | Discordou parcialmente |
| O jogo foi muito irritante. | Discordou totalmente |
| O jogo foi muito entediante. | Discordou totalmente |
| O jogo é muito divertido. | Concordo parcialmente |
| O jogo foi muito intuitivo. | Não concordou nem discordou |
| Achou as regras (informações que determinam o que posso ou não fazer no jogo) confusas | Discordou parcialmente |
| Achou o objetivo (aquilo que o jogo espera que eu cumpra, como objetivo final ou desafio) claro | Concordo parcialmente |
| As mecânicas (uso de teclas e comandos para desempenhar ações no jogo) são muito confusas | Discordou totalmente |
| Entendi como utilizar as funções da tela do fim do dia facilmente | Discordou parcialmente |
| Entendi facilmente como funciona a tela de dados do cliente | Concordo totalmente |
| O que você mais gostou no jogo? | Design e a ideia de pôr o jogo do carrinho. |
| O que você menos gostou no jogo? | Em determinado momento, senti falta de instruções no jogo (expliquei nas próximas perguntas). |
| Sentiu dificuldade em alguma parte do jogo? Se sim, qual? | Sim, ao finalizar o tutorial, fiquei confusa em como começar um novo dia. |
| Gostaria de deixar mais algum comentário ou sugestão para o grupo? | Achei o jogo legal e bem detalhado, mas depois que a parte do tutorial acaba, seria interessante colocar uma instrução para o jogador saber que, para iniciar um novo dia, precisa clicar no calendário e no botão verde dentro dele. |

---

### 👤 Testador 8

| Questão | Resposta |
|--------|----------|
| Concordância | Declaro que entendi os objetivos, riscos e benefícios de minha participação na pesquisa, e que concordo em participar. |
| Qual a sua faixa etária? | 18 - 25 |
| Qual o seu gênero? | Masculino |
| Em qual etapa educacional você se encontra? | Ensino Superior |
| Com qual frequência você joga videogames? | Jogo três vezes por semana ou mais |
| O jogo foi muito frustrante. | Discordou parcialmente |
| O jogo foi muito confuso. | Discordou parcialmente |
| O jogo foi muito irritante. | Discordou totalmente |
| O jogo foi muito entediante. | Não concordou nem discordou |
| O jogo é muito divertido. | Não concordou nem discordou |
| O jogo foi muito intuitivo. | Concordo parcialmente |
| Achou as regras (informações que determinam o que posso ou não fazer no jogo) confusas | Discordou totalmente |
| Achou o objetivo (aquilo que o jogo espera que eu cumpra, como objetivo final ou desafio) claro | Discordou parcialmente |
| As mecânicas (uso de teclas e comandos para desempenhar ações no jogo) são muito confusas | Discordou parcialmente |
| Entendi como utilizar as funções da tela do fim do dia facilmente | Concordo parcialmente |
| Entendi facilmente como funciona a tela de dados do cliente | Concordo totalmente |
| O que você mais gostou no jogo? | O design do jogo. |
| O que você menos gostou no jogo? | No celular, fica cortado. |
| Sentiu dificuldade em alguma parte do jogo? Se sim, qual? | Não. |
| Gostaria de deixar mais algum comentário ou sugestão para o grupo? | Não. |

---

### 👤 Testador 9

| Questão | Resposta |
|--------|----------|
| Concordância | Declaro que entendi os objetivos, riscos e benefícios de minha participação na pesquisa, e que concordo em participar. |
| Qual a sua faixa etária? | 15 - 17 |
| Qual o seu gênero? | Masculino |
| Em qual etapa educacional você se encontra? | Ensino Superior |
| Com qual frequência você joga videogames? | Jogo três vezes por semana ou mais |
| O jogo foi muito frustrante. | Discordou parcialmente |
| O jogo foi muito confuso. | Discordou totalmente |
| O jogo foi muito irritante. | Não concordou nem discordou |
| O jogo foi muito entediante. | Não concordou nem discordou |
| O jogo é muito divertido. | Concordo parcialmente |
| O jogo foi muito intuitivo. | Concordo totalmente |
| Achou as regras (informações que determinam o que posso ou não fazer no jogo) confusas | Não concordou nem discordou |
| Achou o objetivo (aquilo que o jogo espera que eu cumpra, como objetivo final ou desafio) claro | Concordo totalmente |
| As mecânicas (uso de teclas e comandos para desempenhar ações no jogo) são muito confusas | Discordou parcialmente |
| Entendi como utilizar as funções da tela do fim do dia facilmente | Concordo totalmente |
| Entendi facilmente como funciona a tela de dados do cliente | Concordo totalmente |
| O que você mais gostou no jogo? | Arremessar comida no carrinho de compras. |
| O que você menos gostou no jogo? | Arte. |
| Sentiu dificuldade em alguma parte do jogo? Se sim, qual? | Não, e talvez isso seja um problema. |
| Gostaria de deixar mais algum comentário ou sugestão para o grupo? | Alguns efeitos sonoros são desnecessariamente altos; a presença de uma única trilha sonora é extremamente enjoativa; erro de continuidade com a transição do quarto (noite) para o mercado (manhã) (e por que um armário é a transição?); softlock ao usar o monitor e tentar fechar a tela antes de a animação terminar; o uso excessivo do Gemini deixa o jogo muito esquisito. |

---

### 👤 Testador 10

| Questão | Resposta |
|--------|----------|
| Concordância | Declaro que entendi os objetivos, riscos e benefícios de minha participação na pesquisa, e que concordo em participar. |
| Qual a sua faixa etária? | 18 - 25 |
| Qual o seu gênero? | Masculino |
| Em qual etapa educacional você se encontra? | Ensino Superior |
| Com qual frequência você joga videogames? | Nunca jogo |
| O jogo foi muito frustrante. | Discordou totalmente |
| O jogo foi muito confuso. | Discordou parcialmente |
| O jogo foi muito irritante. | Discordou totalmente |
| O jogo foi muito entediante. | Discordou totalmente |
| O jogo é muito divertido. | Concordo totalmente |
| O jogo foi muito intuitivo. | Não concordou nem discordou |
| Achou as regras (informações que determinam o que posso ou não fazer no jogo) confusas | Discordou parcialmente |
| Achou o objetivo (aquilo que o jogo espera que eu cumpra, como objetivo final ou desafio) claro | Não concordou nem discordou |
| As mecânicas (uso de teclas e comandos para desempenhar ações no jogo) são muito confusas | Discordou totalmente |
| Entendi como utilizar as funções da tela do fim do dia facilmente | Concordo totalmente |
| Entendi facilmente como funciona a tela de dados do cliente | Concordo totalmente |
| O que você mais gostou no jogo? | O ganho de salário baseado no acerto ou não da decisão. |
| O que você menos gostou no jogo? | Nada. |
| Sentiu dificuldade em alguma parte do jogo? Se sim, qual? | Saber os momentos de clicar na tecla de espaço para avançar o jogo e as falas. |
| Gostaria de deixar mais algum comentário ou sugestão para o grupo? | Achei o jogo legal, muito top! 🚀 |

---

### 👤 Testador 11

| Questão | Resposta |
|--------|----------|
| Concordância | Declaro que entendi os objetivos, riscos e benefícios de minha participação na pesquisa, e que concordo em participar. |
| Qual a sua faixa etária? | 18 - 25 |
| Qual o seu gênero? | Masculino |
| Em qual etapa educacional você se encontra? | Ensino Médio |
| Com qual frequência você joga videogames? | Jogo ao menos uma vez por semana |
| O jogo foi muito frustrante. | Discordou totalmente |
| O jogo foi muito confuso. | Discordou parcialmente |
| O jogo foi muito irritante. | Discordou totalmente |
| O jogo foi muito entediante. | Discordou totalmente |
| O jogo é muito divertido. | Concordo parcialmente |
| O jogo foi muito intuitivo. | Não concordou nem discordou |
| Achou as regras (informações que determinam o que posso ou não fazer no jogo) confusas | Discordou totalmente |
| Achou o objetivo (aquilo que o jogo espera que eu cumpra, como objetivo final ou desafio) claro | Concordo parcialmente |
| As mecânicas (uso de teclas e comandos para desempenhar ações no jogo) são muito confusas | Discordou parcialmente |
| Entendi como utilizar as funções da tela do fim do dia facilmente | Concordo totalmente |
| Entendi facilmente como funciona a tela de dados do cliente | Concordo totalmente |
| O que você mais gostou no jogo? | Acredito que a temática dele. Me interesso pela área de Consultoria. |
| O que você menos gostou no jogo? | Gostei bastante do jogo. |
| Sentiu dificuldade em alguma parte do jogo? Se sim, qual? | Não. |
| Gostaria de deixar mais algum comentário ou sugestão para o grupo? | Apenas parabenizar o grupo! |

---

### 👤 Testador 12

| Questão | Resposta |
|--------|----------|
| Concordância | Declaro que entendi os objetivos, riscos e benefícios de minha participação na pesquisa, e que concordo em participar. |
| Qual a sua faixa etária? | 15 - 17 |
| Qual o seu gênero? | Masculino |
| Em qual etapa educacional você se encontra? | Ensino Superior |
| Com qual frequência você joga videogames? | Jogo três vezes por semana ou mais |
| O jogo foi muito frustrante. | Discordou totalmente |
| O jogo foi muito confuso. | Discordou parcialmente |
| O jogo foi muito irritante. | Discordou parcialmente |
| O jogo foi muito entediante. | Discordou totalmente |
| O jogo é muito divertido. | Concordo parcialmente |
| O jogo foi muito intuitivo. | Não concordou nem discordou |
| Achou as regras (informações que determinam o que posso ou não fazer no jogo) confusas | Discordou parcialmente |
| Achou o objetivo (aquilo que o jogo espera que eu cumpra, como objetivo final ou desafio) claro | Concordo parcialmente |
| As mecânicas (uso de teclas e comandos para desempenhar ações no jogo) são muito confusas | Discordou totalmente |
| Entendi como utilizar as funções da tela do fim do dia facilmente | Discordou parcialmente |
| Entendi facilmente como funciona a tela de dados do cliente | Concordo totalmente |
| O que você mais gostou no jogo? | Eu gostei dos elementos interagíveis do jogo. Deixou bem dinâmico. |
| O que você menos gostou no jogo? | Gramática (falta de acentuação, pontuação, letras maiúsculas, etc.). |
| Sentiu dificuldade em alguma parte do jogo? Se sim, qual? | Não.  |
| Gostaria de deixar mais algum comentário ou sugestão para o grupo? | Ajustar a gramática, atualizar o tutorial com fotos recentes, tirar a lupa que não existe e arrumar o alinhamento de assets. |

---

### 👤 Testador 13

| Questão | Resposta |
|--------|----------|
| Concordância | Declaro que entendi os objetivos, riscos e benefícios de minha participação na pesquisa, e que concordo em participar. |
| Qual a sua faixa etária? | 15 - 17 |
| Qual o seu gênero? | Masculino |
| Em qual etapa educacional você se encontra? | Ensino Superior |
| Com qual frequência você joga videogames? | Jogo três vezes por semana ou mais |
| O jogo foi muito frustrante. | Discordou parcialmente |
| O jogo foi muito confuso. | Discordou totalmente |
| O jogo foi muito irritante. | Discordou totalmente |
| O jogo foi muito entediante. | Discordou totalmente |
| O jogo é muito divertido. | Concordo parcialmente |
| O jogo foi muito intuitivo. | Não concordou nem discordou |
| Achou as regras (informações que determinam o que posso ou não fazer no jogo) confusas | Concordo parcialmente |
| Achou o objetivo (aquilo que o jogo espera que eu cumpra, como objetivo final ou desafio) claro | Concordo totalmente |
| As mecânicas (uso de teclas e comandos para desempenhar ações no jogo) são muito confusas | Discordou parcialmente |
| Entendi como utilizar as funções da tela do fim do dia facilmente | Discordou parcialmente |
| Entendi facilmente como funciona a tela de dados do cliente | Concordo totalmente |
| O que você mais gostou no jogo? | Gostei muito das mecânicas do jogo, é uma maneira bastante eficiente de ensinar sobre educação financeira com o jogo parecendo Papers, Please. |
| O que você menos gostou no jogo? | Não gostei do design do jogo, parece muito com IA, e além disso, algumas regras são confusas, e algumas telas não se encaixam com a arte do jogo. |
| Sentiu dificuldade em alguma parte do jogo? Se sim, qual? | Não. |
| Gostaria de deixar mais algum comentário ou sugestão para o grupo? | Parabéns pelo projeto, foram feitas muitas dinâmicas diferentes em um curto período de tempo, porém as artes poderiam ser mais bem-feitas. |

---

### 👤 Testador 14

| Questão | Resposta |
|--------|----------|
| Concordância | Declaro que entendi os objetivos, riscos e benefícios de minha participação na pesquisa, e que concordo em participar. |
| Qual a sua faixa etária? | 18 - 25 |
| Qual o seu gênero? | Masculino |
| Em qual etapa educacional você se encontra? | Ensino Superior |
| Com qual frequência você joga videogames? | Jogo ao menos uma vez por semana |
| O jogo foi muito frustrante. | Discordou parcialmente |
| O jogo foi muito confuso. | Discordou parcialmente |
| O jogo foi muito irritante. | Discordou totalmente |
| O jogo foi muito entediante. | Discordou totalmente |
| O jogo é muito divertido. | Concordo parcialmente |
| O jogo foi muito intuitivo. | Não concordou nem discordou |
| Achou as regras (informações que determinam o que posso ou não fazer no jogo) confusas | Discordou parcialmente |
| Achou o objetivo (aquilo que o jogo espera que eu cumpra, como objetivo final ou desafio) claro | Discordou parcialmente |
| As mecânicas (uso de teclas e comandos para desempenhar ações no jogo) são muito confusas | Discordou parcialmente |
| Entendi como utilizar as funções da tela do fim do dia facilmente | Concordo totalmente |
| Entendi facilmente como funciona a tela de dados do cliente | Concordo totalmente |
| O que você mais gostou no jogo? | A interação cliente-consultor. |
| O que você menos gostou no jogo? | Nada |
| Sentiu dificuldade em alguma parte do jogo? Se sim, qual? | As instruções. |
| Gostaria de deixar mais algum comentário ou sugestão para o grupo? | Não. |

---
### 5.2.1.3 Análise das respostas e principais conclusões

- A análise dos testes de jogabilidade, tanto internos quanto externos, permitiu identificar padrões consistentes no comportamento dos jogadores, evidenciando pontos fortes e limitações relacionadas à usabilidade, clareza das mecânicas e experiência geral.

- De forma geral, observou-se uma recepção positiva em relação à proposta do jogo e às suas mecânicas principais:
  - Dinâmica de análise e tomada de decisão bem avaliada
  - Interação com o cartão considerada intuitiva
  - Uso do celular como ferramenta de apoio valorizado pelos jogadores
  - Minigames e situações do cotidiano contribuíram para o engajamento e caráter educativo

- Foram identificadas dificuldades recorrentes relacionadas à compreensão das instruções e progressão no jogo:
  - Jogadores não perceberam imediatamente como avançar nos diálogos
  - Falta de clareza sobre ações necessárias em determinadas etapas
  - Interrupções no fluxo de jogo devido à incerteza sobre o que fazer

- A etapa de fim do dia se destacou como principal ponto de dificuldade:
  - Dúvidas sobre o funcionamento da tela
  - Dificuldade em interpretar os elementos disponíveis
  - Incerteza sobre como avançar para o próximo dia
  - Indícios de problemas na organização visual e clareza das interações

- Foram observadas limitações no entendimento das decisões tomadas:
  - Jogadores conseguiam executar ações, mas nem sempre compreendiam os motivos de acerto ou erro
  - Impacto direto na assimilação dos conceitos financeiros propostos

- A interface apresentou pontos de atenção relacionados à usabilidade:
  - Dificuldades na leitura de textos (legibilidade)
  - Problemas na identificação de áreas interativas
  - Navegação pouco clara entre diferentes telas

- Observou-se diferença significativa entre perfis de jogadores:
  - Jogadores experientes se adaptaram mais rapidamente às mecânicas
  - Jogadores com pouca ou nenhuma experiência apresentaram maior dificuldade na compreensão e progressão

- Foram identificados problemas técnicos pontuais:
  - Falhas de funcionamento
  - Comportamentos inesperados em determinadas interações
  - Impacto na fluidez da experiência em alguns casos

- De modo geral, conclui-se que:
  - O jogo possui uma proposta clara e mecânicas engajantes
  - Ainda apresenta limitações na clareza das interações
  - Há dificuldades na compreensão de etapas específicas
  - A experiência de navegação pode ser aprimorada


### 5.2.2 Melhorias

- Com base nos testes de jogabilidade, a equipe realizou ajustes e definiu melhorias futuras com foco em usabilidade, clareza das interações e experiência do jogador.

- Ajustes já implementados:
  - Reformulação da tela de fim do dia:
    - Melhor organização visual
    - Maior clareza dos elementos interativos
    - Melhor compreensão das ações disponíveis
  - Correção da mecânica do calendário:
    - Eliminação de bugs relacionados à progressão de dias
    - Maior estabilidade no fluxo do jogo
  - Revisão do design dos personagens:
    - Redução do uso excessivo de elementos gerados por IA
    - Maior consistência e identidade visual

- Melhorias planejadas:

  - Aumento da intuitividade do jogo:
    - Criação de uma etapa específica para explicar a tela de fim do dia
    - Introdução de instruções mais claras ao longo da experiência (ex: progressão de diálogos e navegação)

  - Aprimoramento do feedback ao jogador:
    - Explicações mais claras sobre acertos e erros
    - Maior conexão entre decisões e conceitos financeiros

  - Expansão de conteúdo:
    - Inclusão de novos minigames na etapa de fim do dia
    - Aumento da variedade de interações

  - Revisão da interface do usuário (UI):
    - Melhorias de legibilidade de textos
    - Ajustes na organização visual
    - Correções de responsividade e alinhamento de elementos

  - Reformulação visual:
    - Atualização de cutscenes
    - Melhoria da tela de resultado do dia
    - Maior consistência estética geral

  - Novas funcionalidades:
    - Implementação de finais alternativos, baseados no desempenho do jogador
    - Criação de um sistema de conquistas para reforçar engajamento e progressão

  - Melhorias sonoras:
    - Revisão da trilha sonora para reduzir repetição
    - Ajuste de volume e qualidade dos efeitos sonoros

  - Sistema de recompensa:
    - Implementação de um cupom do programa Mastercard Surpreenda ao final do jogo
    - Incentivo à conclusão da experiência e conexão com o mundo real

# <a name="c6"></a>6. Conclusões e trabalhos futuros (sprint 5)

*Escreva de que formas a solução do jogo atingiu os objetivos descritos na seção 1 deste documento. Indique pontos fortes e pontos a melhorar de maneira geral.*

*Relacione os pontos de melhorias evidenciados nos testes com plano de ações para serem implementadas no jogo. O grupo não precisa implementá-las, pode deixar registrado aqui o plano para futuros desenvolvimentos.*

*Relacione também quaisquer ideias que o grupo tenha para melhorias futuras*

# <a name="c7"></a>7. Referências (sprint 5)

_Incluir as principais referências de seu projeto, para que seu parceiro possa consultar caso ele se interessar em aprofundar. Um exemplo de referência de livro e de site:_<br>

LUCK, Heloisa. Liderança em gestão escolar. 4. ed. Petrópolis: Vozes, 2010. <br>
SOBRENOME, Nome. Título do livro: subtítulo do livro. Edição. Cidade de publicação: Nome da editora, Ano de publicação. <br>

INTELI. Adalove. Disponível em: https://adalove.inteli.edu.br/feed. Acesso em: 1 out. 2023 <br>
SOBRENOME, Nome. Título do site. Disponível em: link do site. Acesso em: Dia Mês Ano

# <a name="c8"></a>Anexos

*Inclua aqui quaisquer complementos para seu projeto, como diagramas, imagens, tabelas etc. Organize em sub-tópicos utilizando headings menores (use ## ou ### para isso)*
