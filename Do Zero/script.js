const imagemVizualizacao = document.querySelector("#visualizacao img");
const titulo = document.querySelector("h1");
const nomeCorSelecionada = document.getElementById("nome-cor-selecionada");
const imagemMiniatura0 = document.querySelector('[for="0-imagem"] img');
const imagemMiniatura1 = document.querySelector('[for="1-imagem"] img');
const imagemMiniatura2 = document.querySelector('[for="2-imagem"] img');

const opcoesTamanho = ['41mm', '45mm'];
const opcoesCores = ['Verde-cipreste','Azul-inverno','Meia-noite', 'Estelar','Rosa-claro'];


let numImagemSelecionada = 1;
let numTamanhoSelecionado = 1;
let numCorSelecionada = 1;


function atualizarCorSelecionada() {
    // console.log("clicou");
    const opcaoCorSelecionada = document.querySelector('[name="opcao-cor"]:checked').id.charAt(0);

    numCorSelecionada = opcaoCorSelecionada

    const nomeCor = opcoesCores[numCorSelecionada];

    titulo.innerText = "Pulseira loop esportiva " + nomeCor.toLowerCase() + " para caixa de " + opcoesTamanho[numTamanhoSelecionado];

    nomeCorSelecionada.innerText = "Cor - " + nomeCor;

    imagemVizualizacao.src = "./imagens/opcoes-cores/imagens-" + nomeCor.toLowerCase() + "/imagem-" + numImagemSelecionada +".jpeg";

    //muda a cor da miniatura que não estava mudando
    imagemMiniatura0.src = "./imagens/opcoes-cores/imagens-" + nomeCor.toLowerCase() + "/imagem-0.jpeg";
    imagemMiniatura1.src = "./imagens/opcoes-cores/imagens-" + nomeCor.toLowerCase() + "/imagem-1.jpeg";
    imagemMiniatura2.src = "./imagens/opcoes-cores/imagens-" + nomeCor.toLowerCase() + "/imagem-2.jpeg";
}

function atualizarTamanho() {
    const opTamanhoSelecionado = parseInt(document.querySelector('[name="opcao-tamanho"]:checked').id.charAt(0), 10);
    numTamanhoSelecionado = opTamanhoSelecionado;

    const tamanhoCaixa = opcoesTamanho[numTamanhoSelecionado];
    console.log(tamanhoCaixa);

    titulo.innerText = "Pulseira loop esportiva " + opcoesCores[numCorSelecionada].toLowerCase() + " para caixa de " + tamanhoCaixa;

    if(tamanhoCaixa === '41mm'){

        imagemVizualizacao.classList.add('caixa-pequena');
    }else{     
        imagemVizualizacao.classList.remove('caixa-pequena');
    }
}

function atualizarImagemSlecionada() {
    const opcaoImagemSelecionada = parseInt(document.querySelector('[name="opcao-imagem"]:checked').id.charAt(0), 10);

    numImagemSelecionada = opcaoImagemSelecionada;

    imagemVizualizacao.src = "./imagens/opcoes-cores/imagens-" + opcoesCores[numCorSelecionada].toLowerCase()+ "/imagem-" + numImagemSelecionada + ".jpeg";
}

// atualizarImagemSlecionada()