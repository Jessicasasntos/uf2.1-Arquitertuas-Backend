// ==========================================================================
// Ficha 2 - O Barco entre Ilhas
// Experimentem: npm install, npm run dev e abram http://localhost:3000
// ==========================================================================

import express from "express";


const app = express();

// --------------------------------------------------------------------------
// Os dados: as viagens de hoje, a partir da Praia (não mudem estes valores)
// --------------------------------------------------------------------------

const viagens = [
  { id: 1, destino: "Fogo", hora: "08:00", preco: 3500, lugares: 12 },
  { id: 2, destino: "Brava", hora: "09:30", preco: 4200, lugares: 0 },
  { id: 3, destino: "Maio", hora: "10:00", preco: 2500, lugares: 30 },
  { id: 4, destino: "Fogo", hora: "15:00", preco: 3500, lugares: 3 },
  { id: 5, destino: "Boa Vista", hora: "18:00", preco: 5000, lugares: 20 },
];

app.get("/", (req, res) => {
  res.send("Barco entre Ilhas: a API está a funcionar.");
});

// Escrevam aqui as vossas rotas.

app.get("/api/viagens", (req, res) => {
  const destino = req.query.destino;     

  if (destino) {
    let existe = false;

    for (const viagem of viagens) {
      if (viagem.destino.toLowerCase() === destino.toLowerCase()) {
        existe = true;
        break;
      }
    }

    if (!existe) {
      return res.status(404).json({ erro: `Não há viagens para ${destino}, procura outro dia.` });
    }
  }

  const disponiveis = [];
  let lugaresLivres = 0;

  for (const viagem of viagens) {
   
    if (viagem.lugares > 0 && (!destino || viagem.destino.toLowerCase() === destino.toLowerCase())) {
      disponiveis.push(viagem);
      lugaresLivres += viagem.lugares;
    }
  }

  res.json({ total: disponiveis.length, lugaresLivres: lugaresLivres, viagens: disponiveis });
});


app.get("/api/viagens/:id", (req, res) => {
  
  const id = Number(req.params.id);

  // 2. Não é um número? Erro 400
  if (!Number.isInteger(id)) {
    return res.status(400).json({ erro: "O id tem de ser um numero inteiro." });
  }

  // 3. Procurar a viagem
  let encontrada = null;

  for (const viagem of viagens) {
    if (viagem.id === id) {
      encontrada = viagem;
      break;
    }
  }

  // 4. Se nao existir esta viagem? Erro 404
  if (Viagemencontrada === null) {
    return res.status(404).json({ erro: `Esta viagem nao existe ${id}, procura uma nova rota.` });
  }

  // 5. Encontrei: enviar a viagem
  res.json(Viagemencontrada);
});



app.get("/api/resumo", (req, res) => {
  let esgotadas = 0;         
  let lugaresLivres = 0;     
  let maisBarata = null;     

  for (const viagem of viagens) {
    lugaresLivres += viagem.lugares;

    if (viagem.lugares === 0) {
      esgotadas++;           
    } else if (maisBarata === null || viagem.preco < maisBarata.preco) {
      maisBarata = viagem;   
    }
  }

  let textoMaisBarata = null;
  if (maisBarata !== null) {
    textoMaisBarata = `${maisBarata.destino}, ${maisBarata.hora}, ${maisBarata.preco} CVE`;
  }

  res.json({
    totalViagens: viagens.length,
    esgotadas: esgotadas,
    lugaresLivres: lugaresLivres,
    maisBarata: textoMaisBarata
  });
});



// Desafio Bónus

app.get("/api/viagens/:id/preco", (req, res) => {
  const id = Number(req.params.id);
  const pessoas = Number(req.query.pessoas);

  if (!Number.isInteger(id)) {
    return res.status(400).json({ erro: "O id tem de ser um número inteiro." });
  }

  if (!Number.isInteger(pessoas) || pessoas <= 0) {
    return res.status(400).json({ erro: "As pessoas têm de ser um número inteiro maior do que 0." });
  }

  let encontrada = null;

  for (const viagem of viagens) {
    if (viagem.id === id) {
      encontrada = viagem;
      break;
    }
  }

  if (encontrada === null) {
    return res.status(404).json({ erro: `Não existe a viagem ${id}.` });
  }

  if (pessoas > encontrada.lugares) {
    return res.status(409).json({ erro: `Só restam ${encontrada.lugares} lugares nesta viagem.` });
  }

  const subtotal = encontrada.preco * pessoas;
  let desconto = 0;

  if (pessoas >= 4) {
    desconto = subtotal * 10 / 100;
  }

  const total = subtotal - desconto;

  res.json({ viagem: encontrada, pessoas, subtotal, desconto, total });
});




app.listen(3000, () => {
  console.log("Barco entre Ilhas a funcionar na porta 3000");
});
