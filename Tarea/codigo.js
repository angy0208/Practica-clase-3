let tareas = [
    { id: "tarea-1", texto: "Hacer los ejercicios de programación", completada: false },
    { id: "tarea-2", texto: "Estudiar para Systems Engineering", completada: true }
];

const inputTarea = document.querySelector("#input-tarea");
const btnAgregar = document.querySelector("#btn-agregar");
const listaTareas = document.querySelector("#lista-tareas");

function renderizarTareas(arregloTareas) {
    listaTareas.innerHTML = "";
    const fragmento = document.createDocumentFragment();

    arregloTareas.forEach(tarea => {
        const li = document.createElement("li");
        li.dataset.id = tarea.id;

        if (tarea.completada) {
            li.classList.add("completada");
        }

        const spanTexto = document.createElement("span");
        spanTexto.textContent = tarea.texto;

        const divBotones = document.createElement("div");

        const botonCheck = document.createElement("button");
        botonCheck.classList.add("btn-check");
        botonCheck.textContent = tarea.completada ? "Desmarcar" : "Listo";

        const botonBorrar = document.createElement("button");
        botonBorrar.classList.add("btn-borrar");
        botonBorrar.textContent = "Eliminar";

        divBotones.appendChild(botonCheck);
        divBotones.appendChild(botonBorrar);
        li.appendChild(spanTexto);
        li.appendChild(divBotones);

        fragmento.appendChild(li);
    });

    listaTareas.appendChild(fragmento);
}

btnAgregar.addEventListener("click", () => {
    const textoTarea = inputTarea.value.trim();

    if (textoTarea === "") {
        alert("Por favor, escribe algo primero");
        return;
    }

    const nuevaTarea = {
        id: "tarea-" + Date.now(),
        texto: textoTarea,
        completada: false
    };

    tareas.push(nuevaTarea);
    renderizarTareas(tareas);
    inputTarea.value = "";
});

listaTareas.addEventListener("click", (e) => {
    const liPadre = e.target.closest("li");
    if (!liPadre) return;
    
    const idTarea = liPadre.dataset.id;

    if (e.target.classList.contains("btn-borrar")) {
        tareas = tareas.filter(tarea => tarea.id !== idTarea);
        renderizarTareas(tareas);
    }

    if (e.target.classList.contains("btn-check")) {
        tareas = tareas.map(tarea => {
            if (tarea.id === idTarea) {
                tarea.completada = !tarea.completada;
            }
            return tarea;
        });
        renderizarTareas(tareas);
    }
});

renderizarTareas(tareas);