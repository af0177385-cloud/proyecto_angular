import { Component, HostBinding } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-listado',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './listado.html',
  styleUrls: ['./listado.css']
})
export class ListadoComponent {

  // ✔ requisito @HostBinding
  @HostBinding('class') clases = 'd-block';

  // ✔ array de tareas
  tareas: { nombre: string, hecha: boolean }[] = [
    { nombre: 'Aprender Angular', hecha: false },
    { nombre: 'Practicar Bootstrap', hecha: false }
  ];

  // ✔ agregar tarea desde input
  agregarTarea(valor: string) {
    if (valor.trim() !== '') {
      this.tareas.push({ nombre: valor, hecha: false });
    }
  }

  // ✔ eliminar tarea
  eliminarTarea(index: number) {
    this.tareas.splice(index, 1);
  }

  // ✔ marcar como hecha
  toggleTarea(index: number) {
    this.tareas[index].hecha = !this.tareas[index].hecha;
  }
}