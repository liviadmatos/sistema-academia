⚡ ProShape - Sistema de Gestão de Academia
O ProShape é uma plataforma administrativa desenvolvida para gerenciar o fluxo de alunos de uma academia. O sistema permite o controle total de cadastros, monitoramento de status de matrícula e autenticação segura para administradores.

🚀 Funcionalidades
Autenticação Administrativa: Sistema de login seguro com geração e validação de tokens JWT para proteger os dados.

Gestão de Alunos (CRUD):

Cadastro de novos alunos com validação de CPF.

Listagem em tempo real integrada à API.

Edição de informações existentes.

Exclusão de registros do banco de dados.

Interface Responsiva: Design moderno e adaptável para dispositivos móveis e desktops.

Filtros de Status: Organização de alunos por categorias: Ativo, Inativo ou Suspenso.

🛠️ Tecnologias Utilizadas
Front-end: HTML5, CSS3 (Custom Properties e Keyframe Animations) e JavaScript (ES6+).

Back-end: Python com Flask (integração via Fetch API).

Banco de Dados: Firebase / SQL.

Hospedagem: Vercel.

📂 Estrutura do Projeto
Plaintext
├── index.html      # Estrutura principal e telas de login/admin
├── adm.css         # Estilização, animações e responsividade
├── adm.js          # Lógica de consumo da API e manipulação do DOM
└── README.md       # Documentação do projeto
🔧 Como Executar o Projeto
Clonar o repositório:

Bash
git clone https://github.com/seu-usuario/pro-shape.git
Configurar a API:

No arquivo adm.js, certifique-se de que a constante API_BASE_URL aponta para o endereço correto do seu servidor backend.

Abrir o Front-end:

Basta abrir o arquivo index.html em qualquer navegador moderno ou utilizar a extensão Live Server no VS Code.

👩‍💻 Desenvolvido por
Ana Beatriz e Lívia