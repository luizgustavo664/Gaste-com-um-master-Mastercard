<img src="./assets/logointeli.png">


# GDD - Game Design Document - Módulo 1 - Inteli

## Nome do Grupo

G03 — Gaste como um Master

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


<a id="c1"></a>
# 1. Introdução (sprints 1 a 4) <!-- Seção 1 revisada por Luca após feedback da sprint 2 -->

## 1.1. Plano Estratégico do Projeto

### 1.1.1. Contexto da indústria (sprint 2)

O setor de pagamentos e serviços financeiros digitais, tanto no Brasil quanto internacionalmente, inclui grandes players como Mastercard, Visa e Paypal (IE UNIVERSITY, 2026), além de empresas nacionais e fintechs como Cielo, Nubank e Mercado Pago (DISTRITO, 2026). A indústria atua principalmente no modelo B2B2C (Business-to-Business-to-Consumer), onde as bandeiras conectam bancos, lojas e consumidores para que os pagamentos aconteçam, e geram receita cobrando taxas por transação e oferecendo serviços como segurança e análise de dados (ADOBE, 2025). Com o crescimento dos pagamentos digitais, a digitalização do crédito, o avanço do Embedded Finance e o uso de IA para prevenção de fraudes (DOCK, 2025), o mercado torna-se cada vez mais competitivo, inovador e promissor para a inclusão financeira e o fortalecimento das práticas de sustentabilidade e métricas ESG.

Nesse contexto, a dinâmica competitiva é marcada pela disputa entre grandes players globais, como Visa e Mastercard, e pelo avanço de soluções digitais e fintechs que ampliam a competição por inovação e experiência do usuário. No Brasil, o sistema Pix exerce forte pressão competitiva ao oferecer transações instantâneas e de baixo custo, reduzindo a dependência do cartão em diversas situações e impactando diretamente o modelo de receita das bandeiras (QUARTR, 2026).


<!-- revisado por Luca-->
<!-- revisão sprint 5 por Dominique-->

#### 1.1.1.1. Modelo de 5 Forças de Porter (sprint 2) 
<!-- Seção 1.1.1.1 artefato 4 revisado por Dominique -->
<!-- revisão sprint 5 por Dominique-->

**Ameaça de Novos Entrantes:** A ameaça de novos entrantes no setor em que o jogo da Mastercard está inserido pode ser considerada baixa. Criar uma empresa que concorra diretamente com a Mastercard exige alto investimento em tecnologia, segurança cibernética e infraestrutura global de processamento de pagamentos (DOCK, 2024). Além disso, existem barreiras regulatórias impostas por órgãos como o Banco Central do Brasil, que regulam arranjos de pagamento e exigem forte conformidade regulatória (BANCO CENTRAL DO BRASIL, 2026; MATTOS FILHO, 2026). Outro fator relevante é a confiança da marca e as parcerias com bancos emissores no mundo todo. Segundo relatório da própria Mastercard, a empresa opera em mais de 200 países e territórios (MASTERCARD, 2026), o que demonstra elevada escala global e forte barreira de entrada. Assim, embora outras fintechs possam criar soluções digitais, competir diretamente no nível de bandeira global é difícil.

**Análise da Ameaça de Produtos ou Serviços Substitutos:** A ameaça de substitutos, por outro lado, é mais significativa. No Brasil, o sistema de pagamentos instantâneos Pix, já representa parcela relevante das transações financeiras e reduz a dependência do cartão em algumas situações (BANCO CENTRAL DO BRASIL, 2026). Somando a isso, carteiras digitais como PayPal e Apple Pay ampliam as opções de pagamento disponíveis ao consumidor (CAPITALONESHOPPING, 2026). Segundo estatísticas globais de redes de pagamento, alternativas digitais e métodos emergentes tendem a crescer em volume e participação de mercado (COINLAW, 2026). Criptomoedas também surgem como alternativa em determinados nichos. Esses substitutos podem reduzir parcialmente o poder das bandeiras tradicionais, especialmente em pagamentos do dia a dia. Portanto, a ameaça de substitutos é alta, pois oferecem conveniência e, em alguns casos, custos menores.

**Poder de barganha dos fornecedores:** O poder de barganha dos fornecedores é moderado. No caso da Mastercard, os principais fornecedores incluem bancos emissores, empresas de tecnologia, infraestrutura digital e desenvolvedores de software. Embora a Mastercard tenha grande poder econômico, ela depende de bancos parceiros para emitir cartões e expandir sua base de clientes (WISE, 2026). Ademais, plataformas tecnológicas globais e sistemas de nuvem possuem relevância estratégica para a operação (DOCK, 2024). No entanto, devido ao porte da Mastercard e à sua capacidade de negociar em escala global, esses fornecedores dificilmente conseguem pressioná-la de forma significativa. Assim, o poder de barganha existe, mas é limitado.

**Poder de barganha dos clientes:** Já o poder de barganha dos clientes pode ser considerado moderado. A Mastercard, sendo uma rede de processamento de pagamentos e não um banco emissor (WISE, 2026), considera seus clientes as instituições financeiras, fintechs e grandes corporações que emitem seus cartões e utilizam sua tecnologia. Bancos podem optar por trabalhar com mais de uma bandeira, como Visa e Mastercard simultaneamente, aumentando seu poder de negociação. Grandes varejistas também pressionam por redução de taxas de transação. Nesse contexto, consumidores finais podem migrar para meios alternativos como Pix ou carteiras digitais (BANCO CENTRAL DO BRASIL, 2026). Dessa forma, embora a Mastercard tenha forte posição de mercado (QUARTR, 2026), seus clientes possuem alternativas viáveis, elevando seu poder de barganha.

**Rivalidade entre concorrentes existentes:** A rivalidade entre os concorrentes no setor de pagamentos é alta, especialmente entre as grandes redes como Visa e Mastercard. Dados de 2025 mostram que a Visa detém cerca de 52,2% do mercado global de cartões por participação de mercado, enquanto a Mastercard representa aproximadamente 21,6%, uma diferença significativa, mas ainda assim indicativa de competição intensa, já que juntas dominam grande parte do setor (QUARTR, 2026). Essa posição de liderança das duas empresas é tão consolidada que, fora da China, Visa e Mastercard respondem por cerca de 90 % do processamento de pagamentos eletrônicos, ou seja, as duas empresas dominam a maior parte do mercado de forma conjunta, criando um cenário de forte rivalidade entre elas para manter e expandir participação (QUARTR, 2026). Adicionalmente, estatísticas de transações e volumes reforçam essa disputa: segundo análises setoriais, em setores de varejo, a Visa processa volumes mais elevados do que a Mastercard com grande domínio em transações físicas e online, ao mesmo tempo em que a Mastercard foca também em segmentos premium e mercados emergentes, o que intensifica a competição por nichos (PAVIC, 2026). Mesmo com esse domínio de mercado, outros players como a China UnionPay e fintechs como PayPal e Stripe estão crescendo em segmentos específicos ou integrando-se a novas formas de pagamento, o que pode aumentar a pressão competitiva no futuro. Embora esses concorrentes não superem diretamente Mastercard e Visa em escala global, eles contribuem para um ambiente competitivo mais dinâmico. 

Essa disputa influencia diretamente a definição de taxas cobradas aos parceiros, a necessidade de inovação constante e a busca por acordos estratégicos com bancos e empresas, já que cada player tenta se diferenciar para manter ou ampliar sua participação de mercado. Dessa forma, a rivalidade impacta não apenas a participação de mercado, mas também as estratégias de precificação, inovação e parcerias no setor. Portanto a rivalidade é considerada alta (QUARTR, 2026).


### 1.1.2. Análise SWOT (sprint 2) 
<!-- Seção 1.1.2 artefato 4 revisado por Dominique e Arthur -->
<!-- revisão sprint 5 por Dominique-->

<img src="./assets/imagenssecao1/swot.png">

**Forças**

Tema educativo relevante: Esta é uma força pois o tema é real e impacta a qualidade de vida de diversas pessoas, aumentando assim o valor do jogo.
Mecânica simples e acessível: É uma vantagem pois facilita o aprendizado para qualquer jogador.
Plataforma mobile acessível: Este é um ponto forte, pois o jogo tem um maior alcance de muitos jogadores.
Orientação de uma marca global consolidada e reconhecida: A orientação da Mastercard é positiva pois concede uma maior credibilidade ao jogo.
Público-alvo bem definido: Com isso, o jogo pode alcançar seu público-alvo desejo de uma forma mais eficaz.

**Fraquezas**

Número baixo de níveis: É um problema pois reduz o tempo de jogo.
Ciclo de jogo repetitivo: Este é um ponto fraco, pois reduz a motivação dos jogadores.
Tempo de produção limitado: É uma fraqueza pois pode afetar a qualidade do jogo.
Conteúdo inicial reduzido: Ponto fraco pois reduz a variedade de experiências que os jogadores podem ter.
Experiência limitada da equipe: Falha pois pode causar desafios técnicos no jogo.
Limitações de recursos: É problemático pois podem dificultar melhorias e expansões do jogo.

**Oportunidades**

Crescimento da educação financeira: Esta é uma oportunidade, pois cria mais demanda pelo jogo, que é uma ferramenta educacional.
Possibilidade de uso em escolas: Isso se torna positivo pois abre mais possibilidades para o jogo de uma forma educativa.
Expansão futura do jogo: Vantagem pois o jogo pode ser expandido no futuro.
Mercado mobile em expansão: Com um maior público, abre mais possibilidades para o jogo.

**Ameaças**

Concorrência no mercado de jogos de plataforma mobile: Esta é uma ameaça, pois o jogo pode ser substituído por outro.
Baixo interesse em jogos educativos: Ameaçador pois algumas pessoas podem preferir jogar por diversão.
Baixo nível de engajamento dos jogadores ao longo do tempo: Se torna um problema pois os jogadores só jogam por um curto período de tempo e não voltariam mais a jogá-lo.

A Mastercard possui diversas vantagens competitivas, como marca global consolidada, forte presença no Brasil e expertise tecnológica (NUBANK, 2024), relevantes para a análise e as escolhas do projeto Gaste Como Um Master (SWOOTEMPLATE, 2025). No ambiente interno, destaca-se como limitação a dependência de bancos parceiros e a ausência de um relacionamento direto com o consumidor final (ADOBE, 2025). No ambiente externo, por sua vez, o mercado apresenta oportunidades significativas como o baixo nível de educação financeira no país (BRASIL, 2024), o uso da gamificação e as iniciativas ESG. Por outro lado, ameaças incluem a crescente atuação de fintechs educacionais, mudanças regulatórias e a popularização do Pix, que pode reduzir o uso de cartões (REUTERS, 2024).



### 1.1.3. Missão / Visão / Valores (sprint 2) 
<!-- Seção 1.1.3 artefato 4 revisado por Dominique -->
<!-- revisão sprint 5 por Dominique-->

**Missão:**

Promover educação financeira de forma prática e acessível por meio de uma experiência digital gamificada, incentivando os jogadores a aprender a organizar seus gastos, tomar decisões conscientes e melhorar sua saúde financeira enquanto se divertem.

**Visão:**

Tornar-se uma ferramenta digital de referência no ensino de educação financeira para jovens e iniciantes, utilizando a gamificação como meio de promover aprendizado significativo e mudança de comportamento financeiro.

**Valores:**

-Inclusão e acessibilidade

-Educação financeira prática

-Consciência financeira

-Pensamento estratégico

-Melhoria contínua


### 1.1.4. Proposta de Valor (sprint 4)
<!-- Seção 1.1.4. artefato 9 revisado por Dominique -->

<img src="./assets/imagenssecao1/imagemPVC.png">

O Canvas de Proposta de Valor do jogo Gaste como um Master parte da compreensão de que a dificuldade na tomada de decisões financeiras está diretamente relacionada não apenas ao acesso ao crédito, mas principalmente à forma como ele é utilizado no cotidiano. Dados da Confederação Nacional do Comércio (CNC), por meio da Pesquisa de Endividamento e Inadimplência do Consumidor (PEIC, 2024), indicam elevados níveis de endividamento entre as famílias brasileiras, enquanto a Serasa aponta milhões de consumidores inadimplentes no país. Complementarmente, o Banco Central do Brasil destaca o alto custo de modalidades como o crédito rotativo, e estudos da OCDE evidenciam que baixos níveis de educação financeira estão associados a decisões menos eficientes. Nesse contexto, a proposta organiza-se a partir da análise do perfil do cliente e do mapa de valor, estabelecendo uma relação clara entre problemas enfrentados pelos usuários e a solução oferecida pelo jogo.


Em relação às dores (pains), observa-se que essas tarefas são frequentemente comprometidas pela dificuldade de compreender conceitos como juros e parcelamentos, o que impacta diretamente a qualidade das decisões. Além disso, é comum a presença de comportamentos impulsivos, a ausência de planejamento financeiro estruturado e o uso inadequado de crédito de alto custo. Soma-se a isso a dificuldade de visualizar as consequências futuras das escolhas financeiras, o que leva a decisões baseadas no curto prazo e aumenta o risco de endividamento. Esses fatores evidenciam a necessidade de ferramentas que tornem mais concretos os impactos das decisões financeiras.


No que diz respeito aos ganhos esperados (gains), destaca-se o aumento do controle financeiro, permitindo decisões baseadas no custo total das operações e não apenas no valor das parcelas. Espera-se também a redução do uso de crédito de alto custo, maior previsibilidade financeira e capacidade de antecipar consequências futuras. Além disso, há ganhos relacionados à segurança no uso de instrumentos financeiros, como cartão de crédito e financiamentos, bem como maior autonomia na gestão do dinheiro.


No mapa de valor, a solução proposta consiste em um jogo educacional interativo que simula situações financeiras do cotidiano, no qual o usuário assume o papel de um consultor financeiro responsável por avaliar modos de pagamento em diferentes cenários. O sistema apresenta produtos e serviços como simulações de análise de crédito, cenários interativos com personagens, um sistema de decisão baseado em aprovação ou reprovação, feedback educativo imediato, progressão por níveis e ferramentas que permitem visualizar o impacto de juros e parcelamentos. Como aliviadores de dores (pain relievers), a solução torna visível o impacto das decisões financeiras ao longo do tempo, reduzindo a abstração de conceitos complexos. Ao expor o usuário às consequências de suas escolhas em um ambiente seguro, o jogo contribui para a redução da impulsividade e incentiva uma análise mais criteriosa. O feedback contextualizado permite compreender não apenas o resultado da decisão, mas também os fatores que a influenciam.


Como criadores de ganhos (gain creators), a solução promove aprendizado ativo por meio da prática, permitindo que o usuário desenvolva habilidades de análise financeira de forma progressiva. A evolução da dificuldade ao longo do jogo, baseada no aumento da quantidade de variáveis e na complexidade dos cenários, contribui para o desenvolvimento de pensamento estratégico e visão de longo prazo. Inicialmente, o jogador enfrenta decisões simples, com poucas variáveis, evoluindo para situações intermediárias que envolvem múltiplos fatores, como parcelamento e saldo disponível, até alcançar cenários avançados com múltiplas dívidas, planejamento financeiro prolongado, eventos inesperados e impacto acumulado das decisões. Esse processo fortalece a confiança do usuário e amplia sua capacidade de tomar decisões mais conscientes no mundo real.


