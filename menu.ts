import * as readline from "readline";
import { Estado, Tarea } from "./modelos.js";
import {
  tareas,
  crearTarea,
  agregarTarea,
  listarTareas,
  buscarTareas,
  getDificultadVisual,
  detalleTarea,
} from "./tareas.js";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

export function menuPrincipal(): void {
  console.log("\n📋 MENÚ PRINCIPAL");
  console.log("1. Ver mis tareas");
  console.log("2. Buscar una tarea");
  console.log("3. Agregar una tarea");
  console.log("0. Salir");

  rl.question("\nElige una opción: ", (opcion: string) => {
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

function menuVerTareas(): void {
  console.log("\n📋 VER TAREAS");
  console.log("1. Todas");
  console.log("2. Pendientes");
  console.log("3. En curso");
  console.log("4. Terminadas");
  console.log("0. Volver");

  rl.question("\nElige una opción: ", (opcion: string) => {
    let filtro: Estado | null = null;
    if (opcion === "2") filtro = "pendiente";
    if (opcion === "3") filtro = "en curso";
    if (opcion === "4") filtro = "terminada";

    if (opcion === "0") return menuPrincipal();

    if (!["1", "2", "3", "4"].includes(opcion)) {
      console.log("❌ Opción no válida");
      return menuVerTareas();
    }

    const lista = listarTareas(filtro);
    ordenarTareas(lista, menuVerTareas);
  });
}

function ordenarTareas(lista: Tarea[], callbackVolver: () => void): void {
  if (lista.length === 0) {
    console.log("\n⚠️ No hay tareas para mostrar");
    return callbackVolver();
  }

  console.log("\n📊 Ordenar tareas:");
  console.log("1. Por fecha de creación");
  console.log("2. Por vencimiento");
  console.log("3. Alfabéticamente (título)");
  console.log("Enter. Sin ordenar");

  rl.question("\nElige opción de ordenamiento: ", (opcion: string) => {
    let ordenadas = [...lista];

    if (opcion === "1") {
      ordenadas.sort((a, b) => a.fechaCreacion.getTime() - b.fechaCreacion.getTime());
    } else if (opcion === "2") {
      ordenadas.sort((a, b) => {
        if (!a.vencimiento) return 1;
        if (!b.vencimiento) return -1;
        return a.vencimiento.getTime() - b.vencimiento.getTime();
      });
    } else if (opcion === "3") {
      ordenadas.sort((a, b) => a.titulo.localeCompare(b.titulo));
    }

    mostrarListadoTareas(ordenadas, callbackVolver);
  });
}

function mostrarListadoTareas(lista: Tarea[], callbackVolver: () => void): void {
  console.log("\n📋 LISTADO DE TAREAS:");
  lista.forEach((t, i) =>
    console.log(`${i + 1}. ${t.titulo} (${t.estado}) [${getDificultadVisual(t.dificultad)}]`)
  );
  console.log("0. Volver");

  rl.question("\nElige una tarea para ver detalles o 0 para volver: ", (opcion: string) => {
    if (opcion === "0") return callbackVolver();

    const index = parseInt(opcion) - 1;
    if (isNaN(index) || index < 0 || index >= lista.length) {
      console.log("❌ Opción no válida");
      return mostrarListadoTareas(lista, callbackVolver);
    }

    menuDetalleTarea(lista[index], callbackVolver);
  });
}

function menuDetalleTarea(tarea: Tarea, callbackVolver: () => void): void {
  console.log("\n📋 DETALLE DE TAREA");
  console.log(detalleTarea(tarea));
  console.log("\n0. Volver");

  rl.question("\nElige una opción: ", (opcion: string) => {
    if (opcion === "0") return callbackVolver();
    console.log("❌ Opción no válida");
    menuDetalleTarea(tarea, callbackVolver);
  });
}

function menuBuscarTarea(): void {
  rl.question("\n🔍 Ingresa palabra clave para buscar: ", (palabra: string) => {
    const resultados = buscarTareas(palabra);
    if (resultados.length === 0) {
      console.log("\n⚠️ No se encontraron coincidencias.");
      return menuPrincipal();
    }
    ordenarTareas(resultados, menuPrincipal);
  });
}

function menuAgregarTarea(): void {
  console.log("\n➕ AGREGAR NUEVA TAREA");

  rl.question("Título: ", (titulo: string) => {
    rl.question("Descripción (opcional): ", (descripcion: string) => {
      rl.question("Vencimiento (YYYY-MM-DD o enter para omitir): ", (vencimiento: string) => {
        rl.question("Dificultad (1=fácil, 2=medio, 3=difícil): ", (dif: string) => {
          try {
            const tarea = crearTarea(
              titulo,
              descripcion,
              vencimiento || null,
              (Number(dif) as 1 | 2 | 3) || 1
            );
            agregarTarea(tarea);
            console.log("✅ Tarea guardada!");
          } catch (err: any) {
            console.log("❌ Error: " + err.message);
          }
          menuPrincipal();
        });
      });
    });
  });
}