
function criarArquivo(dados){
    const seriesJSON = JSON.stringify(dados)
    const fs = require('fs');
    fs.writeFileSync("series.json", seriesJSON);
}

//criarArquivo(series)



let arquivo;
function lerArquivo(){
    arquivo = require("./series.json");
}
lerArquivo();



function mostrarSeries(lista){
    console.log("##### ESTOQUE DE SÉRIES #####");
    lista.forEach((serie) => {
        console.log(
            serie.titulo + " - " + 
            serie.autor + " Ano:" + 
            serie.ano + " Episódios:" +
            serie.episodios + " IMDB: " +
            serie.imdb.toFixed(1)
        );
    });
}


function novaSerie(serie) {
    arquivo.push(serie);
}
novaSerie({
    titulo: "Supernatural",
    autor: "Eric Kripke",
    ano: 2005,
    episodios: 327,
    sinopse: " acompanha os irmãos Sam e Dean Winchester em uma jornada pelos Estados Unidos, caçando demônios, fantasmas e monstros.",
    imdb : 8.4,
})
mostrarSeries(arquivo)



let seriesFiltradas = arquivo.filter((series) => series.imdb >= 9.0)

console.log("##### FILTRADOS #####");
mostrarSeries(seriesFiltradas)


let tituloAtualizado = arquivo.map((serie) => {
    return {...serie, titulo: serie.titulo.toUpperCase()}
})
mostrarSeries(tituloAtualizado)


