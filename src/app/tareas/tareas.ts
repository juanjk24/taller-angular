import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-tareas',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './tareas.html',
  styleUrls: ['./tareas.css']
})
export class TareasComponent {
  tareas: string[] = ['Estudiar Angular', 'Hacer ejercicio', 'Leer un libro'];

  eliminarTarea(index: number) {
    this.tareas.splice(index, 1);
  }
}
