export interface CreateTodo {
  title: string;
  isDone?: boolean;
}

export interface UpdateTodo {
  title?: string;
  isDone?: boolean;
}
