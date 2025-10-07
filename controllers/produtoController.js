const Produto = require('../models/Produto');

const produtoController = {
    // Listar todos
    listarTodos: async (req, res) => {
        const produtos = await Produto.findAll();
        res.render('produtos', { produtos });
    },

    // Exibir formulário de cadastro
    exibirFormularioCadastro: (req, res) => {
        res.render('novo-produto');
    },

    // Salvar novo produto
    salvarProduto: async (req, res) => {
        const { nome, descricao, preco, quantidade } = req.body;
        await Produto.create({ nome, descricao, preco, quantidade });
        res.redirect('/produtos');
    },

    // Exibir formulário de edição
    exibirFormularioEdicao: async (req, res) => {
        const { id } = req.params;
        const produto = await Produto.findByPk(id);
        res.render('editar-produto', { produto });
    },

    // Atualizar produto
    atualizarProduto: async (req, res) => {
        const { id } = req.params;
        const { nome, descricao, preco, quantidade } = req.body;
        await Produto.update({ nome, descricao, preco, quantidade }, { where: { id } });
        res.redirect('/produtos');
    },

    // Deletar produto
    deletarProduto: async (req, res) => {
        const { id } = req.params;
        await Produto.destroy({ where: { id } });
        res.redirect('/produtos');
    }
};

module.exports = produtoController;