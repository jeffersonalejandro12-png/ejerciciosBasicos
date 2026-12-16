let contador = 0;

const textoValor = document.getElementById("valor");
const btnRestar = document.getElementById("btn-restar");
const btnReiniciar = document.getElementById("btn-reiniciar");
const btnSumar = document.getElementById("btn-sumar");
const MAX = 10;
const MIN = 0;

btnRestar.addEventListener("click", () => {
    contador = contador -1;
    textoValor.textContent = contador;

});

btnReiniciar.addEventListener("click", () => {
    contador = 0;
    textoValor.textContent = contador;
});

btnSumar.addEventListener("click", () => {
    contador = contador +1;
    textoValor.textContent = contador;
});
