const API = "https://localhost:7247/api/maestros";

let seleccionado = null;

// Mostrar tarjetas
function mostrar(lista) {
    let contenedor = document.getElementById("contenedor");
    contenedor.innerHTML = "";

    lista.forEach(m => {
        let div = document.createElement("div");
        div.className = "card";

        div.innerHTML = `
            <div class="card-img">
                <img src="img/maestro.png" alt="Maestro">
            </div>

            <p><strong>ID:</strong> ${m.idMaestro}</p>
            <p><strong>Nombre:</strong> ${m.nombre} ${m.apellidoP} ${m.apellidoM}</p>
            <p><strong>Matrícula:</strong> ${m.matricula}</p>
            <p><strong>Materia:</strong> ${m.materia}</p>
            <p><strong>Salón:</strong> ${m.salon}</p>
            <p><strong>Correo:</strong> ${m.correo}</p>
            <p><strong>Teléfono:</strong> ${m.numeroTelefono}</p>
            <p><strong>Dirección:</strong> ${m.direccion}</p>
        `;

        div.onclick = () => seleccionar(div, m);

        contenedor.appendChild(div);
    });
}

// Seleccionar
function seleccionar(elemento, maestro) {
    document.querySelectorAll(".card").forEach(c => c.classList.remove("selected"));
    elemento.classList.add("selected");
    seleccionado = maestro;
}

// Cargar
function cargar() {
    fetch(API)
        .then(r => r.json())
        .then(mostrar);
}

// Buscar por nombre o matrícula
function buscar() {
    let texto = document.getElementById("busqueda").value.toLowerCase();

    fetch(API)
        .then(r => r.json())
        .then(data => {
            let res = data.filter(m =>
                m.nombre.toLowerCase().includes(texto) ||
                m.matricula.toLowerCase().includes(texto)
            );
            mostrar(res);
        });
}

// ===== VISTAS =====
function mostrarAgregar() {
    document.getElementById("vistaLista").style.display = "none";
    document.getElementById("vistaAgregar").style.display = "block";

    limpiarFormularioAgregar();
}

function mostrarEditar() {
    if (!seleccionado) return alert("Selecciona un maestro");

    document.getElementById("vistaLista").style.display = "none";
    document.getElementById("vistaEditar").style.display = "block";

    limpiarFormularioEditar();

    e_nombre.value = seleccionado.nombre;
    e_apellidoP.value = seleccionado.apellidoP;
    e_apellidoM.value = seleccionado.apellidoM;
    e_matricula.value = seleccionado.matricula;
    e_materia.value = seleccionado.materia;
    e_salon.value = seleccionado.salon;
    e_correo.value = seleccionado.correo;
    e_telefono.value = seleccionado.numeroTelefono;
    e_direccion.value = seleccionado.direccion;
}

function volver() {
    document.getElementById("vistaAgregar").style.display = "none";
    document.getElementById("vistaEditar").style.display = "none";
    document.getElementById("vistaLista").style.display = "block";
}

// ===== CRUD =====

// Agregar
function guardarNuevo() {
    let maestro = {
        nombre: a_nombre.value,
        apellidoP: a_apellidoP.value,
        apellidoM: a_apellidoM.value,
        matricula: a_matricula.value,
        materia: a_materia.value,
        salon: a_salon.value,
        correo: a_correo.value,
        numeroTelefono: a_telefono.value,
        direccion: a_direccion.value
    };

    fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(maestro)
    }).then(() => {
        volver();
        cargar();
    });
}

// Editar
function guardarEdicion() {
    let maestro = {
        idMaestro: seleccionado.idMaestro,
        nombre: e_nombre.value,
        apellidoP: e_apellidoP.value,
        apellidoM: e_apellidoM.value,
        matricula: e_matricula.value,
        materia: e_materia.value,
        salon: e_salon.value,
        correo: e_correo.value,
        numeroTelefono: e_telefono.value,
        direccion: e_direccion.value
    };

    fetch(API + "/" + maestro.idMaestro, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(maestro)
    }).then(() => {
        volver();
        cargar();
    });
}

// Eliminar seleccionado
function eliminarSeleccionado() {
    if (!seleccionado) {
        alert("Selecciona un maestro");
        return;
    }

    let confirmar = confirm("¿Estás seguro de eliminar este maestro?");

    if (confirmar) {
        fetch(API + "/" + seleccionado.idMaestro, {
            method: "DELETE"
        }).then(() => {
            seleccionado = null;
            cargar();
        });
    }
}

// Inicial
cargar();

function limpiarFormularioAgregar() {
    document.querySelectorAll("#vistaAgregar input").forEach(i => i.value = "");
}

function limpiarFormularioEditar() {
    document.querySelectorAll("#vistaEditar input").forEach(i => i.value = "");
}