const express = require(`express`);
const app = express();
const PORT = 8081
const fs = require("fs");

app.use(express.json());
app.post(`/alunos`, (req, res) => {
    try {
        const { nome, notas } = req.body.alunos;

        if (nome == null || nome == undefined || nome == " ") {//undefined => um valor indefinido. 
            return res.status(400).send(`Campos obrigatorios não prenchido`);


        }
        if (notas.length == 0) {//Notas podem chegar ao 0. 
            return res.status(400).json({ message: `Nenhuma nota válida` });
        }
        let soma = 0

        notas.forEach(nota => {//forEach => for = para Each = cada --- Para cada norta.
            soma += nota // += valor que esta em soma e somar com nota. 
        });

        let media = soma / notas.length;

        let situacao = media >= 6 ? "Aprovado" : "Reprovado";//? => operador tenario -- realizar uma consição na mesma linha 

        const resposta = {
            nome: nome,
            media: media,
            situacao: situacao
        }

        res.status(201).json(resposta);
    } catch (error) {
        console.error(`Erro`, error);
        res.status(500).json({ errorMessage: error });
    }
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})