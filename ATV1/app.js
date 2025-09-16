const express = require(`express`);
const app = express();
const PORT = 8081
const fs = require("fs");
//const path = require('path'); //path quando ira colocar em outra pasta; 


app.use(express.json());
app.post(`/usuarios/novo`, (req, res) => {
    try {
        const { nomeUsuario, emailUsuario, senhaUsuario } = req.body.usuarios;

        if (!fs.existsSync("./usuarios.json")) { //existsSync => Para verificar se existe. 
            fs.writeFileSync("./usuarios.json", "[]"); //writeFileSync => Escrever no arquivo se não existir vai criar;
            //[] => Para indicar que esta vazia;
        } 
        
        const usuarios = fs.readFileSync("./usuarios.json", "utf-8");
        
        const usuariosJson = JSON.parse(usuarios);
        //JSON trasforma para java scripth.

        //let usuarios = JSON.parse(data); QUANDO VEM DE UM ARQUIVO JSON
        // != para conter no minimo 3 caracteres. 

        if (nomeUsuario.length < 3) { //length vê o tamanho, propriedade;
            return res.status(400).json({ message: `O nome deve ter no mínimo 3 caracteres.` })
        }
        //usuarios = usuarios.filter(usuario => usuario.nome.toLowerCase().includes(nomeUsuario.toLocaleLowerCase())); {
        // res.json(`Informação invalida`);
        //filetr = filtrar; 
        //tolowerCase = deixar em minisculo; 
        //includes = ver se esta incluso o texto; 
        if (!emailUsuario.includes("@")) {
            //includes é uma função
            // !=inverter de falso para verdadeiro;

            return res.status(400).json({ message: `O email não contem @.` })
        }
        if (senhaUsuario.length < 4) {
            return res.status(400).json({ message: `a senha é invalido` })
        }

        const novoUsuario = {
            nomeUsuario: nomeUsuario,
            emailUsuario: emailUsuario,
            senhaUsuario: senhaUsuario
        }

        usuariosJson.push(novoUsuario);//Puxar o conteudo para o final.

        fs.writeFileSync("./usuarios.json", JSON.stringify(usuariosJson, null, 4)); //stringify => Converte o objeto JS em JSON
//null => Que o parametro ser nulo. 
//4 => Para pular 4 espaços
        res.status(201).json({ novoUsuario: usuariosJson});


    } catch (error) {
        console.error(`Erro`, error);
        res.status(500).json({ errorMessage: error });
    }
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})