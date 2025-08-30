import { Injectable, NotFoundException } from '@nestjs/common';
import { Todo } from './entities/todo.entity';
import { CreateTodo, UpdateTodo } from './types';

@Injectable()
export class TodosService {
  private todos: Todo[] = [];
  private nextId = 1;

  findAll(): Todo[] {
    return this.todos;
  }

  findOne(id: number): Todo {
    const todo = this.todos.find((t) => t.id === id);
    if (!todo) throw new NotFoundException(`Todo ${id} not found`);
    return todo;
  }

  create(input: CreateTodo): Todo {
    const now = new Date();
    const todo: Todo = {
      id: this.nextId++,
      title: input.title,
      isDone: input.isDone ?? false,
      createdAt: now,
      updatedAt: now,
    };
    this.todos.push(todo);
    return todo;
  }

  update(id: number, input: UpdateTodo): Todo {
    const todo = this.findOne(id);
    if (typeof input.title === 'string') todo.title = input.title;
    if (typeof input.isDone === 'boolean') todo.isDone = input.isDone;
    todo.updatedAt = new Date();
    return todo;
  }

  remove(id: number): { deletedId: number } {
    const before = this.todos.length;
    this.todos = this.todos.filter((t) => t.id !== id);
    if (this.todos.length === before) {
      throw new NotFoundException(`Todo ${id} not found`);
    }
    return { deletedId: id };
  }
}
