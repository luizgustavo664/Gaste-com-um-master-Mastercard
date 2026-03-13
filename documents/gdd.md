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

O projeto baseia-se na inclusão e acessibilidade, tentando promover responsabilidade financeira e tomada de decisões conscientes, estimulando o aprendizado por meio da experiência prática. Além disso, valoriza o desenvolvimento contínuo, buscando a melhoria constante do jogo e da experiência do usuário.

NATIONS UNIES – BRASIL. Objetivos de Desenvolvimento Sustentável (ODS). Disponível em: https://brasil.un.org/pt-br/sdgs. Acesso em: 23 fev. 2026.

MASTERCARD. Encontre um cartão. Disponível em: https://www.mastercard.com/br/pt/personal/find-a-card.html. Acesso em: 23 fev. 2026.

### 1.1.4. Proposta de Valor (sprint 4)

*Posicione aqui o canvas de proposta de valor. Descreva os aspectos essenciais para a criação de valor da ideia do produto com o objetivo de ajudar a entender melhor a realidade do cliente e entregar uma solução que está alinhado com o que ele espera.*


### 1.1.5. Descrição da Solução Desenvolvida (sprint 4)

*Descreva brevemente a solução desenvolvida para o parceiro de negócios. Descreva os aspectos essenciais para a criação de valor da ideia do produto com o objetivo de ajudar a entender melhor a realidade do cliente e entregar uma solução que está alinhado com o que ele espera. Observe a seção 2 e verifique que ali é possível trazer mais detalhes, portanto seja objetivo aqui. Atualize esta descrição até a entrega final, conforme desenvolvimento.*

### 1.1.6. Matriz de Riscos (sprint 4)

*Registre na matriz os riscos identificados no projeto, visando avaliar situações que possam representar ameaças e oportunidades, bem como os impactos relevantes sobre o projeto. Apresente os riscos, ressaltando, para cada um, impactos e probabilidades com plano de ação e respostas.*

### 1.1.7. Objetivos, Metas e Indicadores (sprint 4)

*Definição de metas SMART (específicas, mensuráveis, alcançáveis, relevantes e temporais) para seu projeto, com indicadores claros para mensuração*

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

A história do nosso jogo se desenrola inteiramente no ambiente de um banco, onde o jogador assume a mesa de um consultor financeiro. O grande objetivo da narrativa é acompanhar o dia a dia desse profissional, que precisa atender clientes (NPCs) com uma dúvida muito prática: "A compra que eu quero fazer realmente faz sentido para a minha realidade financeira?". A partir disso, o jogador precisa analisar o contexto de vida de cada pessoa e dar a melhor orientação possível.
A progressão da história acontece com o passar dos dias de trabalho. Dependendo da qualidade dos atendimentos e da assertividade das dicas, o consultor tem um bom desempenho e recebe recompensas, como bonificações em dinheiro (moeda do jogo). Esse bônus pode ser usado para a customização do próprio personagem, servindo como um incentivo divertido para manter o jogador engajado e motivado a continuar aprendendo sobre finanças enquanto joga.


## 3.2. Personagens (sprints 2 e 3)

### 3.2.1. Controláveis
O único personagem que o jogador controla ao longo de toda a experiência é o próprio consultor, cujo nome é indefinido e irrelevante, pois o objetivo do nosso jogo é ensinar educação financeira por meio dos casos de outros personagens. Entretanto, temos a intenção de adicionar uma aparência ao personagem futuramente, e esta é a aparência dele até agora:<br>
<img src="./assets/imagenssecao3/personagemNeutro.png">

Desejamos adicionar este personagem, com cabelo cacheado, óculos de grau e terno. A habilidade do personagem não será algo irrealista: desenvolvemos um celular que será peça chave e um guia para o player. Como este jogo não necessita de experiência prévia para ser jogado, o celular terá três aplicativos.

