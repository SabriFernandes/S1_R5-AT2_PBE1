const express = require(`express`);
const app = express();
const PORT = 8081
const fs = require("fs");

app.use(express.json());
app.post(`/soma`, (req, res) => {
    try {
        const { numeros } = req.body;

        let soma = numeros.reduce((acumulador, numeroCorrente) => {
            if (isNaN(numeroCorrente)) {
                return res.status(400).json({ message: "O valor esta invalido" })
            }
            return acumulador + numeroCorrente

        }, 0)//acumulador => acumular o valor total

        res.status(201).json({resultado: soma});

    } catch (error) {
        console.error(`Erro`, error);
        res.status(500).json({ errorMessage: error });
    }
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})