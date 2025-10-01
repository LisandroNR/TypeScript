import { Tarea, Estado } from "./modelos.js";

export const tareas: Tarea[] = [];

export function crearTarea(
  titulo: string,
  descripcion: string = "",
  vencimiento: string | null = null,
  dificultad: 1 | 2 | 3 = 1
): Tarea {
  if (!titulo || titulo.length > 100) {
    throw new Error("Título obligatorio y debe tener menos de 100 caracteres");
  }
  return {
    titulo,
    descripcion: descripcion.slice(0, 500),
    estado: "pendiente",
    fechaCreacion: new Date(),
    ultimaEdicion: new Date(),
    vencimiento: vencimiento ? new Date(vencimiento) : null,
    dificultad,
  };
}

export function agregarTarea(t: Tarea): void {
  tareas.push(t);
}

export function listarTareas(filtro: Estado | null = null): Tarea[] {
  return tareas.filter((t) => !filtro || t.estado === filtro);
}

export function buscarTareas(palabra: string): Tarea[] {
  return tareas.filter((t) =>
    t.titulo.toLowerCase().includes(palabra.toLowerCase())
  );
}

export function getDificultadVisual(d: 1 | 2 | 3): string {
  return "⭐".repeat(d);
}

export function detalleTarea(t: Tarea): string {
  return `
📌 ${t.titulo}
📝 Descripción: ${t.descripcion || "Sin descripción"}
📊 Estado: ${t.estado}
💪 Dificultad: ${getDificultadVisual(t.dificultad)}
📅 Creación: ${t.fechaCreacion.toLocaleString()}
🛠 Última edición: ${t.ultimaEdicion.toLocaleString()}
⏳ Vencimiento: ${t.vencimiento ? t.vencimiento.toLocaleDateString() : "Sin datos"}
  `.trim();
}