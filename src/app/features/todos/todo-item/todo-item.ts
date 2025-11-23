import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Todo } from '../../../core/models/todo.model';
import { TodoService } from '../../../core/services/todo';

@Component({
  standalone: true,
  selector: 'app-todo-item',
  templateUrl: './todo-item.html',
  styleUrls: ['./todo-item.css'],
  imports: [RouterLink, CommonModule],
})
export class TodoItemComponent {
  @Input() todo!: Todo;
  @Output() deleted = new EventEmitter<void>();

  constructor(private todoService: TodoService) {}

  remove() {
    if (confirm('Tem certeza que deseja excluir?')) {
      this.todoService.delete(this.todo.id!).subscribe(() => {
        this.deleted.emit();
      });
    }
  }
}
