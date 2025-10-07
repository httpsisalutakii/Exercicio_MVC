const express = require('express');
const app = express();
const sequelize = require('./db');

const Produto = require('./models/Produto');
const Endereco = require('./models/Endereco');

const produtosRoutes = require('./routes/produtosRoutes');
const enderecosRoutes = require('./routes/enderecosRoutes');

app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs'); 

app.use('/produtos', produtosRoutes);
app.use('/enderecos', enderecosRoutes);

const PORT = process.env.PORT || 3000;
sequelize.sync().then(() => {
    app.listen(PORT, () => {
        console.log(`Servidor rodando na porta ${PORT}`);
    });
});