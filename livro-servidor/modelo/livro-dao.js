// Importa o modelo Livro definido em livro-schema.js
const Livro = require('./livro-schema');

// Função assíncrona para obter todos os livros
const obterLivros = async () => {
    return await Livro.find(); // Retorna todos os documentos da coleção
};

// Função assíncrona para incluir (adicionar) um novo livro
const incluir = async (livro) => {
    return await Livro.create(livro); // Cria um novo documento
};

// Função assíncrona para excluir um livro pelo _id
const excluir = async (codigo) => {
    return await Livro.deleteOne({ _id: codigo }); // Exclui um documento
};

// Exporta as funções no padrão de módulo do Node.js
module.exports = {
    obterLivros,
    incluir,
    excluir
};