const express = require(`express`);
const app = express();
const PORT = 8081
const fs = require("fs");

app.use(express.json());
app.post(`/soma`, (req, res) => {
    try {
        const { numeros } = req.body;

        let soma = numeros.reduce((acumulador, numeroCorrente) => {
            if (!isNaN(numeroCorrente)) {//! para trocar a ordem
               

                return acumulador + numeroCorrente
                
            }
            return acumulador + 0 
        }, 0)

        res.status(201).json({resultado: soma});

    } catch (error) {
        console.error(`Erro`, error);
        res.status(500).json({ errorMessage: error });
    }
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})