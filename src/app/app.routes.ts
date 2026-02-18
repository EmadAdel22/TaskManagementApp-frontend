import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./features/tasks/task-list/task-list.component').then(m => m.TaskListComponent) },
  { path: 'task-list', loadComponent: () => import('./features/tasks/task-list/task-list.component').then(m => m.TaskListComponent) },

  { path: 'login', loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent) },
  { path: 'register', loadComponent: () => import('./features/auth/register/register.component').then(m => m.RegisterComponent) }
];

