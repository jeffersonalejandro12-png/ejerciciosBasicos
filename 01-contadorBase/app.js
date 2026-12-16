let contador = 0;

const textoValor = document.getElementById("Valor");
const btnSumar = document.getElementById("btn-sumar");
const btnReiniciar = document.getElementById("btn-reiniciar");

btnSumar.addEventListener("click", () => {
    contador = contador +1;
    textoValor.textContent = contador;

});

btnReiniciar.addEventListener("click", () => {
    contador = 0;
    textoValor.textContent = contador; 
});