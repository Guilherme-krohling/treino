---
trigger: always_on
---

Aqui sao os prompts que usei para criar o frontend nas plataformas visuais:

FUNCIONALIDADES:

1. tela inicial com um dashboard e series
Algo do tipo:  Olá Fulano seja bem vindo !
Hoje de acordo com seu planejamento é esse treino: E ao clicar abre o treino para fazer
Abaixo um calendário e um check marcado nos dias que tiveram treino
abaixo disso uma lista da mais recente da mais antiga dos últimos 5 treinos
O dashboard pode ter informações de quanto estou seguindo o planejamento, treino preferido, musculo preferido.

2. tela de treino
Todos os treinos listados permitindo criar, editar, deletar e Realizar o treino.

Func extra: Tento achar alguma forma de mostrar para quais músculos o treino como um todo esta direcionado. (Exemplo: treino tá 80% peito, 10% ombro e 10% tríceps) É ideal % ou um gráfico. Me ajuda nessa !!

Para criar: pode escolher entre os exercícios já cadastrados. OU cadastrar um novo, permitindo colocar o nome, foto (opcional), musculo que ele atua (dropdown).

Para editar é o padrão: Mudar os exercícios e salvar.

Para deletar também é padrão: popUp se tem certeza e apagar.

Para realizar: Aqui é o foco do projeto
Usuário escolhe o treino normal e abre esse treino. Acima mostra uma porcentagem (se tem 6 exercícios e fiz 3 mostra então treino 50% concluído)

abaixo a lista de exercícios. Pode arrastar e soltar (drag and drop) para mudar a ordem.

Posso substituir apenas naquele treino um exercício por outro (se tiver cheio e tiver que mudar para outro) E também posso excluir se não tiver vontade de fazer

Quando clica no exercício: Abre as informações (para baixo dele)
Aqui eu coloco quantas series fiz. E aparece um dropdown de acordo com o numero informado se coloquei 4 aparecem 4 drops um abaixo do outro (Se foi preparatória, aquecimento, 1°, 2°, 3° serie mas vai de acordo com o numero que eu marcar) e ao lado de cada um eu coloco quantos KG fiz no exercício.
Deixando uma label abaixo da foto com o PR do usuário.

Mostrar a data e quanto tempo criei aquele treino.

3. Tela de planejamento. Aqui o usuário escolhe planejamento semanal ou mensal.
Aqui ele organiza qual dia da semana vai fazer qual treino. Algo bem aberto e que permite mudanças. É apenas para dar vida a funcionalidade da tela inicial.

eu preciso de uma informação no geral analisando todos os treinos me mostrando quais músculos tem mais treinos e quais estão com pouco.

E aqui estudar se precisa ser uma funcionalidade integrada com IA para analisar se tá bem equilibrado ou falta dar foco em algum exercício (SE não fizer parte do planejamento, porque eu vou saber se estou treinando mais peito se o meu foco for justamente peito) 

4. Tela de exercícios:
Aqui é onde vai ter todos os exercícios pre cadastrados e qual musculo ele afeta. Talvez seja interessante colocar o peso máximo (PR) apenas para consultar e quando o usuário colocar o peso que fez na serie do dia. Notificar ou parabenizar porque ele conseguiu aumentar seu PR. Mas é opcional claro.

5. CUIDADOS.
- **Segurança:** Criptografia e autenticação via Login e Senha (ASP.NET Core Identity + JWT).
    
- **Modo Offline (Resiliência):** O app baixará o treino do dia e as fotos dos exercícios para um banco de dados local no celular (ex: SQLite ou WatermelonDB) quando houver Wi-Fi. Se o usuário finalizar o treino sem internet na academia, os dados são salvos localmente e sincronizados com a API (PostgreSQL) assim que a conexão for restabelecida.

- Mudar Tema claro e escuro (dracula)

FUTURO
Colocar um  “gymrats” para competir
Colocar premiação para o vencedor, Permitindo apostar. Depositando

Transformar em Saas para as pessoas comprarem series.

Colocar meu contato para entrarem em contato

Chat com IA para sugerir novos treinos, a IA pergunta o que quer focar, idade, altura

CALCULAR IMC corporal.

ANOTAR MAIS IDEIAS

-------------------------------------------------------------------------
### 📱 ESCOPO DE FUNCIONALIDADES - FITNESS APP

**1. Tela Inicial (Dashboard)**

- Mensagem de boas-vindas ("Olá Fulano, seja bem-vindo!").
    
- **Treino do Dia:** Card principal mostrando qual é o treino planejado para hoje (ao clicar, abre a execução do treino).
    
