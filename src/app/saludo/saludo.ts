import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-saludo',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './saludo.html',
  styleUrls: ['./saludo.css']
})
export class SaludoComponent {
  nombre: string = '';
}
