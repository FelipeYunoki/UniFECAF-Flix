const conexao = require('../config/database');

async function listarTodos() {
    const [filmes] = await conexao.query(
        'SELECT * FROM filmes'
    );

    return filmes;
}

async function buscarPorId(id) {
    const [filmes] = await conexao.query(
        'SELECT * FROM filmes WHERE id = ?',
        [id]
    );

    return filmes[0];
}

async function filtrar(nome) {
    const pesquisa = `%${nome}%`;

    const [filmes] = await conexao.query(
        'SELECT * FROM filmes WHERE nome LIKE ? OR sinopse LIKE ?',
        [pesquisa, pesquisa]
    );

    return filmes;
}

module.exports = {
    listarTodos,
    buscarPorId,
    filtrar
};