- **Calendário de Consistência:** Um calendário com "check" marcando os dias em que o usuário treinou.
    
- **Histórico Recente:** Lista rápida dos últimos 5 treinos realizados, do mais recente ao mais antigo.
    
- **Gamificação (Streak/Ofensiva):** Exibição de quantos dias ou semanas seguidas o usuário está treinando para incentivar a retenção.
    
- **Métricas de Engajamento:** Informações sobre o quanto o planejamento está sendo seguido, treino preferido e músculo mais treinado.
    
- **Volume Total:** Gráfico simples em barras mostrando a carga total (tonelagem) levantada na semana.
    
- **Card de Insight (IA):** Integração com Semantic Kernel rodando em background para gerar insights curtos (Ex: "Você bateu 3 PRs essa semana! Que tal focar em mobilidade hoje?").
    

**2. Tela de Treino (O Coração do App)**

- Listagem de todos os treinos criados, permitindo Criar, Editar, Deletar e Realizar.
    
- **Gráfico de Radar (Teia):** Visualização gráfica na Ficha de Treino mostrando o direcionamento muscular (ex: área maior para Peito e Tríceps, menor para Ombro).
    
- **Para Criar:** Escolha de exercícios pré-cadastrados ou criação de um novo (nome, foto opcional, dropdown para selecionar o músculo alvo).
    
- **Para Editar:** Alteração padrão dos exercícios da Ficha. Ao salvar, reflete apenas nos _próximos_ treinos, não no histórico passado.
    
- **Para Deletar:** Pop-up de confirmação de exclusão.
    
- **Para Realizar (Execução da Sessão):**
    
    - Exibe uma barra de progresso (% concluída baseada nos exercícios finalizados).
        
    - Lista de exercícios com funcionalidade _Drag and Drop_ para reordenar a execução daquele dia.
        
    - **Substituição Temporária:** Permite trocar um exercício por outro do _mesmo grupo muscular_ (útil se a academia estiver cheia). Essa troca e eventuais exclusões afetam **apenas a sessão do dia** (cópia temporária), mantendo a Ficha original intacta no banco de dados.
        
    - **Preenchimento de Séries:** Ao clicar no exercício, abre um painel para adicionar o número de séries (Preparatória, Aquecimento, 1ª, 2ª, etc.). Ao lado de cada série, campos para preencher os KG e repetições realizadas.
        
    - Exibição do PR (Personal Record) do usuário como um "alvo" abaixo da foto do exercício.
        
    - Metadados: Mostrar a data e quanto tempo durou a execução daquele treino.
        

**3. Tela de Planejamento**

- O usuário escolhe o modelo de planejamento (Semanal ou Mensal).
    
- Organização de qual treino será feito em qual dia da semana. É uma tela flexível e aberta, pois **ela é quem dita o objetivo do usuário**.
    
- **Análise Geral:** Painel mostrando quais músculos estão sendo mais exigidos e quais estão com baixo volume com base no planejamento montado.
    
- **Alerta de Desequilíbrio (IA):** O sistema analisa o planejamento e sugere correções (Ex: _"Seu volume de quadríceps está ideal, mas você não tem nenhum exercício isolado para isquiotibiais (posterior). Deseja adicionar a Cadeira Flexora?"_).
    
- _(Roadmap Futuro)_: Adição de uma nova tela com um Chat de IA para conversar e solicitar sugestões de mudanças complexas no planejamento ou nos treinos.
    

**4. Tela de Exercícios (Biblioteca)**

- Lista de todos os exercícios pré-cadastrados indicando qual músculo é afetado.
    
- **Gestão de PR (Personal Record):** O PR base é digitado manualmente pelo próprio usuário nesta tela.
    
- **Notificação Assíncrona (RabbitMQ):** Toda vez que o usuário finaliza um treino (Sessão), uma fila processa em background os pesos levantados no dia, compara com o PR histórico e, se o usuário bateu o próprio recorde, atualiza o PR no banco e dispara uma notificação parabenizando-o.
    

**5. Cuidados, Segurança e Infraestrutura**

- **Segurança:** Criptografia e autenticação via Login e Senha (ASP.NET Core Identity + JWT).
    
- **Modo Offline (Resiliência):** O app baixará o treino do dia e as fotos dos exercícios para um banco de dados local no celular (ex: SQLite ou WatermelonDB) quando houver Wi-Fi. Se o usuário finalizar o treino sem internet na academia, os dados são salvos localmente e sincronizados com a API (PostgreSQL) assim que a conexão for restabelecida.