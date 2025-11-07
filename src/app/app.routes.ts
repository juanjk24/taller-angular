import { Routes } from '@angular/router';
import { InicioComponent } from './inicio/inicio';
import { AcercaComponent } from './acerca/acerca';
import { ListaTareasComponent } from './lista-tareas/lista-tareas';
import { PipeComponent } from './pipe-component/pipe-component';

export const routes: Routes = [
  { path: '', component: InicioComponent },
  { path: 'inicio', component: InicioComponent },
  { path: 'acerca', component: AcercaComponent },
  { path: 'tareas', component: ListaTareasComponent },
  { path: 'pipe', component: PipeComponent },
];
