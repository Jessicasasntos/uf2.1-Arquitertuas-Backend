# Relatório - Ficha 1

## Missão 3: Testar como cliente

1. **`GET /`**
   - Código de estado: [304]
   - Content-Type: [document]
2. **`GET /horario`**
   - Código de estado: [200]
   - Content-Type: [document]
3. **`GET /campos`**
   - Código de estado: [200]
   - Content-Type: [document]
4. **`GET /reservas`**
   - Código de estado: [404]
   - Content-Type: [document]

## Missão 4: O Relatório

1. A analogia:
   No polidesportivo, quem é o cliente, quem é o empregado (a API), o que é o menu e o que é a cozinha? E o que vai ser a despensa, mais à frente na UF?
   Resposta: O cliente é quem faz o pedido, o empregado é a API (o servidor Express): recebe o pedido, leva-o à cozinha e devolve a resposta. 
   O menu são as rotas disponíveis, ou seja, o que se pode pedir (ex.: `GET /campos`). A cozinha é o código do servidor que trata o pedido e
    prepara a resposta. A despensa vai ser a base de dados, onde ficam guardados os dados (campos, reservas, etc.).

2. O npm:
   O que fez o `npm init -y`, e o que fez o `npm install express`? Que ficheiros e pastas apareceram?
   Resposta: O `npm init -y` criou o ficheiro `package.json` com as configurações base do projeto, sem fazer perguntas 
   (o `-y` aceita tudo por defeito). O `npm install express` descarregou o Express e acrescentou-o às `dependencies` 
   do `package.json`. Apareceram a pasta `node_modules`, com o Express e as dependências dele, e 
   o ficheiro `package-lock.json`, que regista as versões exatas instaladas.

3. O `.gitignore`:
   Porque é que a pasta `node_modules` não vai para o GitHub, e como é que outra pessoa consegue pôr o vosso projeto a funcionar sem ela?
   Resposta: Resposta: A pasta `node_modules` é muito pesada e pode ser recriada a qualquer momento, por isso não vale a pena enviá-la
   para o GitHub. Quem clonar o projeto só precisa de correr `npm install`. O npm lê o `package.json` e o `package-lock.json` e volta
   a descarregar tudo o que é preciso.

4. O 404:
   Porque é que `/reservas` dá `404`? Quem escreveu essa resposta, se vocês não escreveram nenhuma rota para ela?
   Resposta: Dá `404` porque não existe nenhuma rota definida para `/reservas`. A resposta foi escrita pelo próprio 
   Express: quando nenhuma rota corresponde ao pedido, ele devolve automaticamente um `404` com a mensagem "Cannot GET /reservas".

5. A porta:
   O que acontecia se pusessem o polidesportivo na porta 8080 com o servidor da cafeteria ligado? Porque é que o `npm run dev` é melhor do que o `node index.js` enquanto programam?
   Resposta: Dava erro (`EADDRINUSE`), porque a porta 8080 já estava ocupada pelo servidor da cafeteria e dois servidores não podem usar a mesma porta ao mesmo tempo.
   O `npm run dev` corre `node --watch`, que reinicia o servidor sozinho sempre que guardamos uma alteração no código. Com `node index.js` teríamos de parar e voltar
   a arrancar o servidor à mão sempre que mudássemos alguma coisa.
