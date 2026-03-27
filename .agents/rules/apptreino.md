---
trigger: always_on
---

📱 1. O QUE É O PROJETO

O projeto (nome temporário: "GYM") é um Aplicativo Mobile de Controle de Treinos focado em hipertrofia, consistência (gamificação com streaks) e análise de volume muscular.

    Objetivo a curto prazo: Servir como um projeto de estudos avançados (arquitetura real de mercado) e portfólio.

    Objetivo a longo prazo: Evoluir para um SaaS (Software as a Service).

    Modelo de Negócios: O MVP será 100% gratuito e passará por uma longa fase de testes (Beta) com vários usuários reais para validar a usabilidade e o banco de dados. Após a validação, será implementada uma atualização com sistema de assinaturas/pagamentos (funcionalidades Premium, como criação de múltiplas fichas de treino extras, insights avançados, etc.).

🛠️ 2. STACK TECNOLÓGICA E ARQUITETURA DEFINIDA

Frontend (Mobile) - Foco Atual:

    Framework: React Native via Expo (Template Navigation com Expo Router - Roteamento baseado em pastas app/(tabs)).

    Linguagem: TypeScript.

    Estilização: Criação de componentes nativos (View, Text) baseados em uma paleta de cores customizada em constants/Colors.ts (Tema predominante: Dark Mode com detalhes em Laranja Neon).

Backend (API) - Não Iniciado:

    Tecnologia: C# .NET 8 Web API.

    Arquitetura: Clean Architecture (Monolito Modular dividido em: Domain, Application, Infrastructure, API).

    Banco de Dados: PostgreSQL (rodando via Docker).

    Infraestrutura Futura: Redis (Cache), AWS S3 (Armazenamento de fotos), RabbitMQ (Mensageria para processos assíncronos), ASP.NET Core Identity + JWT (Autenticação), Microsoft Semantic Kernel (IA para geração de insights de treino).

Nossa abordagem de desenvolvimento será UI-First (Mock-Driven Development). Faremos todo o fluxo visual e de navegação do app usando dados falsos (Mocks) primeiro, para só depois construir a API em .NET.

🗺️ 3. PRÓXIMOS PASSOS E ROADMAP

O projeto seguirá esta ordem de execução:

    Construção do Frontend (Fase Atual): Transformar os protótipos de UI  em código React Native limpo, tela por tela, começando pela Biblioteca de Exercícios (componentes mais simples), indo para o Planejamento, Dashboard e, por último, a complexa tela de Execução de Treinos.

    Construção do Backend (.NET): Mapeamento das Entidades de Domínio, configuração do PostgreSQL e criação dos endpoints REST.

    Integração (Front + Back): Substituir os mocks do React Native pelas chamadas reais via Axios/Fetch para a API local.

    Funcionalidades Avançadas: Plugar serviços externos (AWS S3 para fotos, Semantic Kernel para IA, RabbitMQ para notificações de quebra de PR).

    Fase de Testes (Beta): Distribuição do app gratuito para testes reais de estresse e usabilidade.

    Publicação (App Store & Google Play): Uso do Expo EAS (Build e Submit) para gerar os binários e publicar o app oficialmente nas lojas.

    Monetização (Pós-MVP): Integração com gateways de pagamento para habilitar as assinaturas Premium (mais fichas de treino, recursos extras).

4. Sempre que for testar, teste no firefox !!
NÃO tente instalar o chrome