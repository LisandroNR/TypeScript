export type Estado = "pendiente" | "en curso" | "terminada" | "cancelada";

export interface Tarea {
  titulo: string;
  descripcion: string;
  estado: Estado;
  fechaCreacion: Date;
  ultimaEdicion: Date;
  vencimiento: Date | null;
  dificultad: 1 | 2 | 3;
}