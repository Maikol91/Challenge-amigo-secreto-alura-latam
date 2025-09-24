// Array para almacenar nombres
let listadoAmigos = [];
let amigosSorteados = [];

// Función para validar nombre (solo letras y espacios)
function esNombreValido(nombre) {
    const regex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/; // solo letras y espacios
    return regex.test(nombre);
}

// Función para agregar amigos a la lista
function agregarAmigo() {
    let amigo = document.getElementById("amigo").value.trim();

    if (amigo === "") {
        alert("Por favor escribe un nombre.");
        return;
    }

    if (!esNombreValido(amigo)) {
        alert("Solo se permiten letras, sin números ni caracteres especiales.");
        return;
    }

    if (listadoAmigos.includes(amigo)) {
        alert("Ese nombre ya fue agregado, no se permiten duplicados.");
        return;
    }

    listadoAmigos.push(amigo);
    document.querySelector("#amigo").value = "";
    actualizarLista();
    console.log("Amigos actuales:", listadoAmigos);
}

// Función para actualizar lista de amigos
function actualizarLista() {
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

    listadoAmigos.forEach((amigo) => {
        let li = document.createElement("li");
        li.textContent = amigo;
        lista.appendChild(li);
    });
}

// Función para sortear amigo secreto
function sortearAmigo() {
    if (listadoAmigos.length < 2) {
        alert("Debes ingresar al menos 2 amigos para hacer el sorteo.");
        return;
    }

    // Reinicia si ya salieron todos
    if (amigosSorteados.length === listadoAmigos.length) {
        alert("Ya todos los amigos fueron sorteados. Se reiniciará el juego.");
        amigosSorteados = [];
    }

    let nombreSorteado;
    do {
        let indice = Math.floor(Math.random() * listadoAmigos.length);
        nombreSorteado = listadoAmigos[indice];
    } while (amigosSorteados.includes(nombreSorteado));

    amigosSorteados.push(nombreSorteado);

    let resultado = document.getElementById("resultado");
    resultado.innerHTML = "";
    let li = document.createElement("li");
    li.textContent = `Tu amigo secreto es ${nombreSorteado} 🎉`;
    resultado.appendChild(li);

    console.log("Sorteados:", amigosSorteados);
}

// Evento para añadir con la tecla ENTER
document.getElementById("amigo").addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        agregarAmigo();
    }
});
