
const nuevaTarea = document.getElementById("nuevaTarea");
const btnAgregar = document.getElementById("btnAgregar");
const listaTareas = document.getElementById("listaTareas");
const contador = document.getElementById("contador");

function actualizarContador() {
    const pendientes = document.querySelectorAll(
        "#listaTareas li:not(.completada)"
    ).length;

    contador.textContent = "Tareas pendientes: " + pendientes;
}

function agregarTarea() {
    const texto = nuevaTarea.value.trim();

    if (texto === "") {
        alert("Por favor, escribe una tarea.");
        return;
    }

    const elemento = document.createElement("li");

    const nombre = document.createElement("span");
    nombre.textContent = texto;

    const acciones = document.createElement("div");
    acciones.className = "acciones";

    const btnCompletar = document.createElement("button");
    btnCompletar.textContent = "Completar";

    btnCompletar.addEventListener("click", () => {
        elemento.classList.toggle("completada");
        actualizarContador();
    });

    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar";
    btnEliminar.className = "btnEliminar";

    btnEliminar.addEventListener("click", () => {
        elemento.remove();
        actualizarContador();
    });

    acciones.appendChild(btnCompletar);
    acciones.appendChild(btnEliminar);

    elemento.appendChild(nombre);
    elemento.appendChild(acciones);

    listaTareas.appendChild(elemento);

    nuevaTarea.value = "";
    actualizarContador();
}

btnAgregar.addEventListener("click", agregarTarea);

nuevaTarea.addEventListener("keydown", (evento) => {
    if (evento.key === "Enter") {
        agregarTarea();
    }
});

actualizarContador();