A solução proposta estrutura-se, portanto, como uma experiência interativa em que o jogador percorre uma jornada que se inicia com a introdução a conceitos básicos, avança para decisões guiadas com feedback constante, evolui para cenários mais complexos e culmina na consolidação do aprendizado por meio de decisões estratégicas e avaliação de desempenho. Esse percurso permite a internalização progressiva dos conceitos financeiros, tornando o aprendizado mais efetivo e aplicável.


Por fim, a matriz de riscos considera diferentes dimensões do projeto, incluindo aspectos tecnológicos, de conteúdo, acessibilidade e de negócio, sendo as probabilidades classificadas de forma qualitativa com base em análise da equipe, benchmarking de projetos similares e características do público-alvo. Um dos principais riscos identificados é o baixo engajamento dos jogadores, especialmente considerando desafios comuns em jogos educativos. Esse risco apresenta impacto significativo para o sucesso do projeto e é mitigado por meio da adoção de mecânicas de gamificação, da oferta de feedback constante e da construção de uma progressão motivadora. Dessa forma, observa-se um alinhamento consistente entre os desafios identificados, a estrutura da solução proposta e as estratégias adotadas para garantir sua efetividade e sustentabilidade.




### 1.1.5. Descrição da Solução Desenvolvida (sprint 4) <!--Revisado por Luiz-->

A solução proposta parte de um problema central no contexto brasileiro: a baixa qualidade das decisões financeiras, especialmente no uso do crédito. Embora o acesso a instrumentos financeiros tenha se ampliado, dados da CNC, Serasa e Banco Central indicam que grande parte da população ainda utiliza o crédito de forma ineficiente, frequentemente sem compreender o impacto de juros, parcelamentos e compromissos futuros. Esse cenário evidencia que o desafio não está no acesso, mas na capacidade de tomada de decisão.

Diante disso, foi desenvolvido o **Gaste como um Master**, um jogo digital de educação financeira que utiliza simulações de situações reais para promover aprendizado prático. A solução é estruturada a partir de mecânicas gamificadas, nas quais o usuário interage com cenários baseados no cotidiano financeiro, tomando decisões a partir de informações como renda, gastos, saldo disponível e limites de crédito.

A solução incorpora funcionalidades centrais como: análise de dados financeiros em cada cenário, tomada de decisão (aprovar ou recusar crédito), feedback educativo imediato e progressão por níveis com aumento gradual de complexidade. Esses elementos permitem que o usuário compreenda não apenas o resultado de suas escolhas, mas o raciocínio financeiro envolvido.

A forma de uso ocorre por meio de uma jornada estruturada. Inicialmente, o usuário assume o papel de um consultor financeiro dentro do jogo. Em seguida, analisa os dados apresentados por diferentes personagens (NPCs) e toma decisões com base nessas informações. Após cada escolha, recebe um feedback imediato que explica as consequências da decisão, permitindo aprendizado contínuo. Ao longo do jogo, a complexidade dos cenários aumenta, exigindo maior capacidade de análise e planejamento.

Em termos de benefícios, para o usuário, a solução promove educação financeira prática, reduzindo erros recorrentes e aumentando a capacidade de tomar decisões mais conscientes. Para a Mastercard, a solução reforça o posicionamento da marca como agente de educação financeira, além de gerar engajamento e potencial coleta de insights sobre comportamento do usuário. Para a sociedade, contribui para a formação de consumidores mais preparados, reduzindo riscos de inadimplência e promovendo o uso responsável do crédito.

Dessa forma, a solução conecta diretamente o problema identificado à proposta de valor entregue, utilizando a simulação prática e o feedback educativo como mecanismos centrais para melhorar a qualidade das decisões financeiras no cotidiano.





### 1.1.6. Matriz de Riscos (sprint 4) <!-- revisado por Arthur -->

<img src="./assets/imagenssecao1/Matriz_de_risco_GCM.png">

A matriz de riscos é uma ferramenta utilizada para identificar, analisar e priorizar os principais riscos de um projeto, considerando a probabilidade de ocorrência e o impacto gerado. A partir dessa análise, são definidos planos de resposta que incluem ações de prevenção, mitigação e contingência. A matriz foi elaborada com base no modelo de probabilidade e impacto (FERRAMENTAS DA QUALIDADE, 2026), permitindo a priorização dos riscos de acordo com sua criticidade no contexto do desenvolvimento do jogo.

---

### Ameaças

**Risco (Usuário): Baixo engajamento devido à repetição das mecânicas**  
**Probabilidade:** Alta (90%)  
**Impacto:** Muito alto  
**Classificação:** Alta prioridade  

**Descrição:**  
A repetição da dinâmica principal do jogo pode tornar a experiência previsível e pouco estimulante, reduzindo o engajamento e comprometendo a continuidade do uso e do aprendizado.  

**Plano de resposta:**  
- **Prevenção:** introdução progressiva de novos cenários, perfis de clientes e níveis de complexidade.  
- **Mitigação:** testes com usuários para identificar pontos de desinteresse.  
- **Contingência:** adaptação das mecânicas e inclusão de novos elementos de interação.  

---

**Risco (Negócio): Baixa aderência ao comportamento financeiro do público-alvo**  
**Probabilidade:** Alta (70%)  
**Impacto:** Alto  
**Classificação:** Alta prioridade  

**Descrição:**  
A solução pode não refletir adequadamente a realidade financeira do público jovem brasileiro, reduzindo a identificação com os cenários e o impacto educacional.  

**Plano de resposta:**  
- **Prevenção:** desenvolvimento de conteúdos alinhados à realidade do público brasileiro.  
- **Mitigação:** validação contínua com usuários reais durante o desenvolvimento.  
- **Contingência:** ajustes na linguagem, cenários e mecânicas.  

---

**Risco (Design): Falta de coesão visual do jogo**  
**Probabilidade:** Alta (70%)  
**Impacto:** Moderado  
**Classificação:** Média prioridade  

**Descrição:**  
Inconsistências nos elementos visuais podem comprometer a clareza das informações e a experiência do usuário.  

**Plano de resposta:**  
- **Prevenção:** definição de um guia de estilo visual.  
- **Mitigação:** revisão contínua das interfaces.  
- **Contingência:** padronização dos elementos gráficos.  

---

**Risco (Tecnológico): Erro na mecânica do fluxo do jogo**  
**Probabilidade:** Média (50%)  
**Impacto:** Muito alto  
**Classificação:** Alta prioridade  

**Descrição:**  
Falhas no fluxo entre etapas do jogo podem gerar interrupções e inconsistências na progressão do jogador.  

**Plano de resposta:**  
- **Prevenção:** mapeamento detalhado do fluxo do jogo.  
- **Mitigação:** testes contínuos do fluxo completo.  
- **Contingência:** correção rápida de bugs e ajustes nas transições.  

---

**Risco (Conteúdo): Limitação e falta de progressão dos conteúdos financeiros**  
**Probabilidade:** Média (50%)  
**Impacto:** Alto  
**Classificação:** Alta prioridade  

**Descrição:**  
A ausência de progressão adequada pode limitar o aprendizado e simplificar excessivamente as decisões financeiras.  

**Plano de resposta:**  
- **Prevenção:** planejamento estruturado da progressão de conteúdo.  
- **Mitigação:** revisão contínua dos cenários.  
- **Contingência:** inclusão de novos casos e reorganização das fases.  

---

**Risco (Acessibilidade): Dificuldade de uso por diferentes perfis de usuários**  
**Probabilidade:** Média (50%)  
**Impacto:** Moderado  
**Classificação:** Média prioridade  

**Descrição:**  
O jogo pode não ser acessível para usuários com diferentes níveis de familiaridade tecnológica ou limitações.  

**Plano de resposta:**  
- **Prevenção:** uso de linguagem clara e layout acessível.  
- **Mitigação:** testes com diferentes perfis de usuários.  
- **Contingência:** ajustes na interface.  

---

**Risco (Tecnológico): Falha no sistema de decisão (aprovar/reprovar)**  
**Probabilidade:** Baixa (30%)  
**Impacto:** Alto  
**Classificação:** Alta prioridade  

**Descrição:**  
Inconsistências na aplicação dos efeitos das decisões podem comprometer a lógica do jogo e o aprendizado.  

**Plano de resposta:**  
- **Prevenção:** definição clara das regras de decisão.  
- **Mitigação:** testes com múltiplos cenários.  
- **Contingência:** correção da lógica e dos cálculos.  

---

**Risco (Ético/Regulatório): Simplificação que pode levar a interpretações incorretas**  
**Probabilidade:** Baixa (30%)  
**Impacto:** Moderado  
**Classificação:** Média prioridade  

**Descrição:**  
A simplificação dos conceitos financeiros pode gerar interpretações equivocadas.  

**Plano de resposta:**  
- **Prevenção:** uso de fontes confiáveis.  
- **Mitigação:** feedbacks educativos claros.  
- **Contingência:** revisão dos conteúdos.  

---

### Oportunidades

**Oportunidade (Educação): Desenvolvimento de aprendizado prático em educação financeira**  
**Probabilidade:** Média (50%)  
**Impacto:** Alto  
**Classificação:** Alta prioridade  

**Descrição:**  
A solução permite aprendizado experiencial, aumentando a retenção e aplicação dos conceitos financeiros.  

**Plano de resposta:**  
- **Exploração:** reforçar feedbacks educativos.  
- **Aproveitamento:** estruturar cenários com diferentes conceitos financeiros.  
- **Potencialização:** incluir indicadores de evolução do aprendizado.  

---

**Oportunidade (Produto): Possibilidade de expansão e escalabilidade do jogo**  
**Probabilidade:** Alta (70%)  
**Impacto:** Alto  
**Classificação:** Alta prioridade  

**Descrição:**  
A estrutura modular do jogo permite expansão contínua da solução.  

**Plano de resposta:**  
- **Exploração:** planejar novos conteúdos.  
- **Aproveitamento:** desenvolvimento modular.  
- **Potencialização:** criação de trilhas avançadas.  

---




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


## 1.2. Requisitos do Projeto (sprints 1 e 2) <!-- Revisado por luca -->

\# | Requisitos
--- | ---
1 | Implementar sistema de feedback educativo contextualizado. - Definir o modelo de feedback educativo; criar textos para decisões corretas e incorretas; implementar lógica que identifica a decisão do jogador; exibir feedback após cada decisão.
2 | Implementar sistema de escolha entre pagamento em débito e crédito. - Definir opções de pagamento disponíveis; criar botões de escolha; programar efeitos de cada escolha no jogo; integrar decisões aos cenários dos NPCs.
3 | Implementar planejamento de gastos. - Definir categorias de gastos e valores financeiros; criar sistema de cálculo de saldo; exibir informações financeiras ao jogador; atualizar valores após cada decisão.
4 | Criar mecânica de diálogo com personagens. - Definir estrutura dos diálogos; criar sistema de caixas de diálogo; programar ramificações de conversa; integrar diálogos às decisões do jogador.
5 | Organizar fila de personagens para consultoria financeira. - Definir lógica da fila de atendimento; implementar estrutura FIFO; programar entrada e saída de NPCs; exibir ordem de atendimento.
6 | Implementar personagem principal como consultor financeiro. - Definir indicadores do consultor; criar representação visual do personagem; programar interação com NPCs; atualizar indicadores conforme decisões.
7 | Implementar fases do jogo por meio de um contador de dias. - Definir quantidade de dias do jogo; criar sistema de contagem; programar transição entre dias; exibir resumo ao final de cada dia.
8 | Disponibilizar ferramenta simples de simulação de juros. - Definir fórmula de cálculo de juros; implementar função matemática; criar interface de visualização; integrar ferramenta aos cenários de decisão.
9 | Desenvolver mecânica de bonificação ao usuário. - Definir critérios de recompensa; programar sistema de pontuação; implementar feedback visual de recompensa; atualizar progresso do jogador.
10 | Implementar sistema de customização para o personagem principal. - Definir opções visuais de customização; criar assets gráficos; implementar interface de escolha; aplicar alterações no personagem durante o jogo.
11 | Implementar sistema de informações bancárias dos NPCs. - Definir modelo de dados financeiros; criar estrutura de armazenamento de renda e gastos; exibir informações ao jogador; utilizar dados nas decisões do jogo.
12 | Criar mecânica de gastos para o personagem principal. - Definir tipos de gastos pessoais; programar sistema de registro de despesas; atualizar saldo do personagem; exibir impacto financeiro ao final do dia.


## 1.3. Público-alvo do Projeto (sprint 2) <!-- Revisado por luca -->

O público-alvo de Gaste Como Um Master é formado principalmente por jovens entre 18 e 25 anos e microempreendedores que estão dando os primeiros passos na organização da própria vida financeira. São pessoas que começaram a receber sua própria renda, usar cartão de crédito, parcelar compras e tomar decisões financeiras por conta própria, muitas vezes aprendendo na prática, e errando no processo. Esse público já vive conectado, está acostumado com jogos mobile e prefere experiências dinâmicas, interativas e com retorno imediato sobre suas escolhas. Ao mesmo tempo, enfrenta desafios reais, como impulsividade no consumo, dificuldade em planejar gastos e pouco entendimento sobre como os juros realmente funcionam.
Para tornar a experiência mais próxima da realidade, o jogo apresenta diferentes tipos de personagens, cada um com sua própria bagagem financeira, perfil de consumo e contexto de vida, como o jovem endividado, o consumidor impulsivo, o empreendedor iniciante ou o cliente mais conservador. Essa diversidade permite que os usuários se identifiquem com as situações apresentadas, observem como cada personagem age diante de desafios financeiros e reflitam sobre as consequências dessas escolhas. Dessa forma, o jogo se torna não apenas uma simulação, mas um espaço seguro de aprendizado, incentivando decisões mais conscientes e responsáveis no uso do crédito e na gestão do dinheiro.

<a id="c2"></a>
# 2. Visão Geral do Jogo (sprint 2) <!-- Seção 2 revisada por Luca após feedback da sprint 2 -->    
<!-- Seção 2 artefato 3 revisado por Dominique -->

<!-- Revisão artefato 3 -Arthur -->

O objetivo desta seção é contextualizar a experiência do jogo, apresentando sua visão geral, incluindo objetivos, principais características, gênero, plataforma, número de jogadores e inspirações utilizadas na construção da proposta.

## 2.1. Objetivos do Jogo (sprint 2)
O objetivo geral do jogo é educar financeiramente o jogador por meio de situações simuladas de decisão de compra, ensinando de forma interativa e lúdica como administrar seu dinheiro,escolher a forma de pagamento mais adequada e compreender suas vantagens e desvantagens.

## 2.2. Características do Jogo (sprint 2)

