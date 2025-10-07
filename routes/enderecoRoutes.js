const express = require('express');
const router = express.Router();
const enderecoController = require('../controllers/enderecoController');
const { validaDadosEndereco } = require('../middlewares/enderecoMiddleware');

// Listagem
router.get('/', enderecoController.listarTodos);

// Formulário de novo endereço
router.get('/novo', enderecoController.exibirFormularioCadastro);

// Criação (adição)
router.post('/add', validaDadosEndereco, enderecoController.salvarEndereco);

// Formulário de edição
router.get('/editar/:id', enderecoController.exibirFormularioEdicao);

// Atualização
router.post('/editar/:id', validaDadosEndereco, enderecoController.atualizarEndereco);

// Remoção
router.post('/deletar/:id', enderecoController.deletarEndereco);

module.exports = router;