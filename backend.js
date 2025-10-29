const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose")
const dotenv = require ("dotenv")
const app = express();
dotenv.config();
app.use(express.json());
app.use(cors())

const Filme = mongoose.model("Filme", mongoose.Schema({
  titulo: {type: String},
  sinopse: {type: String}
}))

//endpoint para atender get filmes: http://localhost:3000/filmes
app.get("/filmes", async (req, res) => {
  const filmes = await Filme.find()
  res.json(filmes)
})

//cadastrar um filme na base: post /filmes
app.post ('/filmes', async (req, res) => {
    //buscar o que o usuário digitou
    const titulo = req.body.titulo
    const sinopse = req.body.sinopse
    //construir um objeto da classe Filme
    const filme = new Filme({titulo: titulo, sinopse: sinopse})
    //enviar o filme para o banco
    await filme.save()
    //buscar a coleção do banco atualizada
    const filmes = await Filme.find()
    //para carregar a tabela do front atualizada
    res.json(filmes)
})

const stringConexao = process.env.CONEXAO_BD;

async function conectarAoMongo() {
  await mongoose.connect(stringConexao)
}

app.listen(3000, () => {
  try {
    conectarAoMongo()
    console.log("servidor up & running & conexao ok");
  }
  catch (exception) {
    console.log("erro: " + exception)
  }
});
