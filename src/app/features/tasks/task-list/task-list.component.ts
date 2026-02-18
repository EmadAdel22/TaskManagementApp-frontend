import { Component, OnInit } from '@angular/core';
import { TaskService } from '../../../core/services/task.service';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';


@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './task-list.component.html'
})
export class TaskListComponent implements OnInit {

  tasks: any[] = [];

  showAddForm = false;
  addForm: FormGroup;
  duplicateError: string | null = null;

  constructor(private taskService: TaskService, private fb: FormBuilder) {
    this.addForm = this.fb.group({
      title: ['', [Validators.required]],
      description: [''],
      isCompleted: [false],
      date: ['']
    });
  }

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks() {
    this.taskService.getTasks().subscribe((res: any) => {
      this.tasks = res;
    });
  }

   deleteTask(id: number) {
     if (!confirm('Are you sure you want to delete this task?')) return;

    this.taskService.deleteTask(id).subscribe({
       next: () => this.loadTasks(),
      error: (err) => console.error('Delete failed', err)
     });
  }


  toggleComplete(task: any) {
    const updates = { ...task, isCompleted: !task.isCompleted };
    this.taskService.updateTask(task.id, updates).subscribe({
      next: () => this.loadTasks(),
      error: (err) => console.error('Update failed', err)
    });
  }

  addTask() {
    if (this.addForm.invalid) return;

    const newTitle = this.addForm.value.title.trim().toLowerCase();
    const titleExists = this.tasks.some(t => t.title.trim().toLowerCase() === newTitle);

    if (titleExists) {
      this.duplicateError = 'A task with this title already exists!';
      return;
    }

    this.duplicateError = null;
    const payload = this.addForm.value;
    this.taskService.createTask(payload).subscribe({
      next: () => {
        this.addForm.reset({ isCompleted: false });
        this.showAddForm = false;
        this.duplicateError = null;
        this.loadTasks();
      },
      error: (err) => console.error('Create task failed', err)
    });
  }

}

