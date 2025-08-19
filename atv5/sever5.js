const express = require('express');
const app = express();
const PORT = 8081;  

app.get("/saudacao/:nome", (req, res) =>{
    try {
        const {nome} = req.params;
        const {hora} = req.query;

        if (nome == undefined || nome == "" || !isNaN(nome)) {
            return res.status(400).send(`Campo de nome obrigatórios não preenchidos!`)
        } 

        if (hora == undefined || hora == "" || isNaN(hora)) {
            return res.status(400).send(`Campos de horas obrigatórios não preenchidos!`)
        } 

        if (parseInt(hora) >= 6 && parseInt(hora)<=12){
            res.status(200).send(`<h1>Bom dia, ${nome}!</h1>`)
        }

        if (parseInt(hora) >= 13  && parseInt(hora) <= 18){
            res.status(200).send(`<h1>Boa tarde, ${nome}!</h1>`)
        }

        if (parseInt(hora) >= 19  && parseInt(hora) <= 23 || parseInt(hora)>=0 && parseInt(hora)<= 5){
            res.status(200).send(`<h1>Boa Noite, ${nome}!</h1>`)
        }
       

    } catch (error) {
        console.error("Erro capturado", error);
            res.status(500).send("Erro interno no servidor!")
    }
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
})