let contador = 0;

const textoValor = document.getElementById("valor");
const btnRestar = document.getElementById("btn-restar");
const btnReiniciar = document.getElementById("btn-reiniciar");
const btnSumar = document.getElementById("btn-sumar");
const textoAviso = document.getElementById("aviso");
const MAX = 10;
const MIN = 0;

function actualizarUI(mensaje = ""){
    textoValor.textContent = contador;
    textoAviso.textContent = mensaje;

    //estados visuales con CSS
    // textoAviso.classList.toggle("positivo", contador > MIN && contador < MAX);
    // texto
}

btnRestar.addEventListener("click", () => {
    if (contador > MIN) {
        contador--;
        actualizarUI();
    }
    else {
        actualizarUI(`Límite mínimo alcanzado"(${MIN})`);
    }
});

btnReiniciar.addEventListener("click", () => {
    contador = 0;
    actualizarUI();
});

btnSumar.addEventListener("click", () => {
    if (contador < MAX){
        contador++;
        actualizarUI();
        }
    else {
        actualizarUI(`Límite máximo alcanzado(${MAX})`);
    }
});

actualizarUI();