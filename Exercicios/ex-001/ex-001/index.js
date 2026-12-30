// ==========================================================================
// Ficha 1 - O Servidor do Polidesportivo
// Experimentem: npm run dev e abram http://localhost:3000
// ==========================================================================


import express from "express";
const app = express();
app.use(express.json()); 


app.get ("/", (req, res) => { 
    res.send("Bem-vindos ao Polidesportivo do Bairro!");
});


app.get ("/Horario", (req, res) => { 
    res.send("Aberto todos os dias, das 8h às 22h.");
});

app.get ("/Campos", (req, res) => { 
    res.send("Relvado sintético, Futsal e Areia.");
});


app.listen(3000, () =>{
    console.log("O Polidesportivo está a funcionar na porta 3000")
});
