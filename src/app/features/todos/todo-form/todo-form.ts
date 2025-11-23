import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TodoService } from '../../../core/services/todo';
import { Todo } from '../../../core/models/todo.model';

@Component({
  standalone: true,
  selector: 'app-todo-form',
  imports: [FormsModule, CommonModule],
  templateUrl: './todo-form.html',
  styleUrls: ['./todo-form.css'],
})
export class TodoFormComponent implements OnInit {
  todo: Todo = {
    titulo: '',
    descricao: '',
  };

  editingId: number | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private todoService: TodoService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.editingId = Number(id);
      this.todoService.getById(this.editingId).subscribe((data) => {
        this.todo = data;
      });
    }
  }

  isEdit() {
    return this.editingId !== null;
  }

  save() {
    if (this.isEdit()) {
      this.todoService.update(this.editingId!, this.todo).subscribe(() => {
        this.router.navigate(['/todos']);
      });
    } else {
      this.todoService.create(this.todo).subscribe(() => {
        this.router.navigate(['/todos']);
      });
    }
  }
}
