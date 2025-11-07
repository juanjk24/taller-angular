import { Component } from '@angular/core';
import { CapitalizarPipe } from '../capitalizar-pipe';

@Component({
  selector: 'app-pipe-component',
  imports: [CapitalizarPipe],
  templateUrl: './pipe-component.html',
  styleUrl: './pipe-component.css',
})
export class PipeComponent {
  nombre = 'jUan';
}
