const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require ("dotenv");
const uniqueValidator = require("mongoose-unique-validator");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const app = express();
dotenv.config();
app.use(express.json());
app.use(cors());

const Filme = mongoose.model("Filme", mongoose.Schema({
  titulo: {type: String},
  sinopse: {type: String}
}))

const usuarioSchema = mongoose.Schema({
  login: {type: String, required: true, unique: true},
  password: {type: String, required: true}
})
usuarioSchema.plugin(uniqueValidator)
const Usuario = new mongoose.model("Usuario", usuarioSchema)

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

app.post('/signup', async (req, res) => {
  try { 
    //captura o que o usuário digitou
    const login = req.body.login
    const password = req.body.password
    //encriptar a senha
    const passwordCriptografada = await bcrypt.hash(password, 10)
    //instancia um objeto usuário da classe Usuario
    const usuario = new Usuario({
      login: login,
      password: passwordCriptografada
    })
    //tenta salvar no banco e captura a resposta do Mongo
    respMongo = await usuario.save()
    console.log(respMongo);
    res.status(201).end()
  }
  catch (exception) {
    console.log(exception);
    res.status(409).end()
  }
})

app.post ('/login', async (req, res) => {
  //captura o que o usuário digitou
    const login = req.body.login
    const password = req.body.password
    //busca no MongoDB
    const user = await Usuario.findOne({login: login})
    if (!user) {
      //não encontramos o usuário
      return res.status(401).json({mensagem: "usuário inválido"})
    }
    //se o usuário existe, vamos verificar a senha
    const senhaValida = await bcrypt.compare (password, user.password)
    if (!senhaValida) {
      return res.status(401).json({mensagem: "senha inválida"})
    }
    //usuário encontrado, vamos gerar o token e repassar
    const token = jwt.sign(
      {login: login},
      "chave-secreta",
      {expiresIn: "1h"}
    )
    res.status(200).json({token: token})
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
