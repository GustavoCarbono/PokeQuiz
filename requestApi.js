

function getPokemon(url) {
    try {
        return fetch(url).then(resposta => resposta.json());
    } catch {
        console.log(e);
        return;
    }
}