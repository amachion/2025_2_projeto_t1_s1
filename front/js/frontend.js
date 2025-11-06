const protocolo = "http://";
const URLbase = "localhost:3000";

async function obtemFilmes() {
  const filmesEndpoint = "/filmes";
  const URLcompleta = `${protocolo}${URLbase}${filmesEndpoint}`;
  const filmes = (await axios.get(URLcompleta)).data;
  let tabela = document.querySelector(".filmes");
  let corpoTabela = tabela.getElementsByTagName("tbody")[0];
  for (let filme of filmes) {
    let linha = corpoTabela.insertRow(0);
    let celulaTitulo = linha.insertCell(0);
    let celulaSinopse = linha.insertCell(1);
    celulaTitulo.innerHTML = filme.titulo;
    celulaSinopse.innerHTML = filme.sinopse;
  }
}
async function cadastrarFilme() {
  const filmesEndpoint = "/filmes";
  const URLcompleta = `${protocolo}${URLbase}${filmesEndpoint}`;
  let tituloInput = document.querySelector("#tituloInput");
  let sinopseInput = document.querySelector("#sinopseInput");
  let titulo = tituloInput.value;
  let sinopse = sinopseInput.value;
  if (titulo && sinopse) {
    tituloInput.value = "";
    sinopseInput.value = "";
    const filmes = (await axios.post(URLcompleta, { titulo, sinopse })).data;
    let tabela = document.querySelector(".filmes");
    let corpoTabela = tabela.getElementsByTagName("tbody")[0];
    corpoTabela.innerHTML = "";
    for (let filme of filmes) {
      let linha = corpoTabela.insertRow(0);
      let celulaTitulo = linha.insertCell(0);
      let celulaSinopse = linha.insertCell(1);
      celulaTitulo.innerHTML = filme.titulo;
      celulaSinopse.innerHTML = filme.sinopse;
    }
  }
  else {
    let alert = document.querySelector('.alert')
    alert.classList.add('show')
    alert.classList.remove('d-none')
    setTimeout(() => {
        alert.classList.add('d-none')
        alert.classList.remove('show')
    }, 2000)
  }
}

async function cadastrarUsuario () {
  let usuarioCadastroInput = document.querySelector('#usuarioCadastroInput')
  let passwordCadastroInput = document.querySelector('#passwordCadastroInput')
  let usuarioCadastro = usuarioCadastroInput.value
  let passwordCadastro = passwordCadastroInput.value
  if (usuarioCadastro && passwordCadastro) {
    try {
      let cadastroEndpoint = '/signup'
      let URLcompleta = `${protocolo}${URLbase}${cadastroEndpoint}`
      await axios.post (URLcompleta, {login: usuarioCadastro, password: passwordCadastro})
      usuarioCadastroInput.value = ""
      passwordCadastroInput.value = ""
      let alert = document.querySelector(".alert-modal-cadastro")
      alert.innerHTML = "Usuário cadastrado com sucesso!"
      alert.classList.add('show', 'alert-success')
      alert.classList.remove('d-none')
      setTimeout(() => {
        alert.classList.add('d-none')
        alert.classList.remove('show')
      }, 2000)
    }
    catch (erro) {
      //vamos tratar
    }
  }
  else {
    let alert = document.querySelector('.alert-modal-cadastro')
    alert.innerHTML = 'Preencha todos os campos'
    alert.classList.add('show', 'alert-danger')
    alert.classList.remove('d-none')
    setTimeout(() => {
      alert.classList.add('d-none')
      alert.classList.remove('show')
    }, 2000)
  }
}