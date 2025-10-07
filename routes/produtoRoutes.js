const express = require('express');
const router = express.Router();
const produtoController = require('../controllers/produtoController');
const { validaDadosProduto } = require('../middlewares/produtoMiddleware');

// Listagem
router.get('/', produtoController.listarTodos);

// Formulário de novo produto
router.get('/novo', produtoController.exibirFormularioCadastro);

// Criação (adição)
router.post('/add', validaDadosProduto, produtoController.salvarProduto);

// Formulário de edição
router.get('/editar/:id', produtoController.exibirFormularioEdicao);

// Atualização
router.post('/editar/:id', validaDadosProduto, produtoController.atualizarProduto);

// Remoção
router.post('/deletar/:id', produtoController.deletarProduto);

module.exports = router;