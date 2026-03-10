const prompt=require("prompt-sync") ({sigint:true});
// Array para almacenar tareas
let tareas = [];
let categoriasNombres = [
    "Trabajo",
    "Personal", 
    //Agregar más categorías según sea necesario    
];

//Funcion que muestra las categorias
function mostrarCategorias() {
    console.log("--- Categorías Existentes ---");
    categoriasNombres.forEach((categoria, index) => {
        console.log(`${index}. ${categoria}`);
    });
}

// Función para agregar una categoría
function agregarCategoria(nombreCategoria) {
    if (!categoriasNombres.includes(nombreCategoria)) {
        categoriasNombres.push(nombreCategoria);
        console.log(`La categoría "${nombreCategoria}" ha sido agregada.`);
    } else {
        console.log(`La categoría "${nombreCategoria}" ya existe.`);
    }
}

// Función para agregar una tarea al array
function agregarTarea(nombreRecibido, fechaLimiteRecibida = null) {
    mostrarCategorias();
    let categoriaSeleccionada = parseInt(prompt("Seleccione el índice de la categoría para la tarea: "));
    if (categoriaSeleccionada >= 0 && categoriaSeleccionada < categoriasNombres.length) {
        tareas.push({ nombre : nombreRecibido , completada : false , fechaLimite : fechaLimiteRecibida, categoria : categoriasNombres[categoriaSeleccionada] });
        console.log("La tarea ha sido agregada correctamente.");
    } else {
        console.log("Índice de categoría inválido.");
    }
}

// Eliminar una tarea
function eliminarTarea(indice) {
    if (indice >= 0 && indice < tareas.length) {
        tareas.splice(indice, 1); //splice elimina el elemento. El primero da la posicionm el segundo la cant.
        console.log("La tarea ha sido eliminada correctamente.");
    } else {
        console.log("Índice de tarea inválido.");
    }
}

// Funcion para marcar una tarea como completada
function completarTarea(indice) {
    if (indice >= 0 && indice < tareas.length) {
        tareas[indice].completada = true;
        console.log("La tarea ha sido marcada como completada.");
    } else {
        console.log("Índice de tarea inválido.");
    }
}

// Funcion para modificar una tarea especifica
function modificarTarea(indice, nuevoNombre, nuevaFechaLimite = null, nuevaCategoria = null) {
    if (indice >= 0 && indice < tareas.length) {
        tareas[indice].nombre = nuevoNombre !== undefined ? nuevoNombre : tareas[indice].nombre; // Si el nuevo nombre no es vacío, se actualiza, de lo contrario se mantiene el original
        tareas[indice].fechaLimite = nuevaFechaLimite !== undefined ? nuevaFechaLimite : tareas[indice].fechaLimite; // Si la nueva fecha límite no es vacía, se actualiza, de lo contrario se mantiene la original   
        tareas[indice].categoria = nuevaCategoria !== undefined ? nuevaCategoria : tareas[indice].categoria; // Si la nueva categoría no es vacía, se actualiza, de lo contrario se mantiene la original
        console.log("La tarea ha sido modificada correctamente.");
    } else {
        console.log("Índice de tarea inválido.");
    }
}    
//Funcion que filtra tareas por categoría
function filtrarTareasPorCategoria(numeroCategoria) {
    let tareasFiltradas = tareas.filter(function(tarea) {
        return tarea.categoria === numeroCategoria;
    });
    return tareasFiltradas;
}
// Funcion que muestra cantidad de tareas completadas por categoria
function mostrarTareasCompletadasPorCategoria(numeroCategoria) {
    let tareasCategoria = filtrarTareasPorCategoria(numeroCategoria);
    let tareasCompletadas = tareasCategoria.reduce(function(contador, tarea) {
        return tarea.completada ? contador + 1 : contador;
    }, 0);
    let tareasTotales = tareasCategoria.length;
    console.log(`Cantidad de tareas completadas en la categoría ${numeroCategoria}: ${tareasCompletadas} de ${tareasTotales} tareas.`);
}

//Funcion que muestra las tareas por completar
function mostrarTareasPorCompletar() {
    console.log("--- Tareas por Completar ---");
    tareas.forEach(function(tarea, indice) {
        if (!tarea.completada) {
            console.log(`${indice}: ${tarea.nombre} (Categoría: ${tarea.categoria})`);
        }
    });
}

