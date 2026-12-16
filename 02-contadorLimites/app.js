let contador = 0;

const textoValor = document.getElementById("valor");
const btnRestar = document.getElementById("btn-restar");
const btnReiniciar = document.getElementById("btn-reiniciar");
const btnSumar = document.getElementById("btn-sumar");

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
