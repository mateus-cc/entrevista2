// pegando inputs
let nome = document.getElementById("nome");
let botaoNome = document.getElementById("adcNome");
let pontuacao = document.getElementById("pontuacao");
let botaoPontuacao = document.getElementById("adcPontuacao");
let corpoTabela = document.getElementById("corpoTabela");
let lista = document.getElementById("lista");


// lista de jogadores iniciada
let listaJogadores = [];

// pega o valor do input nome, adiciona no array de nome e limpa o campo
botaoNome.addEventListener('click', () => {
    let nomeJogador = nome.value;
    console.log(`Nome digitado: ${nomeJogador}`);
    listaJogadores.push(nomeJogador);
    console.log(listaJogadores);
    nome.value = '';
});

// lista de pontuação iniciada
let listaPontuacao = [];

// pega o valor do input, adiciona no array de pontuação e limpa o campo
botaoPontuacao.addEventListener('click', () => {
    let pontuacaoJogador = parseInt(pontuacao.value);    
    let limiteInferior = 0;
    let limiteSuperior = 999;
    if (pontuacaoJogador <= 0 && pontuacaoJogador > 999) {
        alert('Erro! A pontuação deve ser de 0 até 999');
    } else {
        listaPontuacao.push(pontuacaoJogador);
        console.log(listaPontuacao);
        pontuacao.value = '';
    };
});

// função para criar tabela dinâmica
function atualizarTabela() {
    corpoTabela.innerHTML = '';

    // let listaOrdenada = [];
    // for (let index = 0; index < listaJogadores.length; index++) {
    //     listaOrdenada.push({
    //         nome: listaJogadores[index],
    //         pontuacao: Number(listaPontuacao[index])
    //     });
    // }

    // listaOrdenada.sort((a,b) => b.pontuacao - a.pontuacao);

    // para mostrar os nomes
    for (let index = 0; index < listaJogadores.length; index++) {
        
        const linha = document.createElement("tr");
        
        let celulaNome = document.createElement("td");
        celulaNome.textContent = listaJogadores[index];

        linha.appendChild(celulaNome);
        corpoTabela.appendChild(linha);
    };

    // para mostrar pontuação
    for (let index = 0; index < listaPontuacao.length; index++) {
        
        const linha = document.createElement("tr");
        
        let celulaNome = document.createElement("td");
        celulaNome.textContent = listaPontuacao[index];

        linha.appendChild(celulaNome);
        corpoTabela.appendChild(linha);
    };
    
};




