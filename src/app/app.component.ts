import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TareaListComponent } from './task-manager/components/tarea-list/tarea-list.component';
import { TareaFormComponent } from './task-manager/components/tarea-form/tarea-form.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TareaFormComponent, TareaListComponent],
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'task-manager';
}
