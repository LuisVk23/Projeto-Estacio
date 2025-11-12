const banco = require('mongoose');

const options = {
    useUnifiedTopology: true,
    useNewUrlParser: true
};

// Conecta ao banco MongoDB local (ou troque pela sua URI do Atlas)
banco.connect('mongodb://localhost:27017/livraria', options)
    .then(() => console.log('✅ Conectado ao MongoDB!'))
    .catch(err => console.error('❌ Erro ao conectar ao MongoDB:', err));

module.exports = banco;