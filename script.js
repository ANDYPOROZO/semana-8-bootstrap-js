function mostrarAlerta() {
    alert("Alerta creada con JavaScript");
}

document.getElementById("formulario").addEventListener("submit", function (e) {
    e.preventDefault();

    let valido = true;

    let nombre = document.getElementById("nombre").value;
    let email = document.getElementById("email").value;
    let mensaje = document.getElementById("mensaje").value;

    document.getElementById("errorNombre").textContent = "";
    document.getElementById("errorEmail").textContent = "";
    document.getElementById("errorMensaje").textContent = "";

    if (nombre === "") {
        document.getElementById("errorNombre").textContent = "Nombre obligatorio";
        valido = false;
    }

    if (email === "") {
        document.getElementById("errorEmail").textContent = "Correo obligatorio";
        valido = false;
    }

    if (mensaje === "") {
        document.getElementById("errorMensaje").textContent = "Mensaje obligatorio";
        valido = false;
    }

    if (valido) {
        alert("Formulario enviado correctamente");
        document.getElementById("formulario").reset();
    }
});
