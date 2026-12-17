# Visualizador de Perfil do GitHub

Aplicação web que consulta a API pública do GitHub e apresenta informações de um perfil e seus repositórios em uma interface responsiva.

## ✨ Funcionalidades

- Busca de perfil pelo nome de usuário do GitHub.
- Exibição de avatar, nome, biografia, seguidores e pessoas seguidas.
- Exibição de até 10 repositórios, com estrelas, forks, watchers e linguagem principal.
- Acesso ao repositório ao clicar em seu card.
- Indicador de carregamento e mensagens para usuário não encontrado ou falha na consulta.

## 🛠️ Tecnologias

- HTML5
- CSS3
- JavaScript com módulos ES
- API REST pública do GitHub

## 🔌 API utilizada

Os dados são consultados nos endpoints públicos:

- Perfil: `https://api.github.com/users/{usuario}`
- Repositórios: `https://api.github.com/users/{usuario}/repos?per_page=10&sort=created`

As requisições não usam token de autenticação e estão sujeitas aos limites de uso da API do GitHub.

## 📁 Estrutura do projeto

```text
.
├── index.html
├── README.md
└── src
    ├── css
    │   ├── animations.css
    │   ├── reset.css
    │   ├── responsive.css
    │   └── styles.css
    └── js
        ├── githubApi.js
        ├── index.js
        └── profileView.js
```

- `src/js/githubApi.js`: consulta os dados do perfil e os repositórios.
- `src/js/index.js`: controla a busca, carregamento e tratamento de erros.
- `src/js/profileView.js`: renderiza as informações na página.
- `src/css/`: estilos base, visuais, animações e regras responsivas.