O primeiro será uma espécie de “tutorial para consultores”, explicando brevemente o que cada um dos cartões faz e em quais situações utilizá los. O segundo será o aplicativo em que você explica ao cliente por que ele deveria escolher outra forma de pagamento ou por que essa compra não faz sentido naquele momento. E o terceiro será o seu professor. A cada decisão errada que você tomar, ele vai te notificar e explicar por que essa decisão está errada, mas sem brigas, apenas como um conselho para que você continue se desenvolvendo e aprendendo.



### 3.2.2 Non-Playable Characters (NPCs)

| NPC | Perfil / Conceito | Diálogo | Salário | Saldo | Item Desejado | Valor | Classe Financeira | Mecânica Ensinada | Diferencial de Gameplay | Sprite |
|-----|--------------------|---------|---------|-------|----------------|-------|-------------------|-------------------|--------------------------|---------------|
| Carlos | Consumidor doméstico com renda limitada | "Consultor, me ajude! Comprei uma geladeira nova e preciso saber como parcelar ela, pois no momento não tenho fundos suficientes para pagar agora." | 2500 | 300 | Geladeira Electrolux | 2300 | Baixa renda com compra essencial | Parcelamento e juros | Ensina a controlar parcelas e juros | <img src="./assets/imagenssecao3/personagemDeficiente.png"> |
| Marcos | Consumidor indeciso pós-compra | "Socorro! Fiz o investimento em um fogão novo e não sei se foi uma boa decisão…" | 3000 | 400 | Fogão 4 Bocas | 500 | Renda média com dúvida financeira | Avaliação de decisão | Ensina a julgar compras já feitas |<img src="./assets/imagenssecao3/personagemCego.png"> |
| Jéssica | Mãe responsável com orçamento apertado | "Preciso de ajuda… meus filhos precisam de material escolar e roupas, mas o dinheiro nunca parece suficiente." | 2500 | 600 | Material e roupas | 750 | Renda limitada familiar | Prioridades financeiras | Ensina análise de necessidade vs orçamento | <img src="./assets/imagenssecao3/personagemMulher2.png"> |
| Julia | Profissional estável planejando futuro | "Quero comprar um apartamento, mas tenho medo de me apertar todo mês." | 6000 | 25000 | Apartamento | 300000 | Classe média planejadora | Planejamento longo prazo | Ensina financiamento e comprometimento de renda | <img src="./assets/imagenssecao3/personagemMulher.png"> |
| Roberto | Estagiário iniciante | "Preciso de um tênis novo… mas a grana é curta." | 1500 | 500 | Tênis | 400 | Baixa renda iniciante | Consumo consciente | Ensina custo-benefício e prioridade | <img src="./assets/imagenssecao3/personagemMexicano.png"> |
| Mariana | Consumidora prática e impulsiva | "Quero um smartwatch… mas teria que parcelar. Vale a pena?" | 2800 | 350 | Smartwatch | 1500 | Classe média consumidora | Crédito vs poupança | Ensina riscos do parcelamento | <img src="./assets/imagenssecao3/personagemAndrogena.png"> |
| Dante | Artista freelancer | "Minha banda conseguiu show… mas preciso de um amplificador e posso ficar sem dinheiro." | 1800 (variável) | 700 | Amplificador | 650 | Renda variável | Investimento vs gasto | Ensina reserva financeira e capital de giro | <img src="./assets/imagenssecao3/personagemEmo.png">|

### 3.2.3. Diversidade e Representatividade dos Personagens
<!-- a-->

A construção dos personagens do nosso jogo foi pensada para ser um reflexo fiel do nosso público-alvo: microempreendedores e pessoas de classe média e baixa. Os NPCs trazem para o balcão de atendimento dilemas financeiros reais e muito comuns no dia a dia do brasileiro.
Temos, por exemplo, um cliente que deseja comprar um smartphone parcelado em várias vezes, mas não tem certeza se a dívida realmente vale a pena. Esse e outros casos que aparecem no jogo são um espelho dos desafios que a classe trabalhadora enfrenta com frequência.
O grande impacto que queremos causar com esses personagens é gerar um forte sentimento de identificação. Quando o jogador enxerga no jogo uma situação parecida com a sua própria realidade, ele se conecta muito mais rápido com a história. O resultado disso é que o aprendizado sobre educação financeira acontece de uma forma muito mais leve, natural e sem ser entediante.


