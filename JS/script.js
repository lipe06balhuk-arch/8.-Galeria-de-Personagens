function mostrarDetalhes(nome, descricao, imgUrl) {
    // 1. Referenciar o painel e os elementos dentro dele
    const painel = document.getElementById('character-details');
    const nomeTxt = document.getElementById('details-name');
    const descTxt = document.getElementById('details-desc');
    const imagem = document.getElementById('details-img');

    // 2. Preencher os dados dinamicamente
    nomeTxt.innerText = nome;
    descTxt.innerText = descricao;
    imagem.src = imgUrl;

    // 3. Mostrar o painel (removendo a classe 'hide')
    painel.classList.remove('hide');
}

function fecharDetalhes() {
    // Esconde o painel adicionando a classe 'hide' novamente
    const painel = document.getElementById('character-details');
    painel.classList.add('hide');
}