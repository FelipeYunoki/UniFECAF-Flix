const filmeModel = require('../models/filmeModel');

async function listar(req, res) {
    try {
        const filmes = await filmeModel.listarTodos();

        return res.status(200).json(filmes);

    } catch (erro) {
        return res.status(500).json({
            mensagem: 'Erro ao listar filmes',
            erro: erro.message
        });
    }
}

async function buscarPorId(req, res) {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                mensagem: 'ID inválido'
            });
        }

        const filme = await filmeModel.buscarPorId(id);

        if (!filme) {
            return res.status(404).json({
                mensagem: 'Filme não encontrado'
            });
        }

        return res.status(200).json(filme);

    } catch (erro) {
        return res.status(500).json({
            mensagem: 'Erro ao buscar filme',
            erro: erro.message
        });
    }
}

async function filtrar(req, res) {
    try {
        const nome = req.query.nome;

        if (!nome || !nome.trim()) {
            return res.status(400).json({
                mensagem: 'Informe o nome para pesquisar'
            });
        }

        const filmes = await filmeModel.filtrar(nome.trim());

        return res.status(200).json(filmes);

    } catch (erro) {
        return res.status(500).json({
            mensagem: 'Erro ao filtrar filmes',
            erro: erro.message
        });
    }
}

module.exports = {
    listar,
    buscarPorId,
    filtrar
};
