const conexao = require('./src/config/database');

async function testarConexao() {
    try {
        const [resultado] = await conexao.query('SELECT * FROM filmes');

        console.log('Conexão com MySQL realizada com sucesso!');
        console.log('Filmes encontrados:', resultado);

    } catch (erro) {
        console.error('Erro ao conectar com o banco:', erro.message);

    } finally {
        await conexao.end();
    }
}

testarConexao();
