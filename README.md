# Sistema de Login (HTML, CSS e JavaScript)

Projeto front-end simples com fluxo de:

- cadastro de usuário
- login
- acesso ao painel
- logout

Os dados são persistidos no `localStorage` do navegador (sem backend).

## Tecnologias

- HTML5
- CSS3
- JavaScript (vanilla)

## Estrutura

- `index.html`: tela de login
- `cadastro.html`: tela de cadastro
- `painel.html`: tela protegida (após login)
- `style.css`: estilos e layout das telas
- `script.js`: regras de cadastro, login, sessão e logout

## Como executar

1. Baixe/cloque o projeto.
2. Abra o arquivo `index.html` no navegador.
3. Se não tiver usuário, clique em **Cadastre-se**.
4. Faça login e acesse o painel.

## Fluxo de funcionamento

### 1) Cadastro

- Valida campos obrigatórios.
- Confirma se as senhas são iguais.
- Verifica se o e-mail já existe.
- Salva usuário em `localStorage` na chave `usuarios`.

### 2) Login

- Valida e-mail e senha.
- Procura usuário em `usuarios`.
- Salva usuário logado em `usuarioLogado`.
- Redireciona para `painel.html`.

### 3) Painel e logout

- Se não houver `usuarioLogado`, redireciona para `index.html`.
- Exibe nome do usuário logado.
- No logout, remove `usuarioLogado` e volta ao login.

## Dados usados no localStorage

- `usuarios`: array de objetos no formato:

```json
[
  {
    "nome": "Nome do usuário",
    "email": "email@exemplo.com",
    "senha": "123456"
  }
]
```

- `usuarioLogado`: objeto do usuário autenticado.

## Limitações atuais

- Projeto sem backend e sem banco real.
- Senha armazenada em texto puro no `localStorage` (apenas para estudo).
- Não há recuperação de senha.

## Próximos passos sugeridos

1. Integrar com API/back-end real.
2. Salvar senha com hash no servidor.
3. Adicionar validações mais robustas de senha e e-mail.
4. Incluir testes automatizados para regras de autenticação.

## Licença

Uso livre para estudo e evolução do projeto.
