import { Component } from '@angular/core';
import { ListadoComponent } from './components/listado/listado';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ListadoComponent],
  templateUrl: './app.html'
})
export class App {}