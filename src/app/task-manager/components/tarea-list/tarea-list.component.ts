import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { Observable } from "rxjs";
import { Tarea } from "../../models/tarea.model";
import { TareaService } from "../../services/tarea.service";


@Component({
  selector: 'tarea-list',
  templateUrl: './tarea-list.component.html',
  standalone: true,
  imports: [CommonModule],
  styleUrls: ['./tarea-list.component.scss']
})
export class TareaListComponent{
  
  tareas$: Observable<Tarea[]>;
  
  constructor (private servicio: TareaService){
    this.tareas$ = this.servicio.obtenerTareas();
  }
  
  alModificar(tarea: Tarea): void {
    const nuevoTitulo = prompt('Nuevo título:', tarea.titulo);
    const nuevaDescripcion = prompt('Nueva descripción:', tarea.descripcion);

    if (nuevoTitulo !== null && nuevaDescripcion !== null) {
      this.servicio.modificarTarea(tarea.id, nuevoTitulo.trim(), nuevaDescripcion.trim());
    }
  }

 
  alAlternar(id: string): void {
    this.servicio.alternarEstadoTarea(id);
  }

 
  alEliminar(id: string): void {
    if (confirm('¿Estás seguro de que quieres eliminar esta tarea?')) {
      this.servicio.eliminarTarea(id);
    }
  }
  trackByTareaId(index: number, tarea: Tarea): string {
    return tarea.id;
  }
}