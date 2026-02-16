import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'job-titles', pathMatch: 'full' },
  { path: 'job-titles', loadComponent: () => import('./pages/job-titles/job-titles.component').then(m => m.JobTitlesComponent) },
  { path: 'job-titles/new', loadComponent: () => import('./pages/job-title-form/job-title-form.component').then(m => m.JobTitleFormComponent) },
  { path: 'job-titles/edit/:id', loadComponent: () => import('./pages/job-title-form/job-title-form.component').then(m => m.JobTitleFormComponent) },
  { path: 'grades', loadComponent: () => import('./pages/grades/grades.component').then(m => m.GradesComponent) },
  { path: 'grades/new', loadComponent: () => import('./pages/grade-form/grade-form.component').then(m => m.GradeFormComponent) },
  { path: 'grades/edit/:id', loadComponent: () => import('./pages/grade-form/grade-form.component').then(m => m.GradeFormComponent) },
  { path: '**', redirectTo: 'job-titles' }
];
