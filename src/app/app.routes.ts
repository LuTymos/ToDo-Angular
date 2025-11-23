import { Routes } from '@angular/router';
import { TodoListComponent } from './features/todos/todo-list/todo-list';
import { TodoFormComponent } from './features/todos/todo-form/todo-form';

export const routes: Routes = [
  { path: '', redirectTo: 'todos', pathMatch: 'full' },

  { path: 'todos', component: TodoListComponent },

  { path: 'todos/create', component: TodoFormComponent },

  { path: 'todos/edit/:id', component: TodoFormComponent },

  { path: '**', redirectTo: 'todos' },
];
