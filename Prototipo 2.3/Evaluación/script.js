document.write("Barato");
function res() {
    var respuesta = document.getElementById("respuesta");
    var resultado = document.getElementById("resultado");
    var valorUsuario = respuesta.value.toLowerCase().trim();
    var respuestasvalidas = ["gta v", "gta 5", "GTA 5", "GTA V"];

    if (respuestasvalidas.includes(valorUsuario)){
        resultado.innerHTML = "Correcto";
    } else {
        resultado.innerHTML = "Incorrecto";
    }
}

function vaciar(control) {
    control.value = "";
}

function verificarEntrada(control) {
    if (control.value != "") {
        alert('Ingresaste: ' + control.value);
    }
}

const elemento = document.getElementById("miElemento");
if (elemento) {
    elemento.addEventListener('click', () => {
    elemento.textContent = '¡Acción realizada!';
    elemento.style.backgroundColor = 'lightgreen';
    });

    elemento.addEventListener('dblclick', () => {
    elemento.textContent = '¡Doble click detectado!';
    elemento.style.backgroundColor = 'salmon';
    });
}

const imagen = document.getElementById("milmagen");
if (imagen) {
    let imagenOriginal = true;
    imagen.addEventListener('click', () => {
        if (imagenOriginal) {
            imagen.src = "Leon Requiem.jpg";
            imagenOriginal = false;
        } else {
            imagen.src = "Leon.jpg";
            imagenOriginal = true;
        }
    });
}

// videojuegos 
let catalogoJuegos = [
    "Fortnite - Battle Royale",
    "Minecraft - Edición Deluxe",
    "Halo Infinite - Edición Coleccionista",
    "FIFA 26 - Ultimate Edition",
    "God of War Ragnarök",
    "Cyberpunk 2077",
    "Grand Theft Auto V",
    "Elden Ring - Shadow of the Erdtree"
];

let carritoCompras = [];

function renderizarTienda() {
    const listaDisponibles = document.getElementById("lista-juegos-disponibles");
    if (listaDisponibles) {
        listaDisponibles.innerHTML = "";
        catalogoJuegos.forEach(function(juego, index) {
            const li = document.createElement("li");
            li.innerHTML = juego + ' <button onclick="comprarJuego(' + index + ')" style="margin-left:10px; padding:3px 8px; cursor:pointer;">Comprar</button>';
            listaDisponibles.appendChild(li);
        });
    }

    const listaCarrito = document.getElementById("lista-productos");
    if (listaCarrito) {
        listaCarrito.innerHTML = "";
        if (carritoCompras.length === 0) {
            listaCarrito.innerHTML = "<li>El carrito está vacío</li>";
        } else {
            carritoCompras.forEach(function(item) {
                const liItem = document.createElement("li");
                liItem.textContent = item;
                listaCarrito.appendChild(liItem);
            });
        }
    }
}

function comprarJuego(index) {
    let juegoElegido = catalogoJuegos[index];
    carritoCompras.push(juegoElegido);
    alert("Has agregado al carrito: " + juegoElegido);
    renderizarTienda();
}

function agregarJuegoPersonalizado() {
    const nuevoJuego = prompt("Ingrese el nombre de otro videojuego que desee buscar:");
    if (nuevoJuego) {
        carritoCompras.push(nuevoJuego);
        renderizarTienda();
    }
}

window.onload = function() {
    renderizarTienda();
};