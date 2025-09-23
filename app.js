let amigos = []
let listaDeNumerosSorteados = []

function adicionarAmigo() {
    const nomeInput = document.getElementById("amigo")
    const listaAmigos = document.getElementById("listaAmigos")
    const resultadoDiv = document.getElementById("resultado")

    if (nomeInput.value) {
        const novoItem = document.createElement("li")
        novoItem.textContent = nomeInput.value
        listaAmigos.appendChild(novoItem)
        amigos.push(nomeInput.value)
        nomeInput.value = ""
        resultadoDiv.textContent = ""
    } else {
        resultadoDiv.textContent = "Por favor, digite um nome!"
        resultadoDiv.style.color = "red"
    }
}

function sortearAmigo() {
    const resultadoDiv = document.getElementById("resultado")

    if (amigos.length === 0) {
        resultadoDiv.textContent = "Adicione pelo menos um amigo antes de sortear!"
        resultadoDiv.style.color = "red"
        return
    }

    // Verifica se todos já foram sorteados
    if (listaDeNumerosSorteados.length === amigos.length) {
        resultadoDiv.textContent = "Todos os amigos já foram sorteados!"
        resultadoDiv.style.color = "orange"
        return
    }

    let nomeEscolhido = Math.floor(Math.random() * amigos.length)

    while (listaDeNumerosSorteados.includes(nomeEscolhido)) {
        nomeEscolhido = Math.floor(Math.random() * amigos.length)
    }

    listaDeNumerosSorteados.push(nomeEscolhido)

    resultadoDiv.textContent = "O amigo sorteado é: " + amigos[nomeEscolhido]
    resultadoDiv.style.color = "#05DF05"
}

function removerUltimoAmigo() {
    const resultadoDiv = document.getElementById("resultado")
    const listaAmigos = document.getElementById("listaAmigos")

    if (amigos.length > 0) {
        amigos.pop()
        listaAmigos.removeChild(listaAmigos.lastElementChild)
        resultadoDiv.textContent = ""
        // Também remove da lista de sorteados, caso tenha sido sorteado
        listaDeNumerosSorteados = listaDeNumerosSorteados.filter(index => index < amigos.length)
    } else {
        resultadoDiv.textContent = "Não há amigos para remover!"
        resultadoDiv.style.color = "red"
    }
}

function reiniciarAmigoSecreto() {
    const resultadoDiv = document.getElementById("resultado")
    const listaAmigos = document.getElementById("listaAmigos")

    amigos = []
    listaDeNumerosSorteados = []
    listaAmigos.innerHTML = ""
    resultadoDiv.textContent = "Amigo secreto reiniciado!"
    resultadoDiv.style.color = "#05DF05"
}
