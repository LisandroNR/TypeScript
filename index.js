"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
var readline = require("readline");
// ===================
// VARIABLES GLOBALES
// ===================
var rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});
var tareas = [];
// ===================
// FUNCIONES AUXILIARES
// ===================
function crearTarea(titulo, descripcion, vencimiento, dificultad) {
    if (descripcion === void 0) { descripcion = ""; }
    if (vencimiento === void 0) { vencimiento = null; }
    if (dificultad === void 0) { dificultad = 1; }
    if (!titulo || titulo.length > 100) {
        throw new Error("Título obligatorio y debe tener menos de 100 caracteres");
    }
    return {
        titulo: titulo,
        descripcion: descripcion.slice(0, 500),
        estado: "pendiente",
        fechaCreacion: new Date(),
        ultimaEdicion: new Date(),
        vencimiento: vencimiento ? new Date(vencimiento) : null,
        dificultad: dificultad,
    };
}
function agregarTarea(t) {
    tareas.push(t);
}
function listarTareas(filtro) {
    if (filtro === void 0) { filtro = null; }
    return tareas.filter(function (t) { return !filtro || t.estado === filtro; });
}
function buscarTareas(palabra) {
    return tareas.filter(function (t) {
        return t.titulo.toLowerCase().includes(palabra.toLowerCase());
    });
}
function getDificultadVisual(d) {
    return "⭐".repeat(d);
}
function detalleTarea(t) {
    return "\n\uD83D\uDCCC ".concat(t.titulo, "\n\uD83D\uDCDD Descripci\u00F3n: ").concat(t.descripcion || "Sin descripción", "\n\uD83D\uDCCA Estado: ").concat(t.estado, "\n\uD83D\uDCAA Dificultad: ").concat(getDificultadVisual(t.dificultad), "\n\uD83D\uDCC5 Creaci\u00F3n: ").concat(t.fechaCreacion.toLocaleString(), "\n\uD83D\uDEE0 \u00DAltima edici\u00F3n: ").concat(t.ultimaEdicion.toLocaleString(), "\n\u23F3 Vencimiento: ").concat(t.vencimiento ? t.vencimiento.toLocaleDateString() : "Sin datos", "\n  ").trim();
}
// ===================
// ORDENAMIENTO
// ===================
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
    rl.question("\nElige opción de ordenamiento: ", function (opcion) {
        var ordenadas = __spreadArray([], lista, true);
        if (opcion === "1") {
            ordenadas.sort(function (a, b) { return a.fechaCreacion.getTime() - b.fechaCreacion.getTime(); });
        }
        else if (opcion === "2") {
            ordenadas.sort(function (a, b) {
                if (!a.vencimiento)
                    return 1;
                if (!b.vencimiento)
                    return -1;
                return a.vencimiento.getTime() - b.vencimiento.getTime();
            });
        }
        else if (opcion === "3") {
            ordenadas.sort(function (a, b) { return a.titulo.localeCompare(b.titulo); });
        }
        mostrarListadoTareas(ordenadas, callbackVolver);
    });
}
// ===================
// MENÚ PRINCIPAL
// ===================
function menuPrincipal() {
    console.log("\n📋 MENÚ PRINCIPAL");
    console.log("1. Ver mis tareas");
    console.log("2. Buscar una tarea");
    console.log("3. Agregar una tarea");
    console.log("0. Salir");
    rl.question("\nElige una opción: ", function (opcion) {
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
// ===================
// MENÚ VER TAREAS
// ===================
function menuVerTareas() {
    console.log("\n📋 VER TAREAS");
    console.log("1. Todas");
    console.log("2. Pendientes");
    console.log("3. En curso");
    console.log("4. Terminadas");
    console.log("0. Volver");
    rl.question("\nElige una opción: ", function (opcion) {
        var filtro = null;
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
        var lista = listarTareas(filtro);
        ordenarTareas(lista, menuVerTareas);
    });
}
// ===================
// LISTADO DE TAREAS
// ===================
function mostrarListadoTareas(lista, callbackVolver) {
    console.log("\n📋 LISTADO DE TAREAS:");
    lista.forEach(function (t, i) {
        return console.log("".concat(i + 1, ". ").concat(t.titulo, " (").concat(t.estado, ") [").concat(getDificultadVisual(t.dificultad), "]"));
    });
    console.log("0. Volver");
    rl.question("\nElige una tarea para ver detalles o 0 para volver: ", function (opcion) {
        if (opcion === "0")
            return callbackVolver();
        var index = parseInt(opcion) - 1;
        if (isNaN(index) || index < 0 || index >= lista.length) {
            console.log("❌ Opción no válida");
            return mostrarListadoTareas(lista, callbackVolver);
        }
        menuDetalleTarea(lista[index], callbackVolver);
    });
}
// ===================
// DETALLE DE TAREA
// ===================
function menuDetalleTarea(tarea, callbackVolver) {
    console.log("\n📋 DETALLE DE TAREA");
    console.log(detalleTarea(tarea));
    console.log("\n0. Volver");
    rl.question("\nElige una opción: ", function (opcion) {
        if (opcion === "0")
            return callbackVolver();
        console.log("❌ Opción no válida");
        menuDetalleTarea(tarea, callbackVolver);
    });
}
// ===================
// BUSCAR TAREA
// ===================
function menuBuscarTarea() {
    rl.question("\n🔍 Ingresa palabra clave para buscar: ", function (palabra) {
        var resultados = buscarTareas(palabra);
        if (resultados.length === 0) {
            console.log("\n⚠️ No se encontraron coincidencias.");
            return menuPrincipal();
        }
        ordenarTareas(resultados, menuPrincipal);
    });
}
// ===================
// AGREGAR TAREA
// ===================
function menuAgregarTarea() {
    console.log("\n➕ AGREGAR NUEVA TAREA");
    rl.question("Título: ", function (titulo) {
        rl.question("Descripción (opcional): ", function (descripcion) {
            rl.question("Vencimiento (YYYY-MM-DD o enter para omitir): ", function (vencimiento) {
                rl.question("Dificultad (1=fácil, 2=medio, 3=difícil): ", function (dif) {
                    try {
                        var tarea = crearTarea(titulo, descripcion, vencimiento || null, Number(dif) || 1);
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
// ===================
// INICIO DEL PROGRAMA
// ===================
menuPrincipal();
