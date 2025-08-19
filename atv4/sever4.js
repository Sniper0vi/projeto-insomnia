const express = require("express");
const app = express();
const PORT = 8081;


app.get("/ano/:ano", (req, res) => {
    
    try {
        
        function isBissexto(ano) {
          return (ano % 4 === 0 && ano % 100 !== 0) || (ano % 400 === 0);
        }
        
        const ano = parseInt(req.params.ano);
      
        if (isNaN(ano)) {
          return res.send("Por favor, informe um ano válido.");
        }
      
        if (isBissexto(ano)) {
          res.send(`O ano ${ano} é bissexto`);
        } else {
          res.send(`O ano ${ano} não é bissexto`);
        }

    } catch (error) {

    }

});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});

