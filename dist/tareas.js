export const tareas = [];
export function crearTarea(titulo, descripcion = "", vencimiento = null, dificultad = 1) {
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
export function agregarTarea(t) {
    tareas.push(t);
}
export function listarTareas(filtro = null) {
    return tareas.filter((t) => !filtro || t.estado === filtro);
}
export function buscarTareas(palabra) {
    return tareas.filter((t) => t.titulo.toLowerCase().includes(palabra.toLowerCase()));
}
export function getDificultadVisual(d) {
    return "⭐".repeat(d);
}
export function detalleTarea(t) {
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
