# 01 - Contador base

## Objetivo
Construir un contador interactivo conectando tres archivos separados (index.html, styles.css y app.js) mediante el DOM, permitiendo incrementar el valor en +1 y reiniciarlo a 0.

## Requisitos cumplidos
- Estructura semántica básica en HTML5 con referencias externas a CSS y JavaScript.
- Captura de elementos del DOM con document.getElementById().
- Escucha de eventos de usuario mediante addEventListener("click", ...).
- Actualización dinámica del contenido en pantalla usando textContent.

## Aprendizajes clave
- **Sensibilidad a mayúsculas/minúsculas:** los atributos id en HTML, las consultas en JS y los selectores `#` en CSS deben coincidir exactamente (id="Valor" requiere #Valor, no #valor).
- **Orden de carga:** ubicar <script src="app.js"></script> al final del <body> garantiza que los nodos HTML existan antes de ser buscados desde JavaScript.

## Pendientes / mejoras
- Corregir el selector #valor a #Valor en styles.css (o unificar ambos en minúsculas).
- Extraer la línea textoValor.textContent = contador; a una función auxiliar renderizarContador() para evitar repetir lógica entre botones.