import { Component, OnInit, inject } from '@angular/core';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { DropdownModule } from 'primeng/dropdown';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { JobTitleService } from '../../services/job-title.service';
import { GradeService } from '../../services/grade.service';
import { Grade } from '../../models/grade.model';

@Component({
  selector: 'app-job-title-form',
  standalone: true,
  imports: [ReactiveFormsModule, InputTextModule, DropdownModule, ButtonModule, ToastModule, RouterLink],
  providers: [MessageService],
  template: `
    <p-toast />
    <div class="form-container">
      <h1>{{ isEdit ? 'Edit Job Title' : 'New Job Title' }}</h1>
      <form [formGroup]="form" (ngSubmit)="onSubmit()">
        <div class="field">
          <label for="job_title">Job Title</label>
          <input pInputText id="job_title" formControlName="job_title" class="w-full" />
          @if (form.get('job_title')?.invalid && form.get('job_title')?.touched) {
            <small class="p-error">Required</small>
          }
        </div>
        <div class="field">
          <label for="job_code">Job Code</label>
          <input pInputText id="job_code" formControlName="job_code" class="w-full" />
          @if (form.get('job_code')?.invalid && form.get('job_code')?.touched) {
            <small class="p-error">Required</small>
          }
        </div>
        <div class="field">
          <label for="grade_id">Grade</label>
          <p-dropdown id="grade_id" formControlName="grade_id" [options]="gradeOptions" optionLabel="label" optionValue="value" placeholder="Select Grade" styleClass="w-full"></p-dropdown>
          @if (form.get('grade_id')?.invalid && form.get('grade_id')?.touched) {
            <small class="p-error">Required</small>
          }
        </div>
        <div class="actions">
          <button pButton type="button" label="Cancel" routerLink="/job-titles" class="p-button-outlined"></button>
          <button pButton type="submit" [label]="isEdit ? 'Update' : 'Create'" [disabled]="form.invalid || grades.length === 0" class="p-button-primary"></button>
        </div>
      </form>
      @if (grades.length === 0) {
        <p class="hint">Create at least one grade before adding job titles.</p>
      }
    </div>
  `,
  styles: [`
    .form-container {
      max-width: 420px;
      margin: 0 auto;
      padding: 32px;
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
    }
    .form-container h1 {
      margin: 0 0 24px 0;
      color: var(--hr-primary);
      font-size: 1.35rem;
    }
    .field {
      margin-bottom: 1.25rem;
      display: block;
    }
    .field label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: 500;
      color: #1e3a5f;
    }
    .field input,
    .field ::ng-deep .p-dropdown {
      width: 100%;
    }
    .actions {
      display: flex;
      gap: 12px;
      margin-top: 28px;
    }
    .hint {
      color: #64748b;
      margin-top: 16px;
      font-size: 0.9rem;
    }
  `]
})
export class JobTitleFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private jobTitleService = inject(JobTitleService);
  private gradeService = inject(GradeService);
  private messageService = inject(MessageService);

  form!: FormGroup;
  grades: Grade[] = [];
  gradeOptions: { label: string; value: number }[] = [];
  isEdit = false;
  jobTitleId: number | null = null;

  ngOnInit() {
    this.form = this.fb.group({
      job_title: ['', Validators.required],
      job_code: ['', Validators.required],
      grade_id: [null as number | null, Validators.required]
    });
    this.gradeService.getAll().subscribe({
      next: (g) => {
        this.grades = g;
        this.gradeOptions = g.map(x => ({
          label: `Grade ${x.grade_id} (${x.min_salary?.toLocaleString()} - ${x.max_salary?.toLocaleString()})`,
          value: x.grade_id
        }));
      },
      error: () => this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Failed to load grades', life: 3000 })
    });
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.jobTitleId = +id;
      this.jobTitleService.getById(this.jobTitleId).subscribe({
        next: (j) => this.form.patchValue({ job_title: j.job_title, job_code: j.job_code, grade_id: j.grade_id }),
        error: () => this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Job title not found', life: 3000 })
      });
    }
  }

  onSubmit() {
    if (this.form.invalid) return;
    const payload = this.form.value;
    if (this.isEdit && this.jobTitleId) {
      this.jobTitleService.update(this.jobTitleId, payload).subscribe({
        next: () => {
          this.messageService.add({ severity: 'success', summary: 'Updated', detail: 'Job title updated', life: 3000 });
          this.router.navigate(['/job-titles']);
        },
        error: (err) => this.messageService.add({ severity: 'error', summary: 'Error', detail: err.error?.error || 'Update failed', life: 5000 })
      });
    } else {
      this.jobTitleService.create(payload).subscribe({
        next: () => {
          this.messageService.add({ severity: 'success', summary: 'Created', detail: 'Job title created', life: 3000 });
          this.router.navigate(['/job-titles']);
        },
        error: (err) => this.messageService.add({ severity: 'error', summary: 'Error', detail: err.error?.error || 'Create failed', life: 5000 })
      });
    }
  }
}
