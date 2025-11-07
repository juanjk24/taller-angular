import { Injectable } from '@angular/core';

export interface Tarea {
  id: number;
  titulo: string;
  completada: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class TareasService {
  private tareas: Tarea[] = [
    { id: 1, titulo: 'Aprender Angular', completada: false },
    { id: 2, titulo: 'Hacer ejercicio', completada: true },
  ];

  obtenerTareas(): Tarea[] {
    return this.tareas;
  }

  agregarTarea(titulo: string): void {
    const nueva: Tarea = {
      id: this.tareas.length + 1,
      titulo,
      completada: false
    };
    this.tareas.push(nueva);
  }

  toggleCompletada(id: number): void {
    const tarea = this.tareas.find(t => t.id === id);
    if (tarea) tarea.completada = !tarea.completada;
  }

  eliminarTarea(id: number): void {
    this.tareas = this.tareas.filter(t => t.id !== id);
  }
}
