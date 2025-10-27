import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, Routes } from '@angular/router';
import { provideStore } from '@ngrx/store';
import { tasksReducer } from './app/tasks/store/reducer';
import { AppComponent } from './app/app';
import { LoginComponent } from './app/auth/login.componenet';
import { TaskListComponent } from './app/tasks/components/task-list.component/task-list.component';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'tasks', component: TaskListComponent },
];

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideStore({ tasks: tasksReducer })
  ]
}).catch(err => console.error(err));
