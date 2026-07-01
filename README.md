# Sofascore Login (Node.js + Express)

Projeto de estudo: tela de login (front-end estático) conectada a um back-end
em Node.js/Express, com autenticação via JWT.

## Como rodar

```bash
# 1. Entrar na pasta do projeto
cd sofascore-login

# 2. Instalar dependências
npm install

# 3. Iniciar o servidor
npm start
```

Depois abra **http://localhost:3000** no navegador.

## Usuário de teste já cadastrado

- **Email:** teste@sofascore.com
- **Senha:** 123456

## Rotas da API

| Método | Rota            | Descrição                                   |
|--------|-----------------|----------------------------------------------|
| POST   | /api/login      | Recebe `{ email, senha }`, retorna um token JWT |
| POST   | /api/register   | Recebe `{ nome, email, senha }`, cria um usuário novo |
| GET    | /api/perfil     | Rota protegida — precisa do header `Authorization: Bearer <token>` |

## Observações importantes

- Os usuários ficam guardados **em memória** (um array dentro de `server.js`).
  Isso é só para fins didáticos: ao reiniciar o servidor (`npm start` de novo),
  qualquer conta criada em `/api/register` é perdida.
- Para um projeto real, troque o array `users` por um banco de dados
  (MongoDB, PostgreSQL, MySQL...) e nunca deixe o `JWT_SECRET` fixo no código —
  use variáveis de ambiente (arquivo `.env`).
- Os botões "Fazer login com Google" e "Fazer login com Facebook" estão
  apenas simulados (mostram um toast). Para funcionar de verdade, seria
  necessário configurar OAuth2 com as respectivas plataformas.
