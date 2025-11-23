import { Component, signal } from '@angular/core';
import { HeaderComponent } from './layout/header/header';
import { ContainerComponent } from './layout/container/container';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, ContainerComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('todo-frontend');
}
