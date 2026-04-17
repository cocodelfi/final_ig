
//  FORM RESERVA
function validarFecha() {
    let fechaEntrada = new Date(document.getElementById("fechaEntrada").value);
    let fechaSalida = new Date(document.getElementById("fechaSalida").value);
    let fechaActual = new Date();
    fechaActual.setHours(0, 0, 0, 0); // Establece la hora actual a medianoche

    // Validar que la fecha de entrada sea mayor que la fecha actual
    if (fechaEntrada < fechaActual) {
        document.getElementById("fechaEntradaError").innerHTML = "La fecha de entrada debe ser mayor a la fecha actual.";
        return false;
    } else {
        document.getElementById('fechaEntradaError').innerHTML = '';
    }

    // Validar que la fecha de salida sea mayor que la fecha de entrada
    if (fechaSalida <= fechaEntrada) {
        document.getElementById("fechaSalidaError").innerHTML = "La fecha de salida debe ser mayor que la fecha de entrada.";
        return false;
    } else {
        document.getElementById("fechaSalidaError").innerHTML = '';
    }

    // Limpiar mensaje de error si todas las validaciones pasan
    return true;
}

//  JUEGO


let discountCards = [];//almacena cartas de desceunto en array
let attempts = 0;//inicializa contador
let = juegoterminado = false; //bandera

function generarCartaDesc() {//genera cartas de desceunto
    discountCards = [];
    while (discountCards.length < 2) {//genera 2 cartas de desc, que no se repitan
        let randomCard = Math.floor(Math.random() * 9) + 1;//primer descuento
        if (!discountCards.includes(randomCard)) {//si no esta presente en el array
            discountCards.push(randomCard);//se agrega
        }
    }
}

function pickCard(cardNum) {//jugador elige carta
    if (juegoterminado) {
        return;
    }
    if (document.getElementById('cart' + cardNum).classList.contains('flipped')) {
        return; // Si la carta ya está dada vuelta, sal de la función sin hacer nada
    }
    attempts++; // Incrementar el contador de intentos cada vez que se elige una carta
    document.getElementById('mensaje').style.display = "block";
    if (discountCards.length === 0) {
        generarCartaDesc();//llama a generar descuentos la primera ronda
    }
    let icono = ''; // para marcar como correcta o incorrecta

    if (discountCards.includes(cardNum)) {// si la carta está en el array, descuento
        let discount = (cardNum === discountCards[0]) ? "10%" : "20%"; // si la carta elegida es la primera 10%, sino 20%
        icono = '<i class="fa-solid fa-check"></i>'; // Icono de marca de verificación
        document.getElementById('mensaje').innerHTML = "¡Felicidades! Has encontrado una carta con un descuento del " + discount + ". CODIGO: " + generarCodigoDescuento();
        terminar();

    } else if (attempts >= 3) {
        document.getElementById('mensaje').innerHTML = "Has superado el máximo de intentos.";
        icono = '<i class="fa-solid fa-xmark"></i>'; // Icono de cruz
        terminar();
    } else {
        document.getElementById('mensaje').innerHTML = 'Lo siento, no has encontrado un descuento en esta carta.';
        icono = '<i class="fa-solid fa-xmark"></i>'; // Icono de cruz
    }
    document.querySelector('#cart' + cardNum + ' .back').innerHTML = icono;
    // Agregar la clase 'flipped' a la carta que se ha volteado
    document.querySelectorAll('.cart').forEach(function (cart) { //busca la carta seleccionada
        if (cart.getAttribute('onclick') === "pickCard(" + cardNum + ")") {
            cart.classList.add('flipped');// si se hizo click en esa carta, se agrega la clase flipped
        }
    });

}

function generarCodigoDescuento() {
    // Caracteres permitidos para el código de descuento
    const caracteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    const longitudCodigo = 8; // Longitud del código de descuento

    let codigo = '';
    for (let i = 0; i < longitudCodigo; i++) {
        // Seleccionar un carácter aleatorio de la lista de caracteres
        const indiceAleatorio = Math.floor(Math.random() * caracteres.length);
        codigo += caracteres.charAt(indiceAleatorio);//devuelve posic. de indice aleat. dando el caracter
    }
    return codigo;
}

function terminar() {
    juegoterminado = true;
    document.getElementById('hide').style.display = 'block';

}