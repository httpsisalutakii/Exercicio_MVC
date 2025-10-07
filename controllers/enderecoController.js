const Endereco = require('../models/Endereco');

const enderecoController = {
    // Listar todos
    listarTodos: async (req, res) => {
        const enderecos = await Endereco.findAll();
        res.render('enderecos', { enderecos });
    },

    // Exibir formulário de cadastro
    exibirFormularioCadastro: (req, res) => {
        res.render('novo-endereco');
    },

    // Salvar novo endereço
    salvarEndereco: async (req, res) => {
        const { rua, numero, bairro, cidade, estado, cep } = req.body;
        await Endereco.create({ rua, numero, bairro, cidade, estado, cep });
        res.redirect('/enderecos');
    },

    // Exibir formulário de edição
    exibirFormularioEdicao: async (req, res) => {
        const { id } = req.params;
        const endereco = await Endereco.findByPk(id);
        res.render('editar-endereco', { endereco });
    },

    // Atualizar endereço
    atualizarEndereco: async (req, res) => {
        const { id } = req.params;
        const { rua, numero, bairro, cidade, estado, cep } = req.body;
        await Endereco.update({ rua, numero, bairro, cidade, estado, cep }, { where: { id } });
        res.redirect('/enderecos');
    },

    // Deletar endereço
    deletarEndereco: async (req, res) => {
        const { id } = req.params;
        await Endereco.destroy({ where: { id } });
        res.redirect('/enderecos');
    }
};

module.exports = enderecoController;