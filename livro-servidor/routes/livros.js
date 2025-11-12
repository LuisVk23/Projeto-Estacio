// Importa o Express
const express = require('express');

// Cria o roteador do Express
const router = express.Router();

// Importa as funções do livro-dao
const { obterLivros, incluir, excluir } = require('../modelo/livro-dao');

// =============================
// ROTA GET  →  /livros
// Retorna todos os livros cadastrados
// =============================
router.get('/', async (req, res) => {
    try {
        const livros = await obterLivros();
        res.status(200).json(livros); // Envia os livros em formato JSON
    } catch (erro) {
        res.status(500).json({ mensagem: '❌ Erro ao obter livros', erro });
    }
});

// =============================
// ROTA POST  →  /livros
// Inclui um novo livro
// =============================
router.post('/', async (req, res) => {
    try {
        const livro = req.body; // Recebe o livro no corpo da requisição
        await incluir(livro);
        res.status(201).json({ mensagem: '✅ Livro incluído com sucesso!' });
    } catch (erro) {
        res.status(500).json({ mensagem: '❌ Erro ao incluir livro', erro });
    }
});

// =============================
// ROTA DELETE  →  /livros/:codigo
// Exclui um livro pelo _id
// =============================
router.delete('/:codigo', async (req, res) => {
    try {
        const codigo = req.params.codigo; // Extrai o parâmetro da rota
        await excluir(codigo);
        res.status(200).json({ mensagem: '🗑️ Livro excluído com sucesso!' });
    } catch (erro) {
        res.status(500).json({ mensagem: '❌ Erro ao excluir livro', erro });
    }
});

// Exporta o roteador
module.exports = router;