import { createReducer, on } from '@ngrx/store';
import * as Actions from './actions';
import { Task } from '../models';

export interface TasksState { tasks: Task[]; }
export const initialState: TasksState = { tasks: [] };

export const tasksReducer = createReducer(
  initialState,
  on(Actions.loadTasks, (s, { tasks }) => ({ ...s, tasks: [...tasks] })),
  on(Actions.addTask, (s, { task }) => ({ ...s, tasks: [...s.tasks, task] })),
  on(Actions.updateTask, (s, { task }) => ({
    ...s,
    tasks: s.tasks.map(t => t.id === task.id ? { ...t, ...task } : t)
  })),
  on(Actions.deleteTask, (s, { id }) => ({ ...s, tasks: s.tasks.filter(t => t.id !== id) })),
  on(Actions.clearTasks, () => initialState)
);
