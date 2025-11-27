const botaoTema = document.getElementById("botaoTema");

botaoTema.addEventListener("click", () => {
    // Verifica se está no modo dark
    const estaDark = document.body.classList.contains("dark");

    // Alterna a classe
    document.body.classList.toggle("dark");

    // Salva no localStorage
    const novoTema = estaDark ? "light" : "dark";
    localStorage.setItem("tema", novoTema);

    // Atualiza o texto do botão
    botaoTema.textContent = novoTema === "dark" ? "🌞" : "🌙";
});

document.addEventListener("DOMContentLoaded", () => {
    const temaSalvo = localStorage.getItem("tema");

    if (temaSalvo === "dark") {
        document.body.classList.add("dark");
        botaoTema.textContent = "🌞";
    } else {
        botaoTema.textContent = "🌙";
    }
});