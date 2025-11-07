import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TareasService, Tarea } from '../tareas';

@Component({
  selector: 'app-lista-tareas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './lista-tareas.html',
  styleUrls: ['./lista-tareas.css']
})
export class ListaTareasComponent {
  tareas: Tarea[] = [];
  nuevaTarea = '';

  constructor(private tareasService: TareasService) {}

  ngOnInit() {
    this.tareas = this.tareasService.obtenerTareas();
  }

  agregar() {
    if (this.nuevaTarea.trim()) {
      this.tareasService.agregarTarea(this.nuevaTarea);
      this.nuevaTarea = '';
    }
  }

  toggle(id: number) {
    this.tareasService.toggleCompletada(id);
  }

  eliminar(id: number) {
    this.tareasService.eliminarTarea(id);
  }
}
