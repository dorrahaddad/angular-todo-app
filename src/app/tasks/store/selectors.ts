import { createFeatureSelector, createSelector } from '@ngrx/store';
import { TasksState } from './reducer';

export const selectTasksState = createFeatureSelector<TasksState>('tasks');
export const selectAllTasks = createSelector(selectTasksState, s => s.tasks);
export const selectCompletedTasks = createSelector(selectAllTasks, tasks => tasks.filter(t => t.completed));
