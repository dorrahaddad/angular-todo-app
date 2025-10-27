import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { addTask } from '../../store/actions';
import { Task } from '../../models';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <form [formGroup]="f" (ngSubmit)="submit()">
      <input formControlName="title" placeholder="Titre" />
      <textarea formControlName="description" placeholder="Description"></textarea>
      <input type="number" formControlName="priority" min="1" max="5" />
      <input type="date" formControlName="dueDate" />
      <button [disabled]="f.invalid">Ajouter</button>
    </form>
  `,
  styleUrls: ['./task-form.component.scss']
})
export class TaskFormComponent implements OnInit {
  f: any;

  constructor(private fb: FormBuilder, private store: Store) {}

  ngOnInit() {
    this.f = this.fb.group({
      title: ['', Validators.required],
      description: [''],
      priority: [3, [Validators.min(1), Validators.max(5)]],
      dueDate: ['']
    });
  }

  submit() {
    if (this.f.valid) {
      const v = this.f.value;
      const task: Task = {
        id: crypto.randomUUID(),
        title: v.title!,
        description: v.description!,
        priority: v.priority!,
        dueDate: v.dueDate!,
        completed: false,
        createdAt: new Date().toISOString()
      };
      this.store.dispatch(addTask({ task }));
      this.f.reset({ priority: 3 });
    }
  }
}
