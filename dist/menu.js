import * as readline from "readline";
import { crearTarea, agregarTarea, listarTareas, buscarTareas, getDificultadVisual, detalleTarea, } from "./tareas.js";
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});
export function menuPrincipal() {
    console.log("\n📋 MENÚ PRINCIPAL");
    console.log("1. Ver mis tareas");
    console.log("2. Buscar una tarea");
    console.log("3. Agregar una tarea");
    console.log("0. Salir");
    rl.question("\nElige una opción: ", (opcion) => {
        switch (opcion) {
            case "1":
                menuVerTareas();
                break;
            case "2":
                menuBuscarTarea();
                break;
            case "3":
                menuAgregarTarea();
                break;
            case "0":
                console.log("👋 Saliendo...");
                rl.close();
                break;
            default:
                console.log("❌ Opción no válida");
                menuPrincipal();
        }
    });
}
function menuVerTareas() {
    console.log("\n📋 VER TAREAS");
    console.log("1. Todas");
    console.log("2. Pendientes");
    console.log("3. En curso");
    console.log("4. Terminadas");
    console.log("0. Volver");
    rl.question("\nElige una opción: ", (opcion) => {
        let filtro = null;
        if (opcion === "2")
            filtro = "pendiente";
        if (opcion === "3")
            filtro = "en curso";
        if (opcion === "4")
            filtro = "terminada";
        if (opcion === "0")
            return menuPrincipal();
        if (!["1", "2", "3", "4"].includes(opcion)) {
            console.log("❌ Opción no válida");
            return menuVerTareas();
        }
        const lista = listarTareas(filtro);
        ordenarTareas(lista, menuVerTareas);
    });
}
function ordenarTareas(lista, callbackVolver) {
    if (lista.length === 0) {
        console.log("\n⚠️ No hay tareas para mostrar");
        return callbackVolver();
    }
    console.log("\n📊 Ordenar tareas:");
    console.log("1. Por fecha de creación");
    console.log("2. Por vencimiento");
    console.log("3. Alfabéticamente (título)");
    console.log("Enter. Sin ordenar");
    rl.question("\nElige opción de ordenamiento: ", (opcion) => {
        let ordenadas = [...lista];
        if (opcion === "1") {
            ordenadas.sort((a, b) => a.fechaCreacion.getTime() - b.fechaCreacion.getTime());
        }
        else if (opcion === "2") {
            ordenadas.sort((a, b) => {
                if (!a.vencimiento)
                    return 1;
                if (!b.vencimiento)
                    return -1;
                return a.vencimiento.getTime() - b.vencimiento.getTime();
            });
        }
        else if (opcion === "3") {
            ordenadas.sort((a, b) => a.titulo.localeCompare(b.titulo));
        }
        mostrarListadoTareas(ordenadas, callbackVolver);
    });
}
function mostrarListadoTareas(lista, callbackVolver) {
    console.log("\n📋 LISTADO DE TAREAS:");
    lista.forEach((t, i) => console.log(`${i + 1}. ${t.titulo} (${t.estado}) [${getDificultadVisual(t.dificultad)}]`));
    console.log("0. Volver");
    rl.question("\nElige una tarea para ver detalles o 0 para volver: ", (opcion) => {
        if (opcion === "0")
            return callbackVolver();
        const index = parseInt(opcion) - 1;
        if (isNaN(index) || index < 0 || index >= lista.length) {
            console.log("❌ Opción no válida");
            return mostrarListadoTareas(lista, callbackVolver);
        }
        menuDetalleTarea(lista[index], callbackVolver);
    });
}
function menuDetalleTarea(tarea, callbackVolver) {
    console.log("\n📋 DETALLE DE TAREA");
    console.log(detalleTarea(tarea));
    console.log("\n0. Volver");
    rl.question("\nElige una opción: ", (opcion) => {
        if (opcion === "0")
            return callbackVolver();
        console.log("❌ Opción no válida");
        menuDetalleTarea(tarea, callbackVolver);
    });
}
function menuBuscarTarea() {
    rl.question("\n🔍 Ingresa palabra clave para buscar: ", (palabra) => {
        const resultados = buscarTareas(palabra);
        if (resultados.length === 0) {
            console.log("\n⚠️ No se encontraron coincidencias.");
            return menuPrincipal();
        }
        ordenarTareas(resultados, menuPrincipal);
    });
}
function menuAgregarTarea() {
    console.log("\n➕ AGREGAR NUEVA TAREA");
    rl.question("Título: ", (titulo) => {
        rl.question("Descripción (opcional): ", (descripcion) => {
            rl.question("Vencimiento (YYYY-MM-DD o enter para omitir): ", (vencimiento) => {
                rl.question("Dificultad (1=fácil, 2=medio, 3=difícil): ", (dif) => {
                    try {
                        const tarea = crearTarea(titulo, descripcion, vencimiento || null, Number(dif) || 1);
                        agregarTarea(tarea);
                        console.log("✅ Tarea guardada!");
                    }
                    catch (err) {
                        console.log("❌ Error: " + err.message);
                    }
                    menuPrincipal();
                });
            });
        });
    });
}
