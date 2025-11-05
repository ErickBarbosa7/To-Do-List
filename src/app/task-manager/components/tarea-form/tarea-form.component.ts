import { Component } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { TareaService } from "../../services/tarea.service";
import { TareaListComponent } from "../tarea-list/tarea-list.component";
@Component({
    selector: 'tarea-form',
    templateUrl: './tarea-form.component.html',
    standalone: true,
    imports: [FormsModule, TareaListComponent],
    styleUrls: ['./tarea-form.component.scss']
})

export class TareaFormComponent{
    tituloTarea: string = '';
    descripcionTarea: string = '';
    constructor(private servicio: TareaService){}

    alEnviar(): void{
        if (!this.tituloTarea.trim() || !this.descripcionTarea.trim()) {
            alert('Por favor, complete todos los campos.');
            return;
        }
        //llamar al servicio para agregar tarea
        console.log('Tarea creada:', this.tituloTarea, this.descripcionTarea);
        this.servicio.agregarTarea(this.tituloTarea, this.descripcionTarea);
        this.tituloTarea = '';
        this.descripcionTarea = '';
    }

}