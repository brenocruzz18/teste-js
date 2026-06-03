function mostrarMenu() {
    const menu = document.getElementById("menuEdicao");

    if (menu.style.display === "block") {
        menu.style.display = "none";
    } else {
        menu.style.display = "block";
    }
}

function mudarNome() {
    const novoNome = prompt("Digite o novo nome:");

    if (novoNome) {
        document.getElementById("nomeUsuario").textContent = novoNome;
        alert("Nome alterado com sucesso!");
    }
}

function mudarCor() {
    const novaCor = prompt(
        "Digite uma cor (red, blue, green, yellow, purple...)"
    );

    if (novaCor) {
        document.getElementById("fotoPerfil").style.backgroundColor = novaCor;
        alert("Cor alterada com sucesso!");
    }
}

function mudarDescricao() {
    const novaDescricao = prompt("Digite a nova descrição:");

    if (novaDescricao) {
        document.getElementById("descricao").textContent = novaDescricao;
        alert("Descrição atualizada!");
    }
}