// Funcion para mostrar el menu de opciones
function mostrarMenu() {
    console.log("--- Menú de Opciones ---");
    console.log("1. Agregar tarea");
    console.log("2. Eliminar tarea");
    console.log("3. Marcar tarea como completada");
    console.log("4. Modificar tarea");
    console.log("5. Mostrar tareas");
    console.log("6. Mostrar categorías");
    console.log("7. Agregar categoría");
    console.log("8. Filtrar tareas por categoría");
    console.log("9. Mostrar cantidad de tareas completadas por categoría");
    console.log("10. Mostrar tareas por completar");
    console.log("0. Salir");
}

//Funcion para interactuar con el usuario
function interactuarConUsuario() {
    let opcion = -1;
    while (opcion !== 0) {
        mostrarMenu();
        opcion = parseInt(prompt("Seleccione una opción: "));

        switch (opcion) {
            case 1:
                let nombreTareaNueva = prompt("Ingrese el nombre de la tarea: ");
                let fechaLimiteNueva = prompt("Ingrese la fecha límite (opcional, formato DD-MM-AAAA): ");
                agregarTarea(nombreTareaNueva, fechaLimiteNueva);
                break;
            case 2:
                let indiceEliminar = parseInt(prompt("Ingrese el índice de la tarea a eliminar: "));
                eliminarTarea(indiceEliminar);
                break;
            case 3:
                let indiceCompletar = parseInt(prompt("Ingrese el índice de la tarea a marcar como completada: "));
                completarTarea(indiceCompletar);
                break;
            case 4:
                let indiceModificar = parseInt(prompt("Ingrese el índice de la tarea a modificar: "));
                if (indiceModificar >= 0 && indiceModificar < tareas.length) {
                    console.log("¿Que propiedad desea modificar?");
                    console.log("1. Nombre");
                    console.log("2. Fecha límite");
                    console.log("3. Categoría");
                    let opcion = parseInt(prompt("Seleccione la propiedad a modificar: "));
                    switch (opcion) {
                        case 1:
                            let nuevoNombre = prompt("Ingrese el nuevo nombre de la tarea: ");
                            modificarTarea(indiceModificar, nuevoNombre);
                            break;
                        case 2:
                            let nuevaFechaLimite = prompt("Ingrese la nueva fecha límite (opcional, formato DD-MM-AAAA): ");
                            modificarTarea(indiceModificar, undefined, nuevaFechaLimite);
                            break;
                        case 3:
                            let nuevaCategoria = prompt("Ingrese la nueva categoría: ");
                            if (nuevaCategoria >=0 && nuevaCategoria < categoriasNombres.length) {
                            modificarTarea(indiceModificar, undefined, undefined, nuevaCategoria);
                            } else {
                                console.log("Categoría inválida.");
                            }
                            break;
                        default:
                            console.log("Opción inválida.");
                    }
                } else {
                    console.log("Índice de tarea inválido.");
                }
                break;
            case 5:
                console.log("--- Lista de Tareas ---");
                console.log(tareas);
                break;
            case 6:
                mostrarCategorias();
                break;
            case 7:
                let nuevaCategoria = prompt("Ingrese el nombre de la nueva categoría: ");
                agregarCategoria(nuevaCategoria);
                break;
            case 8:
                mostrarCategorias();
                let numeroCategoria = parseInt(prompt("Ingrese el número de la categoría por la que desea filtrar: "));
                let tareasFiltradas = filtrarTareasPorCategoria(numeroCategoria);
                console.log("--- Tareas filtradas ---");
                console.log(tareasFiltradas);
                break;    
            case 9:
                mostrarCategorias();
                let numeroCategoriaCompletadas = parseInt(prompt("Ingrese el número de la categoría para mostrar la cantidad de tareas completadas: "));
                mostrarTareasCompletadasPorCategoria(numeroCategoriaCompletadas);
                break;
            case 10:
                mostrarTareasPorCompletar();
                break;    
            case 0: 
                console.log("Gracias por usar el gestor de tareas. ¡Hasta luego!");
                break;
            default:
                console.log("Opción inválida. Por favor, seleccione una opción válida.");
        }
    }

}

interactuarConUsuario();