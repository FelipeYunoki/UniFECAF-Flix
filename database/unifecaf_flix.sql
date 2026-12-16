CREATE DATABASE IF NOT EXISTS unifecaf_flix;

USE unifecaf_flix;

CREATE TABLE IF NOT EXISTS filmes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    sinopse TEXT NOT NULL,
    genero VARCHAR(100),
    ano INT,
    diretor VARCHAR(150)
);

INSERT INTO filmes (nome, sinopse, genero, ano, diretor)
VALUES
('Interestelar', 'Um grupo de astronautas viaja pelo espaço em busca de um novo lar para a humanidade.', 'Ficção Científica', 2014, 'Christopher Nolan'),

('A Origem', 'Um especialista em espionagem corporativa invade os sonhos das pessoas.', 'Ficção Científica', 2010, 'Christopher Nolan'),

('Titanic', 'Dois jovens de classes sociais diferentes se apaixonam durante uma viagem de navio.', 'Romance', 1997, 'James Cameron'),

('Avatar', 'Um ex-fuzileiro participa de uma missão em um planeta habitado por seres alienígenas.', 'Ficção Científica', 2009, 'James Cameron'),

('O Rei Leão', 'Um jovem leão precisa enfrentar seu passado para assumir seu lugar como rei.', 'Animação', 1994, 'Roger Allers');
