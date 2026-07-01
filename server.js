/**
 * Servidor Node.js + Express para a tela de login do Sofascore.
 *
 * IMPORTANTE: os usuários são guardados em memória (array "users"),
 * apenas para fins de estudo/demonstração. Ao reiniciar o servidor,
 * todos os cadastros feitos em runtime são perdidos.
 * Em um projeto real, troque isso por um banco de dados
 * (MongoDB, PostgreSQL, MySQL, etc.).
 */

const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'chave-secreta-apenas-para-estudo';

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// "Banco de dados" em memória, com um usuário de teste já cadastrado.
// email: teste@sofascore.com | senha: 123456
const users = [
  {
    id: 1,
    nome: 'Usuário Teste',
    email: 'teste@sofascore.com',
    senhaHash: bcrypt.hashSync('123456', 10)
  }
];

// ---------- ROTA DE LOGIN ----------
app.post('/api/login', async (req, res) => {
  const { email, senha } = req.body;

  if (!email || !senha) {
    return res.status(400).json({ message: 'Email e senha são obrigatórios.' });
  }

  const user = users.find(u => u.email.toLowerCase() === String(email).toLowerCase());

  if (!user) {
    return res.status(401).json({ message: 'Email ou senha incorretos.' });
  }

  const senhaValida = await bcrypt.compare(senha, user.senhaHash);

  if (!senhaValida) {
    return res.status(401).json({ message: 'Email ou senha incorretos.' });
  }

  const token = jwt.sign(
    { id: user.id, email: user.email },
    JWT_SECRET,
    { expiresIn: '2h' }
  );

  return res.json({
    message: 'Login realizado com sucesso.',
    token,
    nome: user.nome
  });
});

// ---------- ROTA DE CADASTRO ("Criar conta") ----------
app.post('/api/register', async (req, res) => {
  const { nome, email, senha } = req.body;

  if (!email || !senha) {
    return res.status(400).json({ message: 'Email e senha são obrigatórios.' });
  }

  if (senha.length < 6) {
    return res.status(400).json({ message: 'A senha deve ter no mínimo 6 caracteres.' });
  }

  const existente = users.find(u => u.email.toLowerCase() === String(email).toLowerCase());
  if (existente) {
    return res.status(409).json({ message: 'Já existe uma conta com esse email.' });
  }

  const senhaHash = await bcrypt.hash(senha, 10);
  const novoUsuario = {
    id: users.length + 1,
    nome: nome || 'Usuário',
    email,
    senhaHash
  };
  users.push(novoUsuario);

  return res.status(201).json({ message: 'Conta criada com sucesso.' });
});

// ---------- ROTA PROTEGIDA DE EXEMPLO ----------
// Mostra como validar o token JWT em uma rota que precise de login.
app.get('/api/perfil', (req, res) => {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.replace('Bearer ', '');

  if (!token) {
    return res.status(401).json({ message: 'Token não informado.' });
  }

  try {
    const payload = jwt.verify(token, JWT_SECRET);
    const user = users.find(u => u.id === payload.id);
    return res.json({ id: user.id, nome: user.nome, email: user.email });
  } catch (err) {
    return res.status(401).json({ message: 'Token inválido ou expirado.' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
  console.log(`Usuário de teste -> email: teste@sofascore.com | senha: 123456`);
});
