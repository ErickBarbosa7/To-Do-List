import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Tarea } from '../models/tarea.model';

@Injectable({
  providedIn: 'root'
})
export class TareaService {
  private tareas$ = new BehaviorSubject<Tarea[]>([]);
  constructor() {}
    //metodo para obtener tareas
    obtenerTareas(): Observable<Tarea[]>{
      return this.tareas$.asObservable();
    }
   //metodo para agregar tarea
    agregarTarea(titulo: string, descripcion: string): void {
      const nuevaTarea: Tarea = {
        id: Date.now().toString(),
        titulo,
        descripcion,
        completada: false
      };
      //tareas actuales
      const tareasActuales = this.tareas$.getValue();
      //agregar nueva tarea
      this.tareas$.next([...tareasActuales, nuevaTarea]);
    }

    eliminarTarea(id: string): void {
    const tareasActuales = this.tareas$.getValue();
    // Filtramos la tarea y creamos un nuevo arreglo
    const tareasFiltradas = tareasActuales.filter(tarea => tarea.id !== id);
    // Emitimos el nuevo arreglo
    this.tareas$.next(tareasFiltradas);
  }
  
  alternarEstadoTarea(id: string): void {
    const tareasActuales = this.tareas$.getValue();
    const tareasActualizadas = tareasActuales.map(tarea => {
      // Si es la tarea que buscamos
      if (tarea.id === id) {
        return {
          ...tarea,
          completada: !tarea.completada
        };
      }
      // la devolvemos tal cual
      return tarea;
    });
    
    this.tareas$.next(tareasActualizadas);
  }

  
  modificarTarea(id: string, nuevoTitulo: string, nuevaDescripcion: string): void {
    const tareasActuales = this.tareas$.getValue();
    const tareasActualizadas = tareasActuales.map(tarea => {
      if (tarea.id === id) {
        // Devolvemos una copia con los nuevos datos
        return {
          ...tarea,
          titulo: nuevoTitulo,
          descripcion: nuevaDescripcion
        };
      }
      return tarea;
    });
    this.tareas$.next(tareasActualizadas);
  }
}