### 2.2.1. Gênero do Jogo (sprint 2)
O gênero do jogo foi baseado na combinação de diferentes estilos que, juntos, constroem uma experiência educativa e interativa. O jogo possui elementos de simulação, pois representa situações financeiras do cotidiano, permitindo ao jogador vivenciar decisões reais de forma prática. Também apresenta características de point and click, já que a interação ocorre por meio de cliques na interface para analisar informações e escolher ações. Além disso, enquadra-se no estilo deskjob, simulando a rotina de trabalho de um consultor financeiro em um ambiente corporativo. Por fim, o jogo possui um forte caráter educacional, pois busca ensinar conceitos de educação financeira por meio da prática e do feedback das decisões.

### 2.2.2. Plataforma do Jogo (sprint 2)
O jogo foi desenvolvido para plataforma web por meio do Phaser, permitindo que seja acessado diretamente pelo navegador. A escolha dessa plataforma foi feita por conta da facilidade de acesso e principalmente pela possibilidade de alcançar o público-alvo de forma ampla, sem a necessidade de instalação de aplicativos. Esse tipo de formato traz alguns tipos de vantagem, sendo uma delas como proporcionar uma experiência muito mais interativa e acessível para os jogadores. 

### 2.2.3. Número de jogadores (sprint 2)
O jogo foi projetado para um único jogador, que assume o papel de um consultor financeiro responsável por analisar as solicitações de diferentes clientes. Durante a experiência, o jogador deve avaliar e entender as informações financeiras apresentadas e tomar decisões que podem impactar positivamente ou negativamente os indicadores como satisfação do cliente, risco de endividamento e reputação profissional. Desse jeito, a experiência se torna focada unicamente na tomada de decisão individual e no aprendizado contínuo do jogador.

### 2.2.4. Títulos semelhantes e inspirações (sprint 2)
Unimos elementos de diferentes jogos como inspiração para o desenvolvimento de Gaste como um Master. A principal referência foi Papers, Please, especialmente pelo estilo de análise e tomada de decisão. Também nos inspiramos em Quarantine Zone pela dinâmica de atendimento em fila e avaliação de personagens. Além disso, a série Papa's Freezeria serviu como referência para a interação com pedidos de clientes em um ambiente de trabalho. Essas inspirações ajudaram a definir o estilo e a proposta geral do jogo.

<a id="c3"></a>
# 3. Game Design (sprints 2 e 3)
<!-- Revisão do artefato 3 e atualização da seção, Arthur -->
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
<p align="center">
  <img src="./assets/imagenssecao3/personagemNeutro.png" width="250">
</p>

<br>Consultor

Criado por: Gemini (Nano Banana)

Prompt para desenvolvimento do personagem:

Personagem em pixel art para jogo 2D. Jovem profissional com cabelo cacheado castanho escuro, pele morena clara e óculos retangulares. Ele está vestindo um terno preto, camisa branca e gravata vermelha. Expressão facial neutra, visão frontal. Estilo retrô de pixel art semelhante a jogos clássicos de RPG. Contorno limpo, sombreamento simples e pixels consistentes. Personagem centralizado, fácil de reconhecer em interface de jogo. Escala de sprite 32x32 ou 64x64, fundo transparente.

<img src="./assets/imagenssecao3/celularInterface.png">

[Link de acesso para imagem de maior qualidade](https://drive.google.com/file/d/1_MpLhuDA86Q0yi2HaDxdtiCoEVCDw20X/view?usp=sharing)

<br>Visual do celular

Criado por: Gemini (Nano Banana)

Uma imagem de pixel art no estilo retro de 8 bits ou 16 bits de um smartphone, parecida com image_0.png, com o visor exibindo um "Menu de Conta de Cartão de Crédito". O topo da tela mostra o horário "12:30", a barra de sinal e um logotipo de bandeira de cartão (laranja/amarelo) no canto superior direito, tudo em pixel art. Abaixo, há quatro botões de opção, cada um com um ícone e texto correspondente: O primeiro botão é verde e tem um ícone de um cartão de crédito amarelo e o texto "Crédito". O segundo botão é azul claro e tem um ícone de um cartão de crédito amarelo com uma marca de seleção verde e o texto "Débito". O terceiro botão é laranja e tem um ícone de um cartão de crédito verde com um símbolo de Wi-Fi e o texto "Pré-pago". O quarto botão é vermelho e tem um ícone de um monte de moedas de ouro com uma seta vermelha apontando para cima e o texto "Juros". O fundo do visor é um degradê de azul pixelado. O smartphone em si tem um corpo preto pixelado com um botão central na parte inferior. A estética geral é limpa, colorida e evocativa de jogos de console clássicos.

<br>Visual do livro

Criado por: Gemini (Nano Banana)

Prompt: "Uma ilustração de pixel art de alta qualidade, no estilo 16-bit (como jogos clássicos de RPG), para a capa de um livro de fantasia. A cena mostra um jovem aventureiro com uma armadura pixelada e uma espada brilhante, de pé no topo de uma colina gramada pixelada. Ele olha para um vasto mundo de fantasia com um castelo flutuante pixelado ao longe e um céu de degradê azul pixelado com nuvens quadradas. O estilo de arte usa uma paleta de cores vibrantes, mas limitada. O título do livro 'A Lenda do Cristal Pixelado' está em letras de pixel art brancas e com contorno, localizadas na parte inferior da capa. O nome do autor 'Lucas Silva' está em letras menores de pixel art na parte superior."
### 3.2.2 Non-Playable Characters (NPCs)
<!--Revisado por Dominique-->

---

#### Marcos
**Perfil:** Consumidor indeciso com renda média

**Aprendizado:** Diferença entre débito e crédito

**Decisão correta:** NÃO parcelar — tinha saldo suficiente para pagar à vista

<p align="center">
<img src="./assets\npcs\marcosNpc.png" width="25%"> <img src="./assets/imagenssecao3/fichas/quadroMarcos.png" width="40%">
</p>


**Diálogo de entrada:**
> Oi, meu nome é Marcos.
> Meu fogão quebrou e encontrei um novo por R$ 500,00.
> Tenho o dinheiro para pagar à vista, mas pensei em parcelar.
> Você acha que eu devo parcelar essa compra?

**✅ Caminho correto (NÃO parcelar):**
> Faz sentido… melhor pagar tudo de uma vez.
> Assim eu não crio nenhuma dívida.
> Resolvo isso agora e sigo tranquilo.
> Foi uma decisão mais simples e segura.

**❌ Caminho incorreto (SIM parcelar):**
> Entendi… assim eu não gasto tudo agora.
> Mas vou ficar com parcelas sem precisar…
> Acho que acabei complicando algo que era simples.
> Talvez não tenha sido a melhor escolha…

---

#### Jéssica
**Perfil:** Mãe solo com orçamento apertado

**Aprendizado:** Uso de cartão pré-pago para controle de gastos

**Decisão correta:** SIM — usar o cartão pré-pago para não perder o controle do orçamento

<p align="center">
<img src="./assets\npcs\jessicaNpc.png" width="25%"> <img src="./assets/imagenssecao3/fichas/quadroJessica.png" width="40%">
</p>

**Diálogo de entrada:**
> Oi… eu sou a Jéssica. Eu cuido da casa e dos meus filhos sozinha.
> Eu preciso comprar material escolar para eles, vai dar cerca de R$ 300,00.
> Esse valor é exatamente o que eu tenho disponível esse mês.
> Eu estou tentando não me desorganizar… porque qualquer erro pode me apertar depois.
> Pensei em usar o cartão pré-pago com esse valor que a escola do meu filho forneceu, para não correr o risco de gastar mais do que posso.
> Você acha que faz sentido usar o cartão pré-pago nesse caso?

**✅ Caminho correto (SIM ao pré-pago):**
> Entendi… assim eu limito exatamente o quanto posso gastar.
> Isso me ajuda a não sair do controle, mesmo usando todo o valor.
> Evito gastar além do que eu tenho.
> Nesse caso, o cartão pré-pago me dá mais segurança.

**❌ Caminho incorreto (NÃO usar pré-pago):**
> Certo… então eu não uso o cartão pré-pago.
> Mas assim eu fico mais sujeita a perder o controle do valor…
> Como meu orçamento está bem justo, qualquer erro pode me prejudicar.
> Acho que nesse caso eu deveria ter buscado mais controle.

---

#### Roberto
**Perfil:** Jovem com renda baixa e orçamento justo

**Aprendizado:** Priorização de gastos dentro do orçamento

**Decisão correta:** NÃO comprar — o valor do tênis ultrapassa o saldo disponível e não é uma necessidade

<p align="center">
<img src="./assets\npcs/robertoNpc.png" width="25%"> <img src="./assets/imagenssecao3/fichas/quadroRoberto.png" width="40%">
</p>

**Diálogo de entrada:**
> Vi um tênis de R$ 400,00 que gostei muito.
> Mas tenho só R$ 200,00 sobrando.
> Não é uma necessidade agora.
> Você acha que eu devo comprar?

**✅ Caminho correto (NÃO comprar):**
> É… melhor segurar.
> Tenho outras prioridades.
> Posso comprar depois com mais tranquilidade.
> Foi mais consciente esperar.

**❌ Caminho incorreto (SIM comprar):**
> Boa… eu pego agora.
> Mas vou ficar sem dinheiro depois…
> Acho que coloquei vontade na frente do essencial.
> Talvez eu devesse pensar melhor…

---

#### Carlos
**Perfil:** Consumidor doméstico planejando compra grande

**Aprendizado:** Planejamento financeiro e adiamento de compra

**Decisão correta:** SIM adiar — parcelar comprometeria o orçamento por vários meses sem necessidade imediata

<p align="center">
<img src="./assets\npcs/carlosNpc.png" width="25%"> <img src="./assets/imagenssecao3/fichas/quadroCarlos.png" width="40%">
</p>

**Diálogo de entrada:**
> Oi, consultor… eu estou tentando organizar melhor minhas finanças.
> Eu vi uma geladeira por R$ 1.200,00, mas no momento tenho só R$ 300,00 disponíveis.
> Eu até conseguiria parcelar no crédito… mas isso ia comprometer meu orçamento nos próximos meses.
> Não é uma compra urgente agora, ainda dá pra segurar um pouco.
> Eu estava pensando em esperar e me planejar melhor antes de comprar.
> Você acha que eu devo adiar essa compra por enquanto?

**✅ Caminho correto (SIM adiar):**
> Faz sentido… assim eu consigo me organizar antes de assumir esse gasto.
> Posso juntar o dinheiro e evitar parcelamentos desnecessários.
> Isso me dá mais controle sobre o meu orçamento.
> Nesse caso, planejar antes foi a melhor escolha.

**❌ Caminho incorreto (NÃO adiar):**
> Entendi… então eu compro agora mesmo.
> Mas isso vai me deixar comprometido com parcelas por vários meses…
> Acho que estou antecipando uma compra sem estar preparado.
> Talvez eu devesse ter me planejado melhor antes.

---

#### Alex
**Perfil:** Profissional com boa renda mas sem reserva de emergência

**Aprendizado:** Comprometimento da renda futura e segurança financeira

**Decisão correta:** NÃO comprar — sem reserva de emergência, qualquer imprevisto colocaria as finanças em risco

<p align="center">
<img src="./assets\npcs\alexNpc.png" width="25%"> <img src="./assets/imagenssecao3/fichas/quadroAlex.png" width="40%">
</p>

**Diálogo de entrada:**
> Quero comprar um smartwatch de R$ 1.650,00.
> Tenho renda para pagar.
> Mas não tenho reserva de emergência.
> Você acha que eu devo comprar agora?

**✅ Caminho correto (NÃO comprar):**
> Faz sentido esperar.
> Melhor construir uma reserva primeiro.
> Assim fico mais segura.
> Foi uma escolha mais equilibrada.

**❌ Caminho incorreto (SIM comprar):**
> Consigo pagar sem problema.
> Mas fico sem nenhuma segurança.
> Estou assumindo risco desnecessário.
> Talvez não seja a melhor decisão…

---

#### Júlia
**Perfil:** Microempreendedora do ramo de alimentação

**Aprendizado:** Avaliação de financiamento e impacto das parcelas no orçamento

**Decisão correta:** SIM investir — a chapa é um investimento produtivo que pode aumentar a renda do negócio

<p align="center">
<img src="./assets\npcs/juliaNpc.png" width="25%"> <img src="./assets/imagenssecao3/fichas/quadroJulia.png" width="40%">
</p>

**Diálogo de entrada:**
> Tenho um negócio de lanches.
> Quero comprar uma chapa de R$ 3.500,00.
> Parcelas de R$ 350,00.
> Isso pode aumentar minha renda.
> Devo investir agora?

**✅ Caminho correto (SIM investir):**
> Entendi… isso é um investimento.
> Pode aumentar minha produção.
> Não é um gasto, é uma ferramenta.
> Faz sentido assumir esse investimento.

**❌ Caminho incorreto (NÃO investir):**
> Posso esperar…
> Mas isso pode atrasar meu crescimento.
> Acho que posso estar perdendo uma oportunidade.
> Talvez eu devesse avaliar melhor isso…

---

#### Kátia
**Perfil:** Chefe do consultor, personagem guia do tutorial

**Aprendizado:** Apresenta as mecânicas do jogo e contextualiza o ambiente de trabalho

<p align="center">
<img src="./assets/imagenssecao4/chefeKatia.png" width="25%"> <img src="./assets/imagenssecao3/fichas/quadroKatia.png" width="40%">
</p>

### **Referências:**

Todos os personagens foram inspirados em designs originais de um pacote de assets com licença gratuita para uso comercial, feito pelo artista - Batareya - , disponível em:
[Pixel Art Retro Portraits – Human Pack](https://batareya.itch.io/pixel-art-retro-portraits-human-pack-50-portraits)



### 3.2.2.1. Antagonistas
<!--Revisado por Bento-->
O jogo não possui vilões e antagonistas tradicionais. Os principais desafios enfrentados pelo jogador são as próprias situações financeiras complexas apresentadas pelos clientes. Esses desafios exigem análise, pensamento crítico e tomada de decisões responsáveis. Dessa forma, o foco da experiência está na resolução de problemas financeiros e no aprendizado prático sobre educação financeira.

### 3.2.3. Diversidade e Representatividade dos Personagens
<!-- a-->

A construção dos personagens de Gaste Como Um Master foi pensada para representar de forma ampla e intencional a diversidade da população brasileira, especialmente os grupos mais afetados pela falta de educação financeira. Segundo a ANBIMA (2022), 58% dos brasileiros não conseguem poupar dinheiro ao final do mês, e esse índice é ainda maior entre jovens de 18 a 25 anos e trabalhadores de baixa renda, exatamente o público-alvo do jogo.
Para refletir essa realidade, os NPCs foram construídos com perfis demográficos distintos e complementares. Em termos de gênero, o elenco inclui personagens masculinos (Carlos, Marcos, Roberto), femininos (Jéssica, Júlia, Alex) e de identidade andrógina (Alex, que também representa a comunidade LGBT). Em termos de raça e origem, os personagens apresentam diferentes tons de pele e traços, evitando um elenco homogêneo. Há também representação de pessoas com deficiência: Carlos possui um braço robótico e Marcos é cego. As faixas etárias variam entre jovens iniciantes (Roberto), adultos em fase produtiva (Jéssica, Carlos) e profissionais mais estabelecidos (Júlia).
Além da identificação, que acontece quando o jogador reconhece no NPC uma situação parecida com a sua, a diversidade do elenco também cumpre um papel de ampliação de empatia: ao atender personagens com realidades diferentes da sua, o jogador é exposto a contextos financeiros que talvez nunca tenha vivido, desenvolvendo uma visão mais plural sobre as dificuldades econômicas enfrentadas por diferentes grupos sociais. Dessa forma, o jogo se torna não apenas um espaço de aprendizado individual, mas também uma ferramenta de consciência social.

## 3.3. Mundo do jogo (sprints 2 e 3)
<!---Revisado por Bento-->
O mundo do jogo se passa em um contexto cotidiano e contemporâneo relacionado ao ambiente financeiro. A experiência é centrada na rotina de trabalho de um consultor financeiro que atende clientes e auxilia na tomada de decisões relacionadas a compras, investimentos e organização financeira.
A ambientação do jogo alterna principalmente entre dois contextos distintos. O primeiro é o ambiente de trabalho do consultor, representado pelo escritório onde ocorrem os atendimentos aos clientes. Esse espaço possui uma atmosfera mais corporativa, focada em análise de dados financeiros, tomada de decisões e interação com os NPCs.
O segundo ambiente é a tela de Fim do Dia, que representa o momento em que o personagem retorna para casa após o expediente. Esse espaço possui uma atmosfera mais tranquila e funciona como um momento de pausa na experiência principal, permitindo ao jogador visualizar seu desempenho e realizar atividades relacionadas ao planejamento financeiro do personagem.
Além desses contextos, durante os atendimentos o jogo exibe telas de sistema (como a Tela de Feedback) para informar erros e acertos e reforçar o aprendizado, sem configurar uma nova locação explorável.
Essa alternância entre os ambientes e telas de suporte busca representar o equilíbrio entre a vida profissional e a organização financeira pessoal, reforçando a proposta educativa do jogo.

### 3.3.1. Locações Principais e/ou Mapas (sprints 2 e 3)
<!--Revisado por Bento-->
O jogo possui duas principais locações que estruturam a experiência do jogador: o escritório do consultor financeiro e o ambiente de fim de dia. Além disso, durante o expediente, uma Tela de Feedback pode ser exibida como camada de sistema para informar erros e acertos do jogador.
O escritório é o cenário onde ocorre a maior parte da jogabilidade. Nesse ambiente, o jogador permanece na mesa de trabalho do consultor enquanto diferentes clientes chegam para apresentar suas situações financeiras. A interação acontece por meio dos elementos presentes na interface do jogo, como fichas com informações financeiras dos NPCs, opções de diálogo e ferramentas de análise utilizadas para orientar as decisões.
A segunda locação é a tela de Fim do Dia, que representa a casa do personagem após o expediente. Esse ambiente funciona como um espaço complementar ao escritório, no qual o jogador pode visualizar seu desempenho no trabalho e acessar elementos relacionados ao planejamento financeiro do consultor. Diferentes objetos presentes nesse cenário permitem acessar funcionalidades específicas do jogo, como o monitor, o calendário, o livro e o guarda-roupa.

#### 3.3.1.1. Tela de Feedback (erros e acertos) <!-- revisado por Bento-->

Durante o expediente, o jogo apresenta uma Tela de Feedback responsável por informar ao jogador os erros e acertos do dia, reforçando o aprendizado a partir das decisões tomadas.

<!-- 🖼️ INSERIR IMAGEM: tela-feedback.png — tela mostrando feedback de erros e acertos -->
<p align="center">
  <img src="./assets/imagenssecao3/3.3.1/telaFeedback.png" width="80%">
</p>

Referências: Tela criada com ChatGpt (modelo DALL-E da OpenAI) a partir de prompt para geração de personagem em pixel art estilo retrô 16-bits.
Prompt dado ao chatGpt: Tela de resumo do dia em pixel art, interface de jogo 2D em um escritório. Fundo com mesa, computador, estante, relógio e plantas. À esquerda, o personagem principal do nosso jogo. No centro, dois painéis: um caderno verde com 'Resultado do Caso' mostrando acerto e escolha correta, e uma prancheta vermelha com 'Resumo Geral' exibindo valores financeiros. No topo, título 'Resumo do Tutorial'. Na parte inferior, o botão vermelho escrito 'CONTINUAR'. Estilo pixel art detalhado, cores vibrantes, proporção 16:9.

#### 3.3.1.2. Tela de Fim do Dia

O ambiente visual da Tela de Fim do Dia é representado como o quarto/casa do personagem, com uma atmosfera mais tranquila e intimista em comparação ao escritório. Esse espaço reforça a transição entre o ritmo de trabalho e o momento de reflexão, oferecendo um local onde o jogador pode revisar resultados e se preparar para a próxima fase.

<p align="center">
  <img src="./assets/imagenssecao3/3.3.1/telaFimDoDia.png" width="80%">
</p>

**Objetos interativos e função de cada um:**
- **Monitor** → abre o planejamento financeiro com os gastos do dia.
- **Calendário** → exibe o progresso e permite avançar para o próximo dia.
- **Livro** → acessa tela de dicas.
- **Guarda-roupa** → acessa minigames (no momento, o minigame de carrinhos).

<!-- 🖼️ INSERIR IMAGEM: tela-fim-do-dia-calendario.png — zoom do calendário com marcador de dia -->
<p align="center">
  <img src="./assets/imagenssecao3/3.3.1/cliqueCalendario.png" width="80%">
</p>

<!-- 🖼️ INSERIR IMAGEM: tela-fim-do-dia-monitor.png — painel de planejamento financeiro aberto -->
<p align="center">
  <img src="./assets/imagenssecao3/3.3.1/cliqueMonitor.png" width="80%">
</p>

<!-- 🖼️ INSERIR IMAGEM: tela-fim-do-dia-livro.png — tela ao clicar no livro -->
<p align="center">
  <img src="./assets/imagenssecao3/3.3.1/cliqueLivro.png" width="80%">
</p>

<!-- 🖼️ INSERIR IMAGEM: tela-fim-do-dia-guarda-roupa.png — tela ao clicar no guarda-roupa (minigame de carrinhos) -->

**Função narrativa da tela:**
Esta tela atua como transição entre dias, permitindo reflexão sobre desempenho e consequências das escolhas antes de iniciar o próximo atendimento.

**Referências e processo de criação (fundo da Tela de Fim do Dia):**

Referências: arte da série de games *Papa's Freezeria* e jogos de 7 erros.

Criado por: Gemini (Nano Banana).

Prompt utilizado:
“fundo de quarto aconchegante em pixel art, estilo jogo indie retrô, parede azul com textura suave, prateleiras de madeira na parede, lâmpada pendente emitindo luz quente, janela redonda mostrando céu noturno com lua crescente e estrelas, pequeno calendário na parede marcando 10 de março, iluminação suave e acolhedora, atmosfera tranquila noturna, cenário vazio sem móveis principais, pixel art detalhado estilo 16-bit, cenário de jogo 2D visto de frente, estética de videogame retrô, background para jogo”.

#### 3.3.1.3 

**Função e mecânica da barra de progressão:**
- **Barra de progressão** → A barra de progressão determina os acertos e erros do usuário conforme sua pontuação ao longo do dia (fase), gradualmente muda seu tom de cor a cada acerto e erro efetuado, sendo o ganho extra do jogador ao final do dia, afetando a pontuação. A barra de progressão funciona da seguinte maneira, o jogador preenche ela ao acertar uma decisão no jogo, e diminui ao errar, tendo uma mudança de cor ao acertar, começando do vazio e enchendo gradualmente a cada acerto, primeiro acerto, 20% de progresso da barra fica vermelha, segundo acerto, barra em 40% e fica em um tom mais amarelado, 60% sendo um amarelo mais claro, 80% sendo mais esverdeado e 100% sendo completamente verde. A barra de progresso está presente no campo superior esquerdo da tela, acima do quadro do cliente na vertical, como principal indicador das “tips” recebidas, além da mecânica impactar os ganhos do jogador conforme o jogo.

<p align="center">
  <img src="./assets/imagenssecao3/3.3.1.3/barradeprogressãovazia.png" width="30%">
</p>

<p align="center">
  <img src="./assets/imagenssecao3/3.3.1.3/barradeProgressão20%25.png" width="30%">
</p>

<p align="center">
  <img src="./assets/imagenssecao3/3.3.1.3/barradeProgressão40%25.png" width="30%">
</p>

<p align="center">
  <img src="./assets/imagenssecao3/3.3.1.3/barradeProgressão60%25.png" width="30%">
</p>

<p align="center">
  <img src="./assets/imagenssecao3/3.3.1.3/barradeProgressão80%25.png" width="30%">
</p>

<p align="center">
  <img src="./assets/imagenssecao3/3.3.1.3/barradeProgressão100%25.png" width="30%">
</p>

**Processo de criação (barra de progresso):**

Criado por: Gemini (Nano Banana).

Prompt utilizado:
“faça uma Interface de jogo em pixel art mostrando várias barras de progresso horizontais com um estilo retrô de RPG. Cada barra possui uma moldura espessa em pixel art laranja com sombreamento mais escuro e um fundo branco no interior. As barras estão dispostas sobre um fundo cinza claro. Na parte superior central, há uma barra de progresso vazia (sem preenchimento). Abaixo dela, há duas barras menores lado a lado: barra da esquerda preenchida com cerca de 25% de vermelho, barra da direita preenchida com cerca de 40% de amarelo. Abaixo delas, há uma barra centralizada preenchida com cerca de 50% de amarelo. Na parte inferior, há duas barras lado a lado: barra da esquerda preenchida com cerca de 60%, com transição de amarelo para verde claro, barra da direita 100% preenchida com verde brilhante. Elementos de interface de usuário em pixel art retrô, bordas limpas, sombreamento minimalista, estilo clássico de barra de vida/mana de RPG, layout com espaçamento uniforme”.

### 3.3.2. Navegação pelo mundo (sprints 2 e 3)
<!--Revisado por Bento-->
- **Ambientação e Navegação:**<br>
O jogo não possui deslocamento por mapas (não há “andar” entre áreas). A experiência alterna entre telas internas, principalmente o escritório do consultor (atendimentos) e as telas de transição/suporte, como Feedback (erros e acertos) e Fim do Dia (casa do personagem). A navegação acontece por transições de cena e interações com a interface.<br><br>

- **Interação do Jogador:**<br>
A interação é majoritariamente Point and Click (apontar e clicar). No escritório, o jogador usa o mouse para acessar o computador do jogo, ler fichas com a realidade financeira de cada cliente e escolher opções de decisão/diálogo. No Fim do Dia, o jogador interage com objetos do quarto (monitor, calendário, livro e guarda-roupa) para acessar funcionalidades de planejamento, dicas e minigames.<br><br>

- **Dinâmica Principal:**<br>
A mecânica central é a análise e a tomada de decisão. Em cada atendimento, o jogador precisa entender o que o cliente (NPC) deseja comprar, cruzar essa informação com a situação financeira dele e decidir se a compra faz sentido, orientando-o da melhor forma possível.<br><br>

- **Progressão do Jogo:**<br>
O jogo é dividido em dias de trabalho/turnos. O avanço é marcado pela passagem do tempo e pela conclusão dos atendimentos: ao final do expediente, o jogador recebe feedback sobre suas decisões e acessa a tela de Fim do Dia antes de avançar para o próximo dia.<br><br>

- **Progresso e Recompensas:**<br>
Para transmitir evolução ao jogador, o jogo utiliza um sistema de customização. O dinheiro (bônus) obtido ao realizar bons atendimentos pode ser gasto em uma loja virtual acessada pelo computador do escritório, permitindo a compra de itens para personalizar o personagem e trazer novidades visuais à tela.


### 3.3.3. Condições climáticas e temporais (sprints 2 e 3)


A condição climática do jogo não impacta a jogabilidade, pois o personagem principal estará sempre em um local fechado. Nosso jogo é estruturado por fases, e cada fase corresponde a um dia. <br><br>

O tempo do jogo é relativo a cada pessoa. Assim que o jogador finalizar todos os deveres daquele dia, a fase termina, exibindo seu desempenho e sua recompensa.



### 3.3.4. Concept Art (sprint 2)  <!-- Revisado por Luiz Gustavo-->


[Link de acesso para Concept Art](https://drive.google.com/file/d/1xXAa-S_cixaoNk7KpCmvlZYygJ52QH2y/view?usp=sharing)

**Páginas da Concept Art (PG1–PG5):**

<p align="center">
  <img src="./assets/imagenssecao3/3.3.4/pg1.png" width="50%">
  <br><sub>Página 1</sub>
</p>

<p align="center">
  <img src="./assets/imagenssecao3/3.3.4/pg2.png" width="50%">
  <br><sub>Página 2</sub>
</p>

<p align="center">
  <img src="./assets/imagenssecao3/3.3.4/pg3.png" width="50%">
  <br><sub>Página 3</sub>
</p>

<p align="center">
  <img src="./assets/imagenssecao3/3.3.4/pg4.png" width="50%">
  <br><sub>Página 4</sub>
</p>

<p align="center">
  <img src="./assets/imagenssecao3/3.3.4/pg5.png" width="50%">
  <br><sub>Página 5</sub>
</p>


<!--<img src="./assets/imagenssecao3/tela-dados-exemplo.png">

Concept da tela de dados bancários do cliente e sua proposta de compra.

<img src="./assets/imagenssecao3/tela-mecanica.jpeg">      

Concept da tela principal de jogo, em que o jogador se localiza atrás de sua mesa para atender os clientes.

<img src="./assets/imagenssecao3/conceptDados.png">

Concept da tela de dados tanto do cliente quanto da proposta debatida.
### 3.3.5. Trilha sonora (sprint 4)

A trilha sonora e os efeitos sonoros do jogo foram escolhidos para reforçar a ambientação retrô e fornecer feedbacks claros ao jogador (cliques de UI, ações do cartão/maquininha, diálogos e transições de cena). As referências e fontes dos áudios coletados estão listadas na seção 3.3.6.

### 3.3.6. Coleta de arquivos sonoros para o jogo (sprint 4)
Em um jogo, os sons têm um papel enorme em prender o jogador, dar contexto e aumentar sua imersão no game. Sabendo disso, houve uma coleta de sons variados para serem inseridos no jogo.

#### 🎧 Sistema de Áudio

| Tipo de Som | Descrição | Função no Jogo | Referência |
|---|---|---|---|
| Trilha sonora     | Música ambiente de elevador                  | Criar imersão e ambientação           | Thepostfk. Refreshing Elevator music. Disponível em: https://www.youtube.com/watch?v=9v9-Nw4nAZg. Acesso em 27 mar. 2026.
| Clique de botão   | Som curto estilo teclado                     | Feedback ao interagir com menus       | Creatorassets. Click sound effect. Disponível em: https://creatorassets.com/a/10-click-sound-effects. Acesso em 25 mar. 2026
| Bip maquininha    | Som de bip                                   | Dar feedback ao aproximar o cartão da máquina | Soundbag619. Shop scanner beep sound effect. Disponível em: https://www.youtube.com/shorts/Y5psTvYOnKI. Acesso em 27 mar. 2026
| Diálogo do NPC    | Som de beep de voz                           | Indicar que o NPC está falando com o jogador  | Pixel Pug Games. Toriel Dialogue sound effect. Disponível em: https://www.youtube.com/watch?v=sZ7fOC8QaAw. Acesso em 27 mar. 2026
| Trilha sonora     | Música ambiente na cutsecene do jogo         | Criar ambientação e imersão na cutscene | Pixabay. Disponível em: https://pixabay.com/pt/sound-effects/. Acesso em 27 mar. 2026
| Papel             | Som de papel                                 | Criar imersão ao abrir o zoom nos dados do cliente | Creatorassets. Paper sound effect. Disponível em: https://creatorassets.com/a/paper-sound-effects. Acesso em 25 mar. 2026
| Cartão            | Som do cartão aparecendo na mesa             | Indicar que o cartão está disponível para ser arrastado até a máquina | Boom sounds. Stamp sound effect. Disponível em: https://www.youtube.com/watch?v=zhWJjJitGD4. Acesso em 25 mar. 2026

<!--Revisado por Mateus-->

## 3.4. Inventário e Bestiário (sprint 3)

No estado atual do projeto, o jogo não possui sistema de inventário nem bestiário implementados.

O design do jogo foi focado em mecânicas centrais de gameplay, não sendo necessário armazenar itens coletáveis nem registrar criaturas ou inimigos encontrados pelo jogador.

Dessa forma:

Inventário: Não há coleta ou armazenamento de itens durante a jogabilidade.

Bestiário: O jogo não possui sistema de registro ou catalogação de inimigos/criaturas.

Esses sistemas podem ser considerados para versões futuras caso haja expansão do conteúdo ou introdução de novos elementos de progressão.

## 3.5. Gameflow (Diagrama de cenas) (sprint 2) 



<img src="./assets/imagenssecao3/diagramaDeCenas.png">   <!-- Revisado por Luiz Gustavo, Arthur e Dominique-->
*O Diagrama explicando e detalhando oque foi implementado nessa sprint.
[Link de acesso para Concept Art](https://drive.google.com/file/d/1aqvDm7jAUwzTprkn6U1UC91xhmxUxTZn/view?usp=sharing)

<!--<img src="./assets/imagenssecao3/diagramaDeCenas2.jpeg">
* ##EXTRA Wireframe mostrando o fluxo de decisões do jogador no jogo.-->

## 3.6. Regras do jogo (sprint 3)


## Objetivo do Jogo

O jogador assume o papel de um consultor financeiro responsável por orientar clientes na tomada de decisões.

O sucesso no jogo é definido pelo equilíbrio entre duas variáveis:

- Satisfação do cliente  
- Reputação do consultor  

O jogo é concluído com sucesso quando o jogador finaliza os **3 dias de atendimento** mantendo:
- reputação maior que zero  
- boa taxa de decisões corretas ao longo dos atendimentos  

---

## Estrutura do Jogo

O jogo é dividido em **3 dias de atendimento**.

Para cada dia:
- Existe uma fila de clientes organizada em ordem FIFO  
- Cada cliente apresenta um cenário financeiro com dados específicos  
- O jogador deve tomar uma decisão binária:
  - Aprovar  
  - Recusar  

Após cada decisão:
- O sistema processa automaticamente os impactos nos indicadores  

---

## Regras de Atendimento

Para cada cliente, o jogador recebe:

- renda mensal  
- saldo disponível  
- limite de crédito  
- dívidas existentes  
- composição de gastos  

**Regra de decisão:**
- Decisões são consideradas adequadas quando respeitam a capacidade financeira do cliente e evitam decisões que possam gerar prejuízo ou descontrole financeiro  

---

## Regras Financeiras

### Débito
- Condição: saldo disponível suficiente para cobrir o valor da transação  
- Efeito:
  - redução imediata do saldo  
  - não gera juros  

---

### Crédito Pré-pago
- Condição: utilização limitada ao valor previamente disponível  
- Efeito:
  - não permite gasto acima do valor disponível  
  - não gera juros  
  - auxilia no controle de gastos  

---

### Crédito (com incidência de juros)
- Condição: utilização dentro do limite de crédito  
- Efeito:
  - permite consumo sem saldo imediato  
  - pode gerar juros  
  - aumenta o custo total da compra  

---

### Juros
- Representam o custo adicional do uso do crédito  

**Regra de impacto:**
- aumentam o valor total pago em uma transação  
- devem ser considerados na tomada de decisão  

---

## Sistema de Indicadores

O jogo possui dois indicadores principais:

### Satisfação do Cliente
- Aumenta quando a decisão atende o objetivo do cliente de forma adequada  
- Diminui quando a decisão frustra o cliente  

### Reputação do Consultor
- Aumenta com decisões corretas e financeiramente responsáveis  
- Diminui com decisões inadequadas  

---

## Progressão do Jogo

A cada novo dia:

- Os cenários se tornam mais complexos  
- Os clientes apresentam situações financeiras mais desafiadoras  
- São introduzidos casos mais avançados  

---

## Regras de Penalidade

- Se a reputação chegar a zero → o dia pode ser reiniciado  
- Se a satisfação média for muito baixa → a reputação é reduzida  

---

## Regras de Bonificação

Ao final de cada dia, o jogador recebe uma recompensa baseada no seu desempenho.

**Critério:**
- Quanto maior o número de decisões corretas, maior a recompensa  

**Forma de recompensa:**
- valor em dinheiro dentro do jogo (saldo)  

Essa mecânica reforça o conceito de planejamento financeiro e tomada de decisão consistente.

---

## Sistema de Progressão Diária

- O progresso do dia é determinado pela quantidade de decisões corretas  
- Decisões corretas aumentam o desempenho geral do dia  
- Decisões incorretas não contribuem para o progresso  

---

## Barra de Progresso

A barra de progresso funciona como um indicador visual de desempenho.

- Representa o nível de acerto do jogador ao longo do dia  
- É atualizada conforme as decisões são tomadas  
- Não interfere diretamente nos cálculos do jogo  

**Função:**
- auxiliar o jogador a entender se está tomando boas decisões  

---

## Feedback do Sistema

Após cada decisão, o sistema apresenta:

- avaliação da decisão (correta ou incorreta)  
- impacto financeiro  
- explicação educativa  

O feedback tem função exclusivamente educativa e não altera diretamente os indicadores.

---

## Encerramento do Dia

Ao final de cada dia:

- é exibido um resumo com:
  - decisões tomadas  
  - impacto financeiro  
  - desempenho geral  

- o jogador recebe sua recompensa  
- o próximo dia é desbloqueado  






## 3.7. Mecânicas do jogo (sprint 3)

## Visão Geral

As mecânicas do jogo definem as formas de interação do jogador com o sistema, permitindo analisar informações, tomar decisões e avançar no atendimento dos clientes.

As mecânicas estão estruturadas no formato:
**Entrada (Input) → Processamento (Sistema) → Saída (Output)**

---

## Mecânicas Principais

| Mecânica | Entrada (Input) | Processamento (Sistema) | Saída (Output) |
|----------|----------------|-------------------------|----------------|
| Arraste do Cartão | Clique e arrastar o cartão até a maquininha | O sistema detecta a interação e valida o acionamento | A interface de dados do cliente é exibida |
| Escolha de Decisão | Clique em botão de aprovar ou recusar | O sistema avalia a decisão com base no cenário do cliente | Atualização dos indicadores + exibição de feedback |
| Inspeção de Dados (Zoom) | Clique na área de dados do cliente | O sistema amplia a interface selecionada | Exibição detalhada das informações financeiras |
| Avanço de Diálogo | Pressionar tecla espaço | O sistema avança o estado do diálogo | Próxima fala do NPC é exibida |
| Interação por Clique | Clique em elementos interativos da tela | O sistema identifica o elemento selecionado | Execução da ação correspondente |
| Sistema de Fim de Dia | Conclusão dos atendimentos | O sistema calcula o desempenho do jogador | Exibição de resumo com resultados e recompensa em dinheiro |

---

## Mecânicas de Apoio ao Jogador

### Celular (Sistema Educativo)

**Entrada (Input):**
- Clique para abrir o celular  
- Seleção de opções (Crédito, Débito, Pré-pago, Juros)

**Processamento (Sistema):**
- O sistema carrega conteúdos educativos associados à opção selecionada  

**Saída (Output):**
- Exibição de explicações sobre funcionamento e impactos financeiros  

**Observação:**
- Não altera diretamente os indicadores do jogo  

---

## Mecânicas do Ambiente (Fim de Dia)

Essas mecânicas são desbloqueadas ao final do dia de atendimento.

| Mecânica | Entrada (Input) | Processamento (Sistema) | Saída (Output) |
|----------|----------------|-------------------------|----------------|
| Monitor (Planejamento Financeiro) | Clique no monitor | O sistema carrega os dados financeiros do personagem | Exibição do planejamento financeiro e dos gastos do dia |
| Calendário (Progressão) | Clique no calendário | O sistema valida o fim do dia atual | Avanço para o próximo dia |
| Livro (Dicas) | Clique no livro | O sistema carrega conteúdos educativos | Exibição de dicas e orientações financeiras |
| Guarda-roupa (Minigames) | Clique no guarda-roupa | O sistema inicia um minigame | Acesso ao minigame de carrinhos |

---

## Regras de Interação e Estados

- O arraste do cartão só pode ocorrer durante o atendimento de um cliente  
- A decisão só pode ser tomada após a visualização dos dados  
- O feedback é exibido apenas após uma decisão  
- O avanço de diálogo é controlado pelo jogador  
- As mecânicas do ambiente só ficam disponíveis ao final do dia  
- O próximo dia só pode ser acessado após interação com o calendário  

---

## Considerações

As mecânicas foram projetadas para:

- garantir interação simples e intuitiva  
- permitir análise antes da tomada de decisão  
- reforçar o aprendizado por meio de feedback e suporte educativo  
- integrar o desempenho do jogador com a progressão do jogo  



## 3.8. Implementação Matemática de Animação/Movimento (sprint 4) <!-- Feito por Arthur, revisado por Luiz -->

No minigame **Gaste Como Um Master**, o jogador utiliza um estilingue para lançar produtos em direção a um carrinho de compras. A animação desse lançamento é calculada inteiramente por cinemática bidimensional, sem o uso de motores de física da biblioteca Phaser. A função responsável por essa animação é a `iniciarAnimacaoCinematica`, implementada no arquivo `MinigameCarrinho.js`.

![Tela do Minigame-Carrinho](./assets/imagenssecao3/imagensseção3.8/minigameInterface.png)
*Figura 1 — Tela do minigame: estilingue à esquerda e carrinho à direita.*

---

### 3.8.1. Visão Geral da Função

A função recebe quatro parâmetros de entrada e configura o estado interno da animação, que é avançado quadro a quadro pelo método `atualizarAnimacaoCinematica`, chamado dentro do loop principal `update()`.

| Parâmetro | Notação | Descrição |
|-----------|---------|-----------|
| `xi, yi` | $x_i,\ y_i$ | Posição inicial do elemento gráfico (em pixels) |
| `xf, yf` | $x_f,\ y_f$ | Posição final do elemento gráfico (em pixels) |
| `duracao` | $T$ | Duração total da animação (em segundos) |
| `elemento` | — | Referência ao sprite Phaser a ser animado |

---

### 3.8.2. Modelagem Matemática

O movimento do produto é decomposto em dois eixos independentes, cada um governado por um regime cinemático diferente:

- **Eixo X →** Movimento Uniforme (MU): velocidade constante, sem aceleração.
- **Eixo Y →** Movimento Uniformemente Variado (MUV): velocidade inicial nula, aceleração constante.

#### Eixo X — Movimento Uniforme (MU)

Como a velocidade é constante no eixo horizontal, ela é obtida dividindo o deslocamento total pelo tempo total $T$:

$$v_x = \frac{x_f - x_i}{T}$$

A posição em função do tempo é dada por:

$$X(t) = x_i + v_x \cdot t$$

![Trajetória horizontal do produto](./assets/imagenssecao3/imagensseção3.8/minigameInterface.png)
*Figura 2 — Deslocamento horizontal uniforme do produto durante o lançamento.*

#### Eixo Y — Movimento Uniformemente Variado (MUV)

O produto parte com velocidade vertical nula $(v_{y0} = 0)$. A aceleração é calculada para que o elemento parta do repouso e alcance a posição final exatamente no instante $T$. Partindo da equação horária geral do MUV:

$$y_f = y_i + v_{y0} \cdot T + \frac{1}{2} a_y T^2$$

Como $v_{y0} = 0$, isolando $a_y$:

$$a_y = \frac{2(y_f - y_i)}{T^2}$$

A velocidade e posição vertical em função do tempo são:

$$v_y(t) = a_y \cdot t$$

$$Y(t) = y_i + \frac{1}{2} a_y t^2$$

---

### 3.8.3. Implementação em Código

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

### 3.8.4. Logs de Verificação

A cada frame, enquanto a animação está ativa, o código imprime no console os valores cinemáticos de cada eixo, permitindo verificar e validar o modelo matemático em tempo real:

```js
// MU — imprime velocidade (constante) e posição a cada frame
console.log(`[MU  X] t=${t.toFixed(3)}s | vx=${vx.toFixed(2)} px/s | x=${x.toFixed(2)} px`);

// MUV — imprime aceleração, velocidade e posição a cada frame
console.log(`[MUV Y] t=${t.toFixed(3)}s | ay=${ay.toFixed(2)} px/s² | vy=${vy.toFixed(2)} px/s | y=${y.toFixed(2)} px`);
```

No eixo X (MU), o valor de `vx` permanece constante em todos os frames, enquanto `x` cresce linearmente. No eixo Y (MUV), `vy` começa em 0 e cresce proporcionalmente a `t`, e `y` segue uma curva quadrática — confirmando o comportamento esperado do MUV com velocidade inicial nula.

![Logs do console durante o lançamento](./assets/imagenssecao3/imagensseção3.8/console.log.png)

*Figura 3 — Saída do console durante um lançamento, exibindo os valores de posição e velocidade a cada frame.*

---
### 3.8.5. Representação gráfica
*Foi solicitado pelo professor responsável pelo Artefato que o grupo fizesse a representação gráfica de posição por tempo dos objetos dentro do minigame.*
<img src="./assets/imagenssecao3/imagensseção3.8/grafico_x_tempo.png"> <br>
Representação gráfica da posição por tempo dos objetos no eixo X

<img src="./assets/imagenssecao3/imagensseção3.8/grafico_y_tempo.png"> <br>
Representação gráfica da posição por tempo dos objetos no eixo Y
Apesar da equação do movimento no eixo Y apresentar coeficiente positivo para o termo quadrático, a representação visual no jogo ocorre com o eixo Y invertido (crescendo para baixo), o que faz com que a trajetória aparente ser uma parábola voltada para baixo. Essa diferença ocorre devido à convenção gráfica utilizada no ambiente de desenvolvimento.




### 3.8.6. Fonte

HALLIDAY, D.; RESNICK, R.; WALKER, J. *Fundamentos de Física, Vol. 1 — Mecânica*. 10. ed. Rio de Janeiro: LTC, 2016. Capítulos 2 (Cinemática em uma dimensão) e 4 (Movimento em duas e três dimensões).

### 3.9. Referências e Processo de Criação dos Elementos Visuais (adicionado na sprint 3)

1. Cutscene

- Ferramentas utilizadas:
    - Geração de imagem generativa — ChatGPT

- Prompt utilizado:

    - Cena em pixel art mostrando um jovem empresário dentro de um elevador corporativo. Ele usa terno preto e gravata vermelha e olha para o relógio preocupado. O elevador possui painel de botões e indicador de andares. Estilo pixel art retrô com iluminação simples e ambiente minimalista.

---

2. Personagens

- Referências:
    - Artes produzidas por ChatGPT e Gemini (temporárias, serão substituídas na próxima sprint).

---

3. Celular (Interface In-game)

Criado por: Gemini (Nano Banana)

Prompt utilizado:

“Uma imagem de pixel art no estilo retro de 8 bits ou 16 bits de um smartphone, parecida com image_0.png, com o visor exibindo um "Menu de Conta de Cartão de Crédito". O topo da tela mostra o horário "12:30", a barra de sinal e um logotipo de bandeira de cartão (laranja/amarelo) no canto superior direito, tudo em pixel art. Abaixo, há quatro botões de opção, cada um com um ícone e texto correspondente: O primeiro botão é verde e tem um ícone de um cartão de crédito amarelo e o texto "Crédito". O segundo botão é azul claro e tem um ícone de um cartão de crédito amarelo com uma marca de seleção verde e o texto "Débito". O terceiro botão é laranja e tem um ícone de um cartão de crédito verde com um símbolo de Wi-Fi e o texto "Pré-pago". O quarto botão é vermelho e tem um ícone de um monte de moedas de ouro com uma seta vermelha apontando para cima e o texto "Juros". O fundo do visor é um degradê de azul pixelado. O smartphone em si tem um corpo preto pixelado com um botão central na parte inferior. A estética geral é limpa, colorida e evocativa de jogos de console clássicos.”

---

4. Barra de Progressão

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

5. Elementos de HUD

- Ferramentas utilizadas:
    - Geração de imagem generativa — ChatGPT

- Prompt utilizado:

    - Elementos de interface (UI) em pixel art para um jogo de gestão financeira ambientado em um escritório corporativo. Criar vários elementos de gameplay no mesmo estilo visual: barras de progresso, botões de decisão, pop-ups de notificação, ícones de moedas, marcações de acerto (check), símbolos de erro, pequenos gráficos financeiros, ícones de documentos, calculadora e caixas de diálogo de clientes.

    - O estilo deve seguir pixel art retrô de 16-bits, com clusters de pixels limpos, paleta de cores limitada e contornos bem definidos para boa leitura na interface.

    - A ambientação deve remeter a um escritório corporativo aconchegante, com mesas de madeira, computadores, papéis, gráficos financeiros e iluminação suave.

    - Os elementos devem parecer profissionais, mas ao mesmo tempo lúdicos, inspirados em jogos de gerenciamento em pixel art.

---

6. Tela de Feedback

- Ferramentas utilizadas:
    - Geração de imagem generativa — ChatGPT

- Prompt utilizado:

    - “Utilizando o meu personagem, e na tela verde, informações do salário do personagem e na tela vermelha informações sobre quantos clientes o jogador acertou e errou, refaça a primeira tela.”

---
### 3.9.1 Concepts que precisam de mudanças (Sprint 04)

1. Concepts dos NPC's (alinhar os estilos para manter uma ordem visual);

2. Cenário do banco na tela principal de atendimento;

3. Tela de feedback;

4. Personagem principal;

5. Ampliação das imagens da cutscene no Photoshop.


<a id="c4"></a>
# 4. Desenvolvimento do Jogo

## 4.1. Desenvolvimento preliminar do jogo (sprint 1)

<img src="./assets/imagenssecao4/captura1.png">


<img src="./assets/imagenssecao4/captura2.png">


<img src="./assets/imagenssecao4/captura3.png">


<img src="./assets/imagenssecao4/captura4.png">


<img src="./assets/imagenssecao4/tela-inicial.png">
*Imagem da tela inicial do jogo, com botões interativos em que o botão "jogar" leva para a seguinte tela:*
<img src="./assets/organizar/tela-desenvolvimento.png">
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
<img src="./assets/imagenssecao3/DiagramaFinal.png" width="50%">   <!-- Revisado por Luiz Gustavo, Arthur e Dominique -->

## Visão Geral

Durante a Sprint 3, o projeto evoluiu com a implementação de novas funcionalidades e reorganização estrutural do código, visando maior clareza, manutenção e escalabilidade do sistema.

## Organização Estrutural
Foi realizada uma reorganização das pastas do projeto, com separação por sprint e categorização dos assets (imagens e recursos visuais) por funcionalidade.

No código, houve padronização da nomenclatura utilizando o padrão **camelCase**, além da separação de classes auxiliares para melhorar a modularização. <br>

Essa organização facilita: <br>
- manutenção do código  <br>
- localização de arquivos  <br>
- escalabilidade do projeto  <br>

Exemplo: <Img src="./assets/imagenssecao4/Estruturadeassets.png" width="25%">

## Implementação do Tutorial

O tutorial é apresentado dentro da narrativa, sendo conduzido pela personagem **Kátia**, que orienta o jogador durante o primeiro contato com o sistema.

Durante o tutorial, o jogador aprende: <br>
- análise de dados do cliente  <br>
- interação com elementos da interface <br> 
- tomada de decisão (aprovar ou recusar) <br>

### Decisão de implementação

O tutorial foi estruturado de forma interativa, inspirado em jogos de análise documental, permitindo que o aprendizado ocorra por meio da prática.<br>


O desing de Kátia foi feito a partir de um pacote assets e editado em editores online <br>

Assets utilizados:<br>
BATAREYA. Pixel Art Retro Portraits – Human Pack (50 Portraits). 
Disponível em:
https://batareya.itch.io/pixel-art-retro-portraits-human-pack-50-portraits
Acesso em: 10 mar. 2026.

**Ferramentas utilizadas** <br>
**Photopea:** Editor de imagens online utilizado para modificar a aparência da personagem Kátia. <br>

**Piskel:** Editor de imagens online e usado para criar sprites, foi também usado para alterar a aparência da personagem Kátia.<br>

Kátia: <Img src="./assets/imagenssecao4/chefeKatia.png" width="25%">  <br>

Exemplo de diálogo: <Img src="./assets/imagenssecao4/exemploDialogo.png" width="40%"> <br>

### Estrutura de arquivo 
src/ <br>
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


---

## Implementação da Mecânica de Zoom

A mecânica de zoom foi implementada para permitir melhor visualização dos dados financeiros do cliente.<br>


### Funcionamento

- **Entrada:** clique na área de dados  <br>
- **Processamento:** o sistema amplia a interface selecionada  <br>
- **Saída:** exibição detalhada das informações <br>

### Objetivo

Facilitar a leitura e apoiar a tomada de decisão do jogador.<br>


<img src= "./assets/imagenssecao4/zoom1.png"  width="50%">
<img src= "./assets/imagenssecao4/zoom2.png" width="50%">
<img src= "./assets/imagenssecao4/zoom3.png" width="50%"> <br>


Exemplo da mecânica de zoom: <br>


<img src= "./assets/imagenssecao4/mecanicaZoom.png" width="50%">

 
## Implementação do botão de voltar

Foi implementado um botão de “voltar” na tela de desenvolvimento.<br>

### Funcionamento

- **Entrada:** clique no botão  
- **Processamento:** o sistema cancela o estado atual  
- **Saída:** retorno à tela inicial

### Objetivo

- melhorar a navegação  
- permitir correção de ações  
- aumentar a usabilidade  

![Código 1](assets/imagenssecao4/Código_1_botão.png)

![Código 2](assets/imagenssecao4/Código_2_botão.png)

![Tela VSCode](assets/imagenssecao4/Tela_Vscode_em_desenvolvimento.png)

---


#### Implementação da Cutscene

Foi implementada uma cutscene inicial, acionada após o jogador clicar no botão “Jogar”.<br>

### Objetivo

- melhorar a fluidez do jogo  <br>
- aumentar o engajamento inicial <br>
- introduzir o contexto narrativo  <br>

### Estrutura técnica

A cutscene foi organizada em módulos responsáveis por:

- controle de imagens (frames e transições com fade-in/fade-out)  <br>
- controle de áudio (início, reprodução e interrupção)  <br>
- sequência de cenas (ordem e duração)  <br>
- interação do jogador (botão de pular)  <br>

<!-- Cutscene revisado por Dominique -->
<Img src="./assets/imagenssecao4/cena00.png" width="50%"> <br>
Esta estrutura organiza os arquivos da cutscene, separando imagens e áudios por cena para facilitar o uso no código <br>

<Img src="./assets/imagenssecao4/tela1.png" width="50%"><br>
Este código gerencia os frames visuais da cutscene, exibindo as imagens com efeito de fade-in e controlando a sobreposição na tela.<br>

<Img src="./assets/imagenssecao4/tela2.png" width="50%"><br>
Este código inicia o sistema de áudio da cutscene e define como os sons da cena serão reproduzidos.<br>

<Img src="./assets/imagenssecao4/tela3.png" width="50%"><br>
Este trecho controla a reprodução dos áudios, permitindo tocar sons em sequência ou simultaneamente e interrompê-los quando necessário.<br>

<Img src="./assets/imagenssecao4/tela4.png" width="50%"><br>
Este código controla a ordem das cenas da cutscene, exibindo cada frame e iniciando o áudio correspondente.<br>

<Img src="./assets/imagenssecao4/tela5.png" width="50%"><br>
Este método permite que o jogador pule a cutscene, interrompendo o tempo da cena e todos os áudios ativos.<br>

<Img src="./assets/imagenssecao4/tela6.png" width="50%"><br>
Este código define as configurações das primeiras etapas da cutscene, incluindo imagens, sons e duração de cada parte.<br>

<Img src="./assets/imagenssecao4/cena7.png" width="50%"><br>
Este trecho define as cenas finais da cutscene, especificando os sons e as propriedades visuais de cada etapa.<br>

<Img src="./assets/imagenssecao4/cena8.png" width="50%"><br>
Este código prepara os componentes da cutscene, criando os controladores de imagem, áudio e sequência.<br>

<Img src="./assets/imagenssecao4/cena9.png" width="50%"><br>
Este código cria o botão que permite ao jogador pular a cutscene e adiciona animações quando o mouse passa sobre ele.<br>

<Img src="./assets/imagenssecao4/cena10.png" width="50%"><br>
Este trecho controla a interação do botão de pular e prepara a transição final da cutscene.<br>

<Img src="./assets/imagenssecao4/cena11.png" width="50%"><br>
Este código finaliza a cutscene com um efeito de fade-out e inicia a próxima cena do jogo.<br>



## 4.4. Desenvolvimento final do MVP (sprint 4) <!-- Revisado por Bento-->

### Arquitetura do Jogo
A arquitetura de "Gaste Como Um Master" foi consolidada utilizando o framework Phaser 3 com uma estrutura modular. O jogo é gerido por um fluxo de cenas sequenciais que se comunicam através de um estado global centralizado.

**Fluxo de Cenas:**
`MenuInicial` → `cutsceneInicial` → **Tutorial** (`WelcomeScene` → `SimularCli` → `EmoBotoesTutorial` → `FeedbackBom`/`FeedbackRuim`) → `FimDoDia` → **Dia 01** (`WelcomediaUM` → `introCarlos` → `MecPrinc`) → `FimDoDia01` → **Dia 02** (`WelcomediaDois` → `Intro02` → `MecPrinc`) → `FimDoDia1` → (Encerramento).

A persistência de dados (saldo, acertos e progresso) é garantida pelo `GameState.js`, enquanto a lógica de dados dos personagens é isolada no `NpcData.js`. Utilitários genéricos de manipulação de cenas foram concentrados em `sceneHelpers.js` para evitar redundância.

## Os dias e fases do jogo

Nesta sprint foram introduzidas as fases do jogo, estruturadas como atendimentos a NPCs, onde cada personagem apresenta um problema financeiro que deve ser analisado pelo jogador.

A progressão ocorre por dias de trabalho, seguindo a lógica de fila (FIFO), em que cada cliente é atendido individualmente. Cada fase representa um caso prático de decisão financeira, reforçando o aprendizado por meio de feedback e consequências.

Os dias foram desenvolvidos no mesmo estilo do tutorial, reutilizando as mecânicas principais e aprofundando gradualmente a complexidade das decisões.

---

## Dia 01

O primeiro dia de atendimento é iniciado pela cena `WelcomediaUM.js`, responsável por preparar o ambiente. Em seguida, a cena `introCarlos.js` apresenta o contexto narrativo inicial.

A lógica central de atendimento ocorre na cena `MecPrinc.js`, onde o jogador analisa dados financeiros e toma decisões.

As fases deste dia focam nas mecânicas básicas de educação financeira:

### Fase 1 – Marcos

<img src="./assets\npcs\marcosNpc.png" width="25%">

- **Cena:** `MecPrinc.js` (carregada via `NpcData.js`)
- **Conceito financeiro (no sistema):** parcelamento vs. pagamento à vista e custo de juros (`NpcData.js` → `configDecisao.id: caso-marcos`)

---

### Fase 2 – Jéssica

<img src="./assets\npcs\jessicaNpc.png" width="25%">

- **Cena:** `MecPrinc.js` (carregada via `NpcData.js`)
- **Conceito financeiro (no sistema):** cartão pré-pago como ferramenta de controle de orçamento/limite (`NpcData.js` → `configDecisao.id: caso-jessica`)

---

### Fase 3 – Roberto

<img src="./assets\npcs/robertoNpc.png" width="25%">

- **Cena:** `MecPrinc.js` (carregada via `NpcData.js`)
- **Conceito financeiro (no sistema):** priorização de gastos/consumo consciente (necessidade vs. desejo) (`NpcData.js` → `configDecisao.id: caso-roberto`)

---

## Dia 02

O segundo dia é iniciado pelas cenas `WelcomediaDois.js` e `Intro02.js`, elevando a complexidade das decisões financeiras.

Embora reutilize a lógica da `MecPrinc.js`, os dados fornecidos via `NpcData.js` exigem análises mais aprofundadas sobre risco, crédito e planejamento.

As fases introduzem conceitos mais avançados:

### Fase 1 – Carlos

<img src="./assets\npcs/carlosNpc.png" width="25%">

- **Cena:** `MecPrinc.js` (carregada via `NpcData.js`)
- **Conceito financeiro (no sistema):** planejamento financeiro e adiamento de consumo/evitar comprometimento do orçamento (`NpcData.js` → `configDecisao.id: caso-carlos`)

---

### Fase 2 – Alex

<img src="./assets\npcs\alexNpc.png" width="25%">

- **Cena:** `MecPrinc.js` (carregada via `NpcData.js`)
- **Conceito financeiro (no sistema):** reserva de emergência e risco de compra sem colchão financeiro (`NpcData.js` → `configDecisao.id: caso-alex`)

---

### Fase 3 – Júlia

<img src="./assets\npcs/juliaNpc.png" width="25%">

- **Cena:** `MecPrinc.js` (carregada via `NpcData.js`)
- **Conceito financeiro (no sistema):** avaliação de investimento e impacto de parcelas no longo prazo (`NpcData.js` → `configDecisao.id: caso-julia`)

---

## Evolução da Sprint 4

Nesta sprint, as fases foram reorganizadas para garantir melhor progressão de dificuldade e maior alinhamento com os perfis e diálogos dos NPCs.

Além disso, houve maior integração com o sistema de risco financeiro, reforçando o aprendizado por meio das consequências das decisões.

Os dados dos personagens são controlados pelo arquivo `NpcData.js`, permitindo maior flexibilidade na construção dos cenários.

As demais mecânicas que compõem os dias estão detalhadas nas seções seguintes do documento.

### Arquivo celular.js 

O arquivo celular.js implementa uma classe `Celular` baseada em `Phaser.GameObjects.Container`, responsável por agrupar o sprite do celular, os botões dos apps e o painel informativo em um único componente reutilizável. Ele controla estados de zoom, interatividade, animações com `tweens`, overlay de foco e exibição progressiva de textos educativos em duas colunas, além de acionar callbacks externos quando cada aplicativo é selecionado.<br>

<Img src="./assets/imagenssecao4/codecell1.png" width="40%"> <br>
<Img src="./assets/imagenssecao4/codecell2.png" width="40%"><br>
<Img src="./assets/imagenssecao4/codecell3.png" width="40%"><br>
<Img src="./assets/imagenssecao4/codecell4.png" width="40%"><br>
<Img src="./assets/imagenssecao4/codecell5.png" width="40%"><br>
<Img src="./assets/imagenssecao4/codecell6.png" width="40%"><br>
<Img src="./assets/imagenssecao4/codecell7.png" width="40%"><br>
<Img src="./assets/imagenssecao4/codecell8.png" width="40%"><br>
<Img src="./assets/imagenssecao4/codecell9.png" width="40%"><br>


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
<!--- revisado por bento -->
O arquivo FimDoDia.js representa a cena de encerramento de um dia no jogo. Ele funciona como uma tela interativa em que o jogador sai do fluxo principal de atendimento e entra em um ambiente de “quarto” ou “casa”, onde pode clicar em objetos diferentes para executar ações antes de avançar para o próximo dia. Em vez de ser só uma tela estática, essa cena serve como um pequeno hub de transição entre dias, porque reúne atividades extras, consulta de informações e o avanço do calendário.

 <img src="./assets/imagenssecao4/codigo-livro.png"> <br>
 Conecta a tela de fim do dia com a tela de dicas, permitindo que o objeto livro acesse a cena de dicas

<img src="./assets/imagenssecao4/codigo-voltar.png"> <br>
Faz com que, ao acessar a tela de dicas a partir do livro, o botão de voltar faça o jogador retornar para a tela de fim do dia. Caso a tela seja acessada pelo botão "dicas" na tela inicial, o botão "voltar" retorna para a tela inicial.

<img src="./assets/imagenssecao4/tela-livro.png"> <br>
Tela do fim do dia com o objeto livro interativo


<img src="./assets/imagenssecao4/Hover_FIMDIA.png"> <br>

A função abrirZoomCalendario() cuida da exibição ampliada do calendário quando o jogador interage com ele. Primeiro, ela garante que o calendário não seja aberto mais de uma vez ao mesmo tempo. Em seguida, cria a imagem do calendário em tamanho maior e aplica um efeito de zoom, tornando a visualização mais detalhada. Após um pequeno atraso para que a animação se estabilize, o código calcula as dimensões e a posição do calendário com base na escala atual. Com essas informações, ele identifica qual é o próximo dia do jogo e posiciona um marcador visual correspondente, que muda de posição e cor dependendo do progresso do jogador.

<img src="./assets/imagenssecao4/TelaDicas.png"> <br>

<img src="./assets/imagenssecao4/MinigamePlanFinan.png"> <br>

O marcador criado sobre o calendário funciona como um elemento interativo que representa o avanço do jogo. Ele responde a eventos do mouse, mudando de aparência quando o cursor passa sobre ele, o que melhora o feedback visual para o jogador. Ao ser clicado, o marcador inicia uma transição de cena, levando o jogador para a próxima etapa do jogo, funcionando na prática como um botão integrado à interface do calendário. <!-- revisado por Luca-->

<img src="./assets/imagenssecao4/MINIGAME.png"> <br>

A função abrirPlanejamentoFinanceiro() é responsável por exibir um painel financeiro interativo ao jogador quando ele clica no monitor. Inicialmente, o sistema cria um fundo escurecido que cobre toda a tela, funcionando como um overlay para destacar o conteúdo principal e bloquear interações com o restante da cena. Em seguida, um painel central é adicionado com uma leve animação de fade-in, proporcionando uma transição suave. Dentro desse painel, o código calcula dinamicamente alguns valores com base no estado atual do jogo, como o custo final de alimentação após a aplicação de descontos. Depois disso, são definidos os principais gastos do jogador, como luz, internet, alimentação, IPVA e aluguel, organizados com posições específicas na tela. Esse conjunto de informações forma a base do sistema de planejamento financeiro, permitindo apresentar ao jogador um resumo visual e estruturado das despesas do dia.


## Barra de Progresso:

<img src="./assets/imagenssecao4/MinigamePlanFinan.png"> <br>

No GameState, a barra funciona por estágios e não por valor contínuo livre. Isso quer dizer que ela só pode estar em quatro posições: vazia, 33%, 66% e 100%. Quando o jogador acerta uma decisão, o sistema soma um estágio. Quando erra, subtrai um estágio. Esse valor é sempre limitado entre 0 e 3 para impedir que a barra passe do máximo ou fique negativa. Além disso, quando o jogo avança para um novo dia, a barra é resetada para o estágio inicial, porque ela representa o progresso daquele dia específico.

## Minigame do Carrinho <!--Revisado por Luiz-->
O `MinigameCarrinho.js` é uma atividade de interrupção que ensina o conceito de precisão e custo-benefício. O jogador deve lançar produtos em um carrinho; o sucesso no minigame gera uma recompensa financeira (desconto ou bônus) que é somada ao saldo global no `GameState.js`.
(Grande parte da programação está contida na seção 3.8.)

![alt text](assets/imagenssecao4/4.4/spritesheet.png)

![alt text](assets/imagenssecao4/4.4/anims.png)

![alt text](assets/imagenssecao4/4.4/funcoes.png)

<img src="./assets/imagenssecao3/imagensseção3.8/minigameInterface.png" width="50%">

## Utilitários
Os utilitários em `utils/` garantem a integridade lógica do sistema:
- `GameState.js`: Singleton que armazena o saldo (`saldo`), dia atual (`dia`) e resultados.
<Img src="./assets/imagenssecao4/gamestate/gameState1.png" width="50%">
<Img src="./assets/imagenssecao4/gamestate/gameState2.png" width="50%">
- `NpcData.js`: Banco de dados contendo todos os diálogos e configurações de decisão dos NPCs.
<Img src="./assets/imagenssecao4/npcData/dadosDante.png" width="50%" >
- `sceneHelpers.js`: Funções de apoio para transições de áudio e manipulação de escala de objetos.


<!-- revisado por Rafael R-->

## 4.5. Revisão do MVP (sprint 5)
<!-- revisado por Bento-->
### 4.5.1. Restruturação do Projeto

Durante o desenvolvimento, a estrutura inicial do projeto organizava o código-fonte (`src/`) por sprints, com pastas como `src/sprint03/`, `src/sprint04/`, etc. Essa abordagem, embora facilitasse o controle de versões durante o desenvolvimento, trouxe grandes dificuldades para o deploy via GitLab Pages. O principal problema era a incompatibilidade dos caminhos de assets e arquivos com o ambiente de produção web, onde os arquivos precisam estar acessíveis a partir da raiz do domínio.

A estrutura anterior causou uma "dor de cabeça" significativa, pois o GitLab Pages não conseguia localizar corretamente os recursos, levando a falhas no carregamento do jogo. Para resolver isso, foi necessária uma reestruturação completa: mover a pasta `src/` para dentro de `public/`, alinhando-se às melhores práticas para aplicações web hospedadas em plataformas como GitLab Pages ou GitHub Pages.

Essa mudança exigiu ajustes nos caminhos de carregamento de assets no arquivo `Boot.js`, que é responsável pelo preload centralizado de recursos. Anteriormente, os caminhos eram relativos às pastas de sprint (ex.: `src/sprint03/assets/imagem.png`), e após a reestruturação, passaram a ser relativos à nova localização (ex.: `public/src/assets/imagem.png`). Essa alteração garantiu o funcionamento correto do jogo no ambiente de produção.

Abaixo, imagens ilustrando a estrutura antes e após a reestruturação:

**Estrutura antes da reestruturação (por sprints):**
<Img src="./assets/imagenssecao4/4.5/antesdaRestruturação.png" width="50%">

**Estrutura após a reestruturação (src dentro de public):**
<Img src="./assets/imagenssecao4/4.5/restruturacaoDoProjeto.png" width="50%">

Essa reestruturação foi essencial para o sucesso do deploy e destacou a importância de considerar desde o início a compatibilidade com plataformas de hospedagem web.

### 4.5.2. Telas finais

Telas finais:
As telas de parabéns e de game over finalizam o jogo e retornam o jogador ao menu inicial. Caso o jogador atinja mais de 50% da barra de progresso, a tela de parabéns será mostrada a ele, o parabenizando por ter conseguido completar o jogo e retornando-o ao menu inicial. Caso o jogador não atinja mais de 50% na barra de progresso, a tela de game over será mostrada a ele, o retornando ao menu inicial para o usuário tentar completar o jogo novamente.

#### Tela de Game Over

<Img src="./assets/imagenssecao4/telaGameover1.png" width="50%">
<Img src="./assets/imagenssecao4/telaGameover2.png" width="50%">
<Img src="./assets/imagenssecao4/telaGameover3.png" width="50%">

#### Tela de Parabéns <!--revisado por bento-->

<Img src="./assets/imagenssecao4/telaParabens1.png" width="50%">
<Img src="./assets/imagenssecao4/telaParabens2.png" width="50%">
<Img src="./assets/imagenssecao4/telaParabens3.png" width="50%">

#### Implementação de novos sons
*Foram implementados novos sons no jogo para dar ao jogador mais sensação de imersão no universo proposto na gameplay*
<img src="./assets/imagenssecao4/4.5/sons-novos.png"> <br>
Preload dos novos sons para os botões, surgimento do elemento cartão, interação com os dados do cliente (som papel) e o som do celular que é reproduzido toda vez que o celular surge na tela.


<a id="c5"></a>
# 5. Testes

## 5.1. Casos de Teste (Sprints 2 a 4) <!--revisado por luca-->

Casos de teste são descrições organizadas de situações usadas para verificar se um sistema está funcionando corretamente. Eles definem uma condição inicial, uma ação a ser realizada e o resultado esperado, garantindo que cada funcionalidade cumpra o planejado e ajudando a identificar possíveis erros antes da versão final do jogo.

| # | Pré-condição | Descrição do teste | Pós condição |
|---|--------------|--------------------|--------------|
| 1 | Posicionar o jogo na tela de abertura | Testar o botão de configurações | Jogo deve transicionar para a tela “em desenvolvimento” |
| 2 | Jogo deve estar posicionado na tela de desenvolvimento | Clicar no botão “Voltar” da tela de desenvolvimento para ver se está funcional | Jogo deve voltar para a tela inicial |
| 3 | Jogo posicionado na tela inicial | Testar botão “Dicas” para ver se é funcional | Deve ir para a tela das dicas do jogo |
| 4 | Tela de “Dicas” deve estar posicionada | Testar cada botão diferente: “celular", “lupa”, “aprovar/reprovar”, “arraste”, “zoom” para ver se todos são funcionais | Tela de transacionar entre as diferentes mecânicas, mostrando as dicas de cada uma delas respectivamente |
| 5 | Jogo deve estar posicionado na tela “Dicas” | Testar botão “Voltar” da tela “Dicas” | Tela deve voltar ao menu inicial |
| 6 | Posicionar jogo na tela inicial novamente | Ver se botão “Jogar” está completamente funcional | Jogo deve iniciar a cutscene |
| 7 | Cutscene deve estar em execução | Testar botão de pular cutscene | Jogo deve ir para uma tela preta, com explicações da mecânica da tecla “espaço para avançar nos diálogos” e logo em seguida iniciar o tutorial |
| 8 | Posicionar na tela inicial do tutorial | Testar se a tecla “espaço” está pulando os diálogos do NPC | Jogo deve transacionar entre diálogos até chegar na tela de análise do cliente |
| 9 | Deve estar na tela de analisar a proposta do cliente | Testar o arraste do cartão para a maquininha do cenário da tela | Aparecer uma tela pop-up com descrições financeiras do cliente e uma opção de aprovar ou reprovar o gasto |
| 10 | Tela posicionada no tutorial com as informações do cliente e o celular do lado | Testar o celular para ver se e funcional | Celular deve dar um zoom aparecendo os quatro conceitos diferentes “Débito”, “Crédito", “Pré-pago” e “juros” |
| 11 | Tela posicionada no zoom do celular | Testar cada uns dos botões: “Débito”, “Crédito", “Pré-pago” e “Juros” | Celular deve ir para o canto esquerdo na tela e no meio aparecer explicações de cada conceito respectivamente |
| 12 | Tela posicionada no zoom do celular | Testar se quando clicar fora do celular é funcional | Jogo deve voltar para a tela de análise do NPC |
| 13 | Tela posicionada com as informações do cliente e uma opção de aprovação ou não | Testar se o botão de aprovação está funcional | Caso seja a decisão correta ou incorreta, o NPC deve avisar através de diálogo e a barra de progresso deve subir (se for certo) ou não (se for errada). A tela deveria fazer uma transição para a tela “Resumo do Tutorial” |
| 14 | Jogo posicionado na tela “Resumo do Tutorial” | Testar botão “Continuar” | Jogo assim deve seguir para a tela “Fim do Dia” |
| 15 | Jogo na tela “Fim do dia” | Ver se o hover de cada item está funcional: “Monitor”, “Calendário”, "Livro” e “Armário” | Quando passar em cima, o hover de cada um desse itens deve ativar |
| 16 | Jogo na tela “Fim do dia” | Testar o “Livro” para ver se está funcionando ao clicar | Jogo deve ir diretamente para a tela “Dicas” novamente |
| 17 | Jogo deve estar posicionado na tela “Dicas” | Testar botão “Voltar” da tela “Dicas” | Tela deve voltar ao “Fim do Dia” |
| 18 | Jogo na tela “Fim do dia” | Testar o “Armário” para ver se está funcionando ao clicar | Jogo deve assim abrir a tela do Minigame |
| 19 | Tela deve estar dentro do Minigame | Clicar a tecla “espaço” para ver se está funcional | O jogo deve fazer a animação do Minigame e o produto deve acertar ou não o carrinho de compras dependendo do lance do usuário. Esse processo será repetido quatro vezes e assim um pop-up do desconto que o usuário ganha ao jogar deve aparecer com um botão com o ícone home |
| 20 | Tela deve estar no Minigame com a tela de pop-up aberta | Clicar no ícone home azul e ver se está funcional | Jogo, assim, deve tracionar de volta para a tela “Fim do Dia” |
| 21 | Jogo na tela “Fim do dia” | Testar o “Monitor” para ver se está funcionando ao clicar | Tela transicionar para o “Planejamento Financeiro” onde o usuário consegue ver seus gastos mensais |
| 22 | Tela do “Planejamento Financeiro” aberta | Testar clicar fora dessa tela | Jogo deve voltar a tela “Fim do Dia” |
| 23 | Jogo na tela “Fim do dia” | Testar o “Calendário” para ver se está funcionando ao clicar | Um zoom do calendário deveria acontecer |
| 24 | Jogo no zoom do calendário | Clicar no ícone de uma bola verde e ver se e funcional | Tela transicionar para uma tela preta com instruções de que iniciara o primeiro dia do usuário, e logo em seguida, ir para o começo desse dia com o cliente |
| 25 | Jogo na tela com o cliente “Marcos” | Testar se todos elementos estão funcionais (celular, zoom, arraste do cartão), e depois clicar em reprovação ou aprovação do problema | NPC deve fazer uma explicação do porque esta correto ou não e assim a tela deve tracionar para o próximo NPC: Jessica |
| 26 | Jogo na tela com o cliente “Jéssica” | Testar se todos elementos estão funcionais (celular, zoom, arraste do cartão), e depois clicar em reprovação ou aprovação do problema | NPC deve fazer uma explicação do porque esta correto ou não e assim a tela deve tracionar para o próximo NPC |
| 27 | Jogo na tela com o próximo NPC | Testar se todos elementos estão funcionais (celular, zoom, arraste do cartão), e depois clicar em reprovação ou aprovação do problema | NPC deve fazer uma explicação do porque esta correto ou não e assim a tela deve tracionar para a tela de resumo do dia e em seguida para o Fim do Dia |
| 28 | Jogo na tela “Fim do dia” | Testar o “Calendário” para ver se está funcionando ao clicar | Um zoom do calendário deveria acontecer |
| 29 | Jogo no zoom do calendário | Clicar no ícone de uma bola roxa e ver se e funcional | Tela transicionar para uma tela preta com instruções de que iniciara o segundo dia do usuário, e logo em seguida, ir para o começo desse dia com o cliente |
| 30 | Jogo na tela com os clientes | Testar para ver se todos os NPCs estão funcionais | Ao final, tela deve ir para o Resumo do dia |
| 31 | Tela no Resumo do dia | Clicar em botão “continuar” | Tela de Game Over deve aparecer com o botão "voltar” que leva para o início do jogo |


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

<a id="c6"></a>
# 6. Conclusões e trabalhos futuros (sprint 5) <!--revisado por bento-->

O projeto **Gaste como um Master** demonstra atingir de forma consistente seu objetivo principal de promover educação financeira por meio da gamificação. A proposta se destaca ao inserir o jogador em situações simuladas inspiradas no cotidiano, exigindo análise de renda, gastos e uso de crédito. Esse formato contribui diretamente para o desenvolvimento do pensamento crítico e da tomada de decisão financeira, especialmente considerando o público-alvo com pouca experiência no tema. Além disso, o uso de feedback imediato após cada escolha reforça o aprendizado, pois permite ao jogador compreender as consequências de suas decisões dentro de um contexto prático. 

## Pontos fortes

A análise dos playtests e da pesquisa com usuários evidencia diversos aspectos positivos do projeto. Em primeiro lugar, destaca-se a relevância da proposta educativa, que aborda um problema real, como o endividamento e a dificuldade de tomada de decisões financeiras conscientes. Os usuários reconheceram esse valor, afirmando que o jogo ensina por meio de exemplos próximos da realidade.

Outro ponto forte são as mecânicas interativas, especialmente a ação de arrastar o cartão, a interação com os clientes e o uso do celular como ferramenta de apoio, que tornam a experiência mais dinâmica e envolvente. A clareza do objetivo do jogo também foi bem percebida, com jogadores compreendendo seu papel como consultores financeiros e valorizando a etapa de análise de dados para tomada de decisão.

Além disso, o sistema de recompensa, baseado no ganho de salário conforme o desempenho, foi considerado motivador, assim como a progressão por dias, que contribui para o senso de evolução. A temática do jogo e seu design geral também foram elogiados, assim como a inspiração em jogos como *Papers, Please*, o que indica uma base conceitual sólida. Elementos específicos, como o minigame, também foram destacados positivamente por parte dos jogadores, reforçando o potencial de diversificação da experiência.

## Pontos a melhorar

Apesar dos acertos, os testes de jogabilidade e a pesquisa com usuários revelam limitações importantes, principalmente relacionadas à usabilidade e clareza da experiência. Um dos principais problemas está na interface e na intuitividade de algumas mecânicas. Elementos como o calendário, o armário, a tela de fim de dia e o acesso ao minigame geraram confusão entre os jogadores, indicando falta de sinalização adequada.

Também foram identificadas dificuldades na compreensão de comandos básicos, como o uso da tecla espaço para avançar diálogos, o que evidencia falhas no tutorial e no processo de onboarding. Além disso, há problemas de clareza nas informações apresentadas: alguns jogadores tiveram dificuldade em identificar os pontos críticos nos dados financeiros, comprometendo o objetivo educativo do jogo.

O feedback após erros, embora presente, foi considerado pouco explicativo em alguns casos, limitando o potencial de aprendizado. Outro aspecto relevante diz respeito à consistência da experiência, com apontamentos como diálogos pouco claros, elementos narrativos mal contextualizados e falta de coerência entre algumas telas e funcionalidades.

Questões visuais também foram destacadas, incluindo textos com problemas de legibilidade, erros de gramática e inconsistências no design, que em alguns momentos foi percebido como pouco polido. Em termos técnicos, foram relatados problemas de fluidez, atrasos na resposta do sistema e ausência de funcionalidades como salvamento de progresso.

Além disso, a repetição da mecânica central pode reduzir o engajamento ao longo do tempo, e a simplicidade das decisões, muitas vezes binárias, pode limitar a profundidade da reflexão do jogador, mesmo sendo adequada ao público iniciante.

## Propostas de melhoria

Diante das limitações identificadas, as melhorias devem focar principalmente na experiência do usuário e na clareza pedagógica. É fundamental aprimorar o tutorial, tornando-o mais guiado, visual e progressivo, garantindo que todas as mecânicas sejam compreendidas sem necessidade de intervenção externa.

A interface também deve ser revisada, com a inclusão de indicadores visuais mais claros, melhor organização das informações e maior destaque para elementos interativos. Os feedbacks podem ser aprimorados para explicar de forma mais clara o motivo dos acertos e erros, utilizando exemplos simples que reforcem o aprendizado sem aumentar excessivamente a complexidade.

Além disso, recomenda-se diversificar as situações apresentadas ao jogador, reduzindo a repetitividade e aumentando o engajamento. Ajustes técnicos, como correção de bugs, melhoria de desempenho e revisão textual, também são essenciais para elevar o nível de qualidade do projeto. 

## Possibilidades futuras

O projeto apresenta alto potencial de expansão, podendo evoluir com a inclusão de novos cenários, maior variedade de NPCs e aumento gradual da complexidade das situações, sempre mantendo a acessibilidade ao público iniciante.

A introdução de sistemas adicionais, como indicadores mais visíveis de risco ou progresso, pode enriquecer a experiência sem torná-la excessivamente complexa. Também há oportunidades para criação de novos modos de jogo, como desafios específicos ou narrativas mais estruturadas, além de melhorias contínuas na interface e na personalização da experiência do usuário. 

<a id="c7"></a>
# 7. Referências (sprint 5)

As referências a seguir estão em formato ABNT (com “Disponível em” e “Acesso em”). Outras fontes também podem estar citadas ao longo das seções, junto aos respectivos artefatos.

ADOBE. What is B2B2C ecommerce? Disponível em: https://business.adobe.com/blog/basics/what-is-b2b2c-ecommerce. Acesso em: 23 fev. 2026.

BANCO CENTRAL DO BRASIL. Instituição de pagamento. Disponível em: https://www.bcb.gov.br/estabilidadefinanceira/instituicaopagamento. Acesso em: 24 fev. 2026.

BANCO CENTRAL DO BRASIL. Pix em números — estatísticas. Disponível em: https://www.bcb.gov.br/estabilidadefinanceira/pix-em-numeros-estatisticas. Acesso em: 24 fev. 2026.

BATAREYA. Pixel Art Retro Portraits – Human Pack (50 Portraits). Disponível em: https://batareya.itch.io/pixel-art-retro-portraits-human-pack-50-portraits. Acesso em: 10 mar. 2026.

BOOM SOUNDS. Stamp sound effect. Disponível em: https://www.youtube.com/watch?v=zhWJjJitGD4. Acesso em: 25 mar. 2026.

BRASIL. Tecnologia e finanças digitais: uma revolução em movimento. Disponível em: https://www.gov.br/investidor/pt-br/penso-logo-invisto/tecnologia-e-financas-digitais-uma-revolucao-em-movimento. Acesso em: 23 fev. 2026.

CAPITALONESHOPPING. Digital Wallet Statistics (2026): Users, Growth Rate & Trends. Disponível em: https://capitaloneshopping.com/research/digital-wallet-statistics. Acesso em: 24 fev. 2026.

COINLAW. Global payment network statistics. Disponível em: https://coinlaw.io/global-payment-network-statistics. Acesso em: 24 fev. 2026.

CONFEDERAÇÃO NACIONAL DO COMÉRCIO (CNC). Pesquisa de Endividamento e Inadimplência do Consumidor (PEIC). Disponível em: https://portaldocomercio.org.br/?s=Pesquisa+de+Endividamento+e+Inadimpl%C3%AAncia+do+Consumidor. Acesso em: 27 mar. 2026.

CREATORASSETS. Click sound effect. Disponível em: https://creatorassets.com/a/10-click-sound-effects. Acesso em: 25 mar. 2026.

CREATORASSETS. Paper sound effect. Disponível em: https://creatorassets.com/a/paper-sound-effects. Acesso em: 25 mar. 2026.

DISTRITO. Maiores fintechs do mercado brasileiro. Disponível em: https://www.distrito.me/blog/maiores-fintechs-do-mercado-brasileiro. Acesso em: 23 fev. 2026.

DOCK. Tendências 2026 no setor financeiro. Disponível em: https://dock.tech/fluid/blog/financeiro/tendencias-2026/. Acesso em: 23 fev. 2026.

HALLIDAY, D.; RESNICK, R.; WALKER, J. Fundamentos de Física, Vol. 1 — Mecânica. 10. ed. Rio de Janeiro: LTC, 2016.

IE UNIVERSITY. Top fintech companies. Disponível em: https://www.ie.edu/uncover-ie/top-fintech-companies-master-in-financial-technology/. Acesso em: 23 fev. 2026.

INTELI. Adalove. Disponível em: https://adalove.inteli.edu.br/feed. Acesso em: 1 out. 2023.

MATTOS FILHO. Banco Central: normas de segurança. Disponível em: https://www.mattosfilho.com.br/unico/banco-central-normas-seguranca/. Acesso em: 24 fev. 2026.

NATIONS UNIES – BRASIL. Objetivos de Desenvolvimento Sustentável (ODS). Disponível em: https://brasil.un.org/pt-br/sdgs. Acesso em: 23 fev. 2026.

NIELSEN, Jakob. 10 usability heuristics for user interface design. Nielsen Norman Group, 1994 (atualizado). Disponível em: https://www.nngroup.com/articles/ten-usability-heuristics/. Acesso em: 25 mar. 2026.

NUBANK. Nubank and Mastercard exclusive study reveals path to advancing beyond access toward financial health. Disponível em: https://international.nubank.com.br/company/nubank-and-mastercard-exclusive-study-reveals-path-to-advancing-beyond-access-toward-financial-health/. Acesso em: 23 fev. 2026.

PAVIC, Marko. Analysis & comparison: Visa & Mastercard’s latest results. Disponível em: https://www.linkedin.com/pulse/analysis-comparison-visa-mastercards-latest-results-fiscal-pavic--dzsee. Acesso em: 24 fev. 2026.

PIXEL PUG GAMES. Toriel Dialogue sound effect. Disponível em: https://www.youtube.com/watch?v=sZ7fOC8QaAw. Acesso em: 27 mar. 2026.

PIXABAY. Sound effects. Disponível em: https://pixabay.com/pt/sound-effects/. Acesso em: 27 mar. 2026.

QUARTR. Visa and Mastercard: the global payment duopoly. Disponível em: https://quartr.com/insights/edge/visa-and-mastercard-the-global-payment-duopoly. Acesso em: 27 mar. 2026.

REUTERS. Brazil’s Pix payments are killing cash. Are credit cards next? Disponível em: https://www.reuters.com/business/finance/brazils-pix-payments-are-killing-cash-are-credit-cards-next-2024-04-02/. Acesso em: 23 fev. 2026.

REVENUE MEMO. Payment processing industry statistics. Disponível em: https://www.revenuememo.com/p/payment-processing-industry-statistics. Acesso em: 24 fev. 2026.

SERASA. Indicadores de inadimplência no Brasil. Disponível em: https://www.serasa.com.br/imprensa/. Acesso em: 27 mar. 2026.

SOUNDBAG619. Shop scanner beep sound effect. Disponível em: https://www.youtube.com/shorts/Y5psTvYOnKI. Acesso em: 27 mar. 2026.

SWOTTEMPLATE. Mastercard competitors. Disponível em: https://swottemplate.com/blogs/competitors/mastercard-competitors. Acesso em: 23 fev. 2026.

THEPOSTFK. Refreshing Elevator music. Disponível em: https://www.youtube.com/watch?v=9v9-Nw4nAZg. Acesso em: 27 mar. 2026.

W3C. Web Content Accessibility Guidelines (WCAG) 2.1. World Wide Web Consortium, 2018. Disponível em: https://www.w3.org/TR/WCAG21/. Acesso em: 25 mar. 2026.

WISE. Mastercard: o que é e como funciona o cartão de crédito. Disponível em: https://wise.com/br/blog/mastercard-cartao-de-credito. Acesso em: 24 fev. 2026.

<a id="c8"></a>
# Anexos

Sem anexos adicionais no momento.
