const validaDadosProduto = (req, res, next) => {
    const { nome, preco, quantidade } = req.body;

    if (!nome || preco == null || quantidade == null) {
        return res.status(400).send('Os campos nome, preço e quantidade são obrigatórios.');
    }

    if (typeof preco !== 'number' || typeof quantidade !== 'number') {
        return res.status(400).send('Preço e quantidade devem ser números.');
    }

    next();
};

module.exports = { validaDadosProduto };