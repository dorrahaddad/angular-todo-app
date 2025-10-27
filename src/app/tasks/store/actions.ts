import { createAction, props } from '@ngrx/store';
import { Task } from '../models';

export const loadTasks = createAction('[Tasks] Load', props<{ tasks: Task[] }>());
export const addTask = createAction('[Tasks] Add', props<{ task: Task }>());
export const updateTask = createAction('[Tasks] Update', props<{ task: Task }>());
export const deleteTask = createAction('[Tasks] Delete', props<{ id: string }>());
export const clearTasks = createAction('[Tasks] Clear');
