import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Task } from '../../models';
import { selectAllTasks } from '../../store/selectors';
import { deleteTask, updateTask, loadTasks } from '../../store/actions';
import { TaskFormComponent } from '../task-form.component/task-form.component';
import { AuthService } from '../../../auth/auth.service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, TaskFormComponent, ReactiveFormsModule],
  template: `
    <div class="header">
      <h2>Mes tâches</h2>
      <button (click)="logout()">Déconnexion</button>
    </div>

    <app-task-form></app-task-form>

    <ul>
      <li *ngFor="let t of tasks$ | async" [class.completed]="t.completed">
        <div *ngIf="editTaskId !== t.id; else editForm">
          <strong>{{ t.title }}</strong> (prio: {{ t.priority }})
          <p *ngIf="t.description">{{ t.description }}</p>
          <span>{{ t.dueDate | date }}</span>
          <button (click)="toggle(t)">
            {{ t.completed ? 'Annuler' : 'Valider' }}
          </button>
          <button (click)="startEdit(t)">Modifier</button>
          <button (click)="remove(t.id)">Supprimer</button>
        </div>

        <ng-template #editForm>
          <form (ngSubmit)="saveEdit()" [formGroup]="editFormGroup">
            <input formControlName="title" />
            <textarea formControlName="description"></textarea>
            <input type="number" formControlName="priority" min="1" max="5" />
            <input type="date" formControlName="dueDate" />
            <button type="submit">Enregistrer</button>
            <button type="button" (click)="cancelEdit()">Annuler</button>
          </form>
        </ng-template>
      </li>
    </ul>
  `,
  styleUrls: ['./task-list.component.scss'] // ✅ ajoute ceci
})
export class TaskListComponent implements OnInit {
  tasks$!: Observable<Task[]>;
  editTaskId: string | null = null;
  editFormGroup: any;

  constructor(
    private store: Store,
    private auth: AuthService,
    private fb: FormBuilder
  ) {}

  ngOnInit() {
    this.tasks$ = this.store.select(selectAllTasks);

    // ✅ Formulaire créé ici, une fois que fb est disponible
    this.editFormGroup = this.fb.group({
      title: ['', Validators.required],
      description: [''],
      priority: [1, [Validators.min(1), Validators.max(5)]],
      dueDate: ['']
    });

    const user = this.auth.currentUser;
    if (user) {
      const raw = localStorage.getItem(`tasks:${user}`);
      const tasks = raw ? JSON.parse(raw) : [];
      this.store.dispatch(loadTasks({ tasks }));
    }

    this.tasks$.subscribe(tasks => {
      const u = this.auth.currentUser;
      if (u) localStorage.setItem(`tasks:${u}`, JSON.stringify(tasks));
    });
  }

  toggle(t: Task) {
    this.store.dispatch(updateTask({ task: { ...t, completed: !t.completed } }));
  }

  remove(id: string) {
    this.store.dispatch(deleteTask({ id }));
  }

  logout() {
    this.store.dispatch({ type: '[Tasks] Clear' });
    this.auth.logout();
    location.href = '/login';
  }

  startEdit(task: Task) {
    this.editTaskId = task.id;
    this.editFormGroup.patchValue({
      title: task.title,
      description: task.description || '',
      priority: task.priority,
      dueDate: task.dueDate || ''
    });
  }

  cancelEdit() {
    this.editTaskId = null;
  }

  saveEdit() {
    if (!this.editTaskId || this.editFormGroup.invalid) return;

    const v = this.editFormGroup.value;
    const updated: Task = {
      id: this.editTaskId,
      title: v.title!,
      description: v.description || '',
      priority: v.priority!,
      dueDate: v.dueDate || undefined,
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    this.store.dispatch(updateTask({ task: updated }));
    this.editTaskId = null;
  }
}