## 3.3. Mundo do jogo (sprints 2 e 3)

### 3.3.1. Locações Principais e/ou Mapas (sprints 2 e 3)

Ambiente Geral: O jogo ocorre inteiramente dentro de um escritório, mais especificamente na mesa de trabalho do consultor. O jogador permanece sentado durante toda a experiência enquanto os NPCs aparecem e são substituídos conforme suas necessidades são atendidas.<br>

Estrutura do Espaço: Todo o sistema de interação acontece nos elementos da mesa, fichas de clientes, opções de diálogo e celular de suporte, que funcionam como ferramentas principais de tomada de decisão.<br>

Mapas: O jogo não possui mapas exploráveis, pois a proposta é manter a experiência em um ambiente fixo e estático, focado apenas na análise e nas escolhas do jogador.<br>

Sistema de Fases: O jogo é dividido em dias de trabalho. Cada fase representa um turno completo e termina quando o jogador finaliza todos os atendimentos e recebe um relatório de desempenho com suas recompensas.<br>

Progressão de Ambiente (Futuro): Está planejada a adição de novos escritórios e variações visuais do ambiente para aumentar a sensação de progressão, melhorar a imersão e enriquecer a experiência geral do jogador.



### 3.3.2. Navegação pelo mundo (sprints 2 e 3)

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

<img src="./assets/imagenssecao3/tela-dados-exemplo.png">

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

## 3.5. Gameflow (Diagrama de cenas) (sprint 2) 



<img src="./assets/imagenssecao3/diagramaDeCenas.jpeg">   <!-- Revisado por Luiz Gustavo e Arthur -->
*O Diagrama explicando e detalhando oque foi implementado nessa sprint.

<img src="./assets/imagenssecao3/diagramaDeCenas2.jpeg">
* ##EXTRA Wireframe mostrando o fluxo de decisões do jogador no jogo.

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

<img src="documents/assets/mecanicas-secao3/mec-arraste.png">
  
Celular: O celular é a ferramenta que ajuda o jogador a entender as opções disponíveis e tomar decisões conscientes durante as fases. Sempre que surgir uma situação financeira, o jogador poderá usar o celular para consultar explicações rápidas sobre cada forma de pagamento e seus impactos. Na tela de mecânicas, aparecem as opções de Crédito, Débito, Pré-pago e Juros. Ao tocar em cada botão, o jogador recebe uma explicação clara sobre como aquela opção funciona, quando é mais indicada e quais podem ser suas consequências. O botão Crédito explica sobre compras parceladas e a possibilidade de cobrança de juros. O débito mostra que o valor sai diretamente do saldo disponível. O Pré-pago apresenta a ideia de gastar apenas o valor previamente carregado. Já a opção Juros explica o que acontece quando há atraso ou uso excessivo do crédito.

<img src="documents/assets/mecanicas-secao3/mec-celular.png">
Lupa: O jogador consegue usar a lupa para observar o erro de uma decisão e ter uma observação maior a partir do uso da notificação do celular.

<img src="documents/assets/mecanicas-secao3/mec-lupa.png">
Zoom: O jogador consegue inspecionar os dados do cliente para conferir com maior clareza suas informações e melhor visibilidade.

<img src="documents/assets/mecanicas-secao3/mec-zoom.png">
Escolha de decisão: O jogador consegue aprovar a decisão do cliente como certa ou errada.

