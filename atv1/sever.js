const express = require('express');
const sever = express();
const PORT = 8081;
//---------------------------------------------------------------------------\\
sever.get("/subtracao/:numum/:numdois", (req, res)=>{

    try {
        
        const {numum} = req.params;
        const {numdois} = req.params;

        if (numum, numdois == undefined || numum, numdois == ""|| isNaN(numdois)|| isNaN(numum)){
            return res.status(400).send("Preenche esse negocio ai certinho");
        }

        const resultado = parseFloat(numum)-parseFloat(numdois);

        res.status(200).send(`A subitraçao dos dois numero é igual ha ${resultado}`);

    } catch (error) {

        console.error("Encontramos um erro:", error);
        res.status(500).send("Erro inteno no servidor")
    
    }
});
//---------------------------------------------------------------------------\\
sever.get("/soma/:numum/:numdois", (req, res)=>{

    try {
        
        const {numum} = req.params;
        const {numdois} = req.params;

        if (numum, numdois == undefined || numum, numdois == ""|| isNaN(numdois)|| isNaN(numum)){
            return res.status(400).send("Preenche esse negocio ai certinho");
        }

        const resultado = parseFloat(numum)+parseFloat(numdois);

        res.status(200).send(`A subitraçao dos dois numero é igual ha ${resultado}`);

    } catch (error) {

        console.error("Encontramos um erro:", error);
        res.status(500).send("Erro inteno no servidor")
    
    }
});
//---------------------------------------------------------------------------\\
sever.get("/multiplicacao/:numum/:numdois", (req, res)=>{

    try {
        
        const {numum} = req.params;
        const {numdois} = req.params;

        if (numum, numdois == undefined || numum, numdois == ""|| isNaN(numdois)|| isNaN(numum)){
            return res.status(400).send("Preenche esse negocio ai certinho");
        }

        const resultado = parseFloat(numum)*parseFloat(numdois);

        res.status(200).send(`A subitraçao dos dois numero é igual ha ${resultado}`);

    } catch (error) {

        console.error("Encontramos um erro:", error);
        res.status(500).send("Erro inteno no servidor")
    
    }
});
//---------------------------------------------------------------------------\\
sever.get("/divisao/:numum/:numdois", (req, res)=>{

    try {
        
        const {numum} = req.params;
        const {numdois} = req.params;

        if (numum, numdois == undefined || numum, numdois == ""|| isNaN(numdois)|| isNaN(numum)){
            return res.status(400).send("Preenche esse negocio ai certinho");
        }

        const resultado = parseFloat(numum)/parseFloat(numdois);

        res.status(200).send(`A subitraçao dos dois numero é igual ha ${resultado}`);

    } catch (error) {

        console.error("Encontramos um erro:", error);
        res.status(500).send("Erro inteno no servidor")
    
    }
});

sever.listen(PORT, ()=> {
    console.log(`servidor rodando em http://localhost:${PORT}`);
});
    