const cards = document.querySelectorAll(".card");

const observador = new IntersectionObserver((elementos) => {
    elementos.forEach((elemento) => {
        if (elemento.isIntersecting) {
            elemento.target.classList.add("aparecer");
            observador.unobserve(elemento.target);
        }
    });
});

cards.forEach((card) => {
    observador.observe(card);
});

const painel = document.querySelector("#painel-interativo");
const seletorFundo = document.querySelector("#seletor-fundo");
const botaoDestaque = document.querySelector("#botao-destaque");
const botaoRestaurar = document.querySelector("#botao-restaurar");

function alterarFundo() {
    painel.style.backgroundColor = seletorFundo.value;
}

function destacarPainel() {
    painel.style.color = "#ffe082";
    painel.style.fontSize = "20px";
}

function restaurarPainel() {
    painel.style.backgroundColor = "#170630";
    painel.style.color = "white";
    painel.style.fontSize = "16px";

    seletorFundo.value = "#170630";
}

if (painel && seletorFundo && botaoDestaque && botaoRestaurar) {
    seletorFundo.addEventListener("change", alterarFundo);

    botaoDestaque.addEventListener("click", destacarPainel);

    botaoRestaurar.addEventListener("click", restaurarPainel);
}