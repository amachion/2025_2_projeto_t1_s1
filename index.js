//essa é a conexão do banco
//mongodb+srv://andreiamachion_db_user:<senha>@cluster0.d7majmq.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0


const express = require("express");
const cors = require("cors");
const app = express();
app.use(express.json());
app.use(cors())

//endpoint para atender um get oi: http://localhost:3000/oi
app.get("/oi", (req, res) => res.send("oi"));

//endpoint para atender get filmes: http://localhost:3000/filmes
app.get("/filmes", (req, res) => res.send(filmes))

let filmes = [
  {
    titulo: "Forrest Gump - O Contador de Histórias",
    sinopse: "Quarenta anos da história dos Unidos, vistos pelos olhos de Forrest Gump (Tom Hanks), um rapaz com QI abaixo da média e boas intenções.",
  },
  {
    titulo: "Um Sonho de Liberdade",
    sinopse: "Em 1946, Andy Dufresne (Tim Robbins), um jovem e bem sucedido banqueiro, tem a sua vida radicalmente modificada ao ser condenado por um crime que nunca cometeu, o homicídio de sua esposa e do amante dela",
  },
];

//cadastrar um filme na base: post /filmes
app.post ('/filmes', (req, res) => {
    //montar o objeto json com os dados fornecidos pelo usuário
    const titulo = req.body.titulo
    const sinopse = req.body.sinopse
    const filme = {titulo: titulo, sinopse: sinopse}
    //inserir o filme novo na base filmes, NA MEMÓÓÓRIA
    filmes.push(filme)
    //para carregar a tabela do front atualizada
    res.send(filmes)
})

app.listen(3000, () => {
  console.log("servidor up & running");
});
