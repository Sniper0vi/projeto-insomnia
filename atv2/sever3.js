const express = require('express');
const sever = express();
const port = 8081;

sever.get('/calculadora', (req, res) => {

    try {

        const { operacao, numUm, numDois } = req.query;
      
      
        if (isNaN(numUm) || isNaN(numDois)) {
          return res.send('Erro: os parâmetros devem ser números.');
        }
      
        let resultado;
      
        switch (operacao) {

          case 'soma':
            resultado = numUm + numDois;
            break;

          case 'subtracao':
            resultado = numUm - numDois;
            break;

          case 'multiplicacao':
            resultado = numUm * numDois;
            break;

          case 'divisao':
            if (numDois === 0) {
              return res.send('Erro: divisão por zero não é permitida.');
            }

            resultado = numUm / numDois;
            break;

          default:
            return res.send('Erro: operação inválida. Use soma, subtracao, multiplicacao ou divisao.');
        }
      
        res.send(`O resultado é: ${resultado}`);

    } catch (error) {

    }
      });

    

sever.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});