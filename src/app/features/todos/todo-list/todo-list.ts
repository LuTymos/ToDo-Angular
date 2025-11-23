import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TodoService } from '../../../core/services/todo';
import { Todo } from '../../../core/models/todo.model';
import { TodoItemComponent } from '../todo-item/todo-item';

@Component({
  standalone: true,
  selector: 'app-todo-list',
  templateUrl: './todo-list.html',
  styleUrls: ['./todo-list.css'],
  imports: [CommonModule, TodoItemComponent],
})
export class TodoListComponent implements OnInit {
  todos: Todo[] = [];

  constructor(private todoService: TodoService) {}

  loading = true;

  ngOnInit() {
    this.load();
  }

  load() {
    this.todoService.getAll().subscribe((data) => {
      this.todos = data.tarefa;
    });
  }

  reload() {
    this.load();
  }
}
