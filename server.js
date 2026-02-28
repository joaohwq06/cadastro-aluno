const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/form.html');
});

app.post('/cadastro', (req, res) => {

    const nome = req.body.nome;
    const idade = req.body.idade;
    const curso = req.body.curso;

    res.send(`
        <h2>Aluno Cadastrado com Sucesso!</h2>
        <p><strong>Nome:</strong> ${nome}</p>
        <p><strong>Idade:</strong> ${idade}</p>
        <p><strong>Curso:</strong> ${curso}</p>
        <br>
        <a href="/">Voltar</a>
    `);
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});