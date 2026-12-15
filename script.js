
const nuevaTarea = document.getElementById("nuevaTarea");
const btnAgregar = document.getElementById("btnAgregar");
const listaTareas = document.getElementById("listaTareas");
const contador = document.getElementById("contador");

// Recuperar las tareas guardadas
let tareas = JSON.parse(localStorage.getItem("misTareas")) || [];

function guardarTareas() {
    localStorage.setItem("misTareas", JSON.stringify(tareas));
}

function actualizarContador() {
    const pendientes = tareas.filter(
        tarea => !tarea.completada
    ).length;

    contador.textContent = "Tareas pendientes: " + pendientes;
}

function mostrarTareas() {
    listaTareas.innerHTML = "";

    tareas.forEach((tarea, indice) => {
        const elemento = document.createElement("li");

        if (tarea.completada) {
            elemento.classList.add("completada");
        }

        const nombre = document.createElement("span");
        nombre.textContent = tarea.texto;

        const acciones = document.createElement("div");
        acciones.className = "acciones";

        const btnCompletar = document.createElement("button");
        btnCompletar.textContent = tarea.completada
            ? "Desmarcar"
            : "Completar";

        btnCompletar.addEventListener("click", () => {
            tareas[indice].completada =
                !tareas[indice].completada;

            guardarTareas();
            mostrarTareas();
        });

        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Eliminar";
        btnEliminar.className = "btnEliminar";

        btnEliminar.addEventListener("click", () => {
            tareas.splice(indice, 1);
            guardarTareas();
            mostrarTareas();
        });

        acciones.appendChild(btnCompletar);
        acciones.appendChild(btnEliminar);

        elemento.appendChild(nombre);
        elemento.appendChild(acciones);

        listaTareas.appendChild(elemento);
    });

    actualizarContador();
}

function agregarTarea() {
    const texto = nuevaTarea.value.trim();

    if (texto === "") {
        alert("Por favor, escribe una tarea.");
        return;
    }

    tareas.push({
        texto: texto,
        completada: false
    });

    guardarTareas();

    nuevaTarea.value = "";
    mostrarTareas();
}

btnAgregar.addEventListener("click", agregarTarea);

nuevaTarea.addEventListener("keydown", (evento) => {
    if (evento.key === "Enter") {
        agregarTarea();
    }
});

// Mostrar las tareas guardadas al abrir la aplicación
mostrarTareas();