<img src="documents/assets/mecanicas-secao3/mec-escolha.png">
Sistema do fim do dia: O jogador consegue ver sua devida pontuação após passar por todos os clientes do dia, sendo visível se ajudou ou não o cliente, quantos foram ajudados e dinheiro ganho.

Clique: O jogador consegue interagir com certos objetos ao clicar na tela.

Apertar espaço para avançar diálogos: Com isso, o jogador pode ler os diálogos com calma e pular quando quiser.


## 3.8. Implementação Matemática de Animação/Movimento (sprint 4)

*Descreva aqui a função que implementa a movimentação/animação de personagens ou elementos gráficos no seu jogo. Sua função deve se basear em alguma formulação matemática (e.g. fórmula de aceleração). A explicação do funcionamento desta função deve conter notação matemática formal de fórmulas/equações. Se necessário, crie subseções para sua descrição.*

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
## Estrutura do código da cutscene 
<!-- Cutscene revisado por Dominique -->
<Img src="./assets/imagenssecao4/tela1.png">

<Img src="./assets/imagenssecao4/tela2.png">

<Img src="./assets/imagenssecao4/tela3.png">

<Img src="./assets/imagenssecao4/tela5.png">

<Img src="./assets/imagenssecao4/tela6.png">

<Img src="./assets/imagenssecao4/cena7.png">

<Img src="./assets/imagenssecao4/cena8.png">

<Img src="./assets/imagenssecao4/cena9.png">

<Img src="./assets/imagenssecao4/cena10.png">

<Img src="./assets/imagenssecao4/cena11.png">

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

## 4.4. Desenvolvimento final do MVP (sprint 4)

*Descreva e ilustre aqui o desenvolvimento da versão final do jogo, explicando brevemente o que foi entregue em termos de MVP. Utilize prints de tela para ilustrar. Indique as eventuais dificuldades e planos futuros.*

## 4.5. Revisão do MVP (sprint 5)

*Descreva e ilustre aqui o desenvolvimento dos refinamentos e revisões da versão final do jogo, explicando brevemente o que foi entregue em termos de MVP. Utilize prints de tela para ilustrar.*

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
8 | Posicionar na tela geral das mecânicas | Testar se o botão de aprovação está funcional | Caso esteja, o "guia" deveria simular um cliente para o usuário com um problem como se fosse de um cliente
9 | Caso seja a decisão correta, aparecerá uma janela pop up com as opções do porquê da escolha. Caso seja errada, aparecer uma mensagem do cliente dando um feedback e um botão de tentar novamente
10 | Tela posicionada na parte onde o usuário explica o porquê da sua escolha | Ver se quando ele escolhe a explicação certa um botão de voltar ao início aparece | Assim que clicar no botão, deve levar a tela “jogo em desenvolvimento”

## 5.2. Testes de jogabilidade (playtests) (sprint 5)

### 5.2.1 Registros de testes

*Descreva nesta seção as sessões de teste/entrevista com diferentes jogadores. Registre cada teste conforme o template a seguir.*

Nome | João Jonas (use nomes fictícios)
--- | ---
Já possuía experiência prévia com games? | sim, é um jogador casual
Conseguiu iniciar o jogo? | sim
Entendeu as regras e mecânicas do jogo? | entendeu as regras, mas sobre as mecânicas, apenas as essenciais, não explorou os comandos complexos
Conseguiu progredir no jogo? | sim, sem dificuldades  
Apresentou dificuldades? | Não, conseguiu jogar com facilidade e afirmou ser fácil
Que nota deu ao jogo? | 9.0
O que gostou no jogo? | Gostou  de como o jogo vai ficando mais difícil ao longo do tempo sem deixar de ser divertido
O que poderia melhorar no jogo? | A responsividade do personagem aos controles, disse que havia um pouco de atraso desde o momento do comando até a resposta do personagem

### 5.2.2 Melhorias

*Descreva nesta seção um plano de melhorias sobre o jogo, com base nos resultados dos testes de jogabilidade*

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
