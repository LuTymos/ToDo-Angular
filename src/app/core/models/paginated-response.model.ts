import { Todo } from './todo.model';

export interface PaginatedTodoResponse {
  tarefa: Todo[];
  currentPage: number;
  pageSize: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
  previousPageUrl: string;
  nextPageUrl: string;
}
