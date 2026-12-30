# Relatório - Ficha 2


1. `req.query` e `req.params`:
   Qual é a diferença entre `/api/viagens?destino=Fogo` e `/api/viagens/1`? Como é que cada valor chega à rota, e de que tipo é?
   Resposta:
   O `/api/viagens?destino=Fogo` filtra a lista e mostra só as viagens para o Fogo. 
   O `/api/viagens/1` mostra uma só viagem, a que tem o id 1. 
   O destino chega em `req.query.destino` e o id chega em `req.params.id`. Os dois chegam como texto (string), por isso usei 
   `Number()` para converter o id em número.

2. O `return`:
   O que acontecia na rota `/api/viagens/:id` se se esquecessem do `return` depois do `404`?
   Resposta: O programa enviava o `404`, mas a rota não parava ali. Continuava até ao `res.json(viagemencontrada)` e tentava 
   responder outra vez. Como só se pode responder uma vez a cada pedido, aparecia um erro no terminal ("Cannot set headers
    after they are sent to the client").

3. O `break`:
   Para que serve o `break` na procura de uma viagem? O resultado mudava sem ele? E a rapidez, com 5000 viagens?
   Resposta:  O `break` para o ciclo quando a viagem é encontrada. Sem ele, o resultado era o mesmo, porque cada id só existe uma vez.
   Mas era mais lento: com 5000 viagens, se a certa fosse a primeira, o ciclo ainda via as outras 4999 sem necessidade.

4. Acumulador e contador:
   Qual é a diferença entre os dois? Que exemplos de cada usaram nesta ficha?
   Resposta: O contador soma sempre 1 e serve para contar. O acumulador soma um valor que pode ser diferente em cada volta. 
   Nesta ficha, usei o contador `esgotadas` (`esgotadas++`) e o acumulador `lugaresLivres` (`lugaresLivres += viagem.lugares`)

5. Um `200` vazio ou um `404`:
   Porque é que `?destino=Brava` responde `200` com 0 viagens, e `?destino=Sal` responde `404`?
   Resposta: Há uma viagem para a Brava, mas está esgotada. O destino existe, por isso a resposta é `200` com 0 viagens.
   Para o Sal não há nenhuma viagem na lista, por isso a resposta é `404`, que quer dizer "não encontrado".