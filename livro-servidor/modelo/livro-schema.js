// Importa a conexão com o MongoDB (mongoose)
const banco = require('./conexao');

// Define o schema do Livro conforme o enunciado
const LivroSchema = new banco.Schema({
    _id: {
        type: banco.Schema.Types.ObjectId,
        auto: true // Gera automaticamente o ObjectId
    },
    titulo: {
        type: String,
        required: true
    },
    codEditora: {
        type: Number,
        required: true
    },
    resumo: {
        type: String,
        required: true
    },
    autores: [{
        type: String,
        required: true
    }]
});

// Associa o schema à coleção "livros"
const Livro = banco.model('livros', LivroSchema);

// Exporta o modelo no padrão de módulo do JavaScript
module.exports = Livro;