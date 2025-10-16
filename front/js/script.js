const protocolo = 'http://'
const URLbase = 'localhost:3000'
const filmesEndpoint = '/filmes'

async function obtemFilmes (nome) {
    //console.log("teste");
    //montar a URL completa
    const URLcompleta = `${protocolo}${URLbase}${filmesEndpoint}`
    const filmes = (await axios.get(URLcompleta)).data
    console.log(filmes);
    
}