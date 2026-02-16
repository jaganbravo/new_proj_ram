import { Component, OnInit, inject } from '@angular/core';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputNumberModule } from 'primeng/inputnumber';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { GradeService } from '../../services/grade.service';

@Component({
  selector: 'app-grade-form',
  standalone: true,
  imports: [ReactiveFormsModule, InputNumberModule, ButtonModule, ToastModule, RouterLink],
  providers: [MessageService],
  template: `
    <p-toast />
    <div class="form-container">
      <h1>{{ isEdit ? 'Edit Grade' : 'New Grade' }}</h1>
      <form [formGroup]="form" (ngSubmit)="onSubmit()">
        <div class="field">
          <label for="min_salary">Min Salary</label>
          <p-inputNumber id="min_salary" formControlName="min_salary" [minFractionDigits]="2" [maxFractionDigits]="2" styleClass="w-full"></p-inputNumber>
          @if (form.get('min_salary')?.invalid && form.get('min_salary')?.touched) {
            <small class="p-error">Required</small>
          }
        </div>
        <div class="field">
          <label for="mid_salary">Mid Salary</label>
          <p-inputNumber id="mid_salary" formControlName="mid_salary" [minFractionDigits]="2" [maxFractionDigits]="2" styleClass="w-full"></p-inputNumber>
          @if (form.get('mid_salary')?.invalid && form.get('mid_salary')?.touched) {
            <small class="p-error">Required</small>
          }
        </div>
        <div class="field">
          <label for="max_salary">Max Salary</label>
          <p-inputNumber id="max_salary" formControlName="max_salary" [minFractionDigits]="2" [maxFractionDigits]="2" styleClass="w-full"></p-inputNumber>
          @if (form.get('max_salary')?.invalid && form.get('max_salary')?.touched) {
            <small class="p-error">Required</small>
          }
        </div>
        <div class="field">
          <label for="lti">LTI</label>
          <p-inputNumber id="lti" formControlName="lti" [minFractionDigits]="2" [maxFractionDigits]="2" styleClass="w-full"></p-inputNumber>
          @if (form.get('lti')?.invalid && form.get('lti')?.touched) {
            <small class="p-error">Required</small>
          }
        </div>
        <div class="field">
          <label for="sti">STI</label>
          <p-inputNumber id="sti" formControlName="sti" [minFractionDigits]="2" [maxFractionDigits]="2" styleClass="w-full"></p-inputNumber>
          @if (form.get('sti')?.invalid && form.get('sti')?.touched) {
            <small class="p-error">Required</small>
          }
        </div>
        <div class="actions">
          <button pButton type="button" label="Cancel" routerLink="/grades" class="p-button-outlined"></button>
          <button pButton type="submit" [label]="isEdit ? 'Update' : 'Create'" [disabled]="form.invalid" class="p-button-primary"></button>
        </div>
      </form>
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
    .field ::ng-deep .p-inputnumber {
      width: 100%;
    }
    .field ::ng-deep .p-inputnumber .p-inputnumber-input {
      width: 100%;
    }
    .actions {
      display: flex;
      gap: 12px;
      margin-top: 28px;
    }
  `]
})
export class GradeFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private gradeService = inject(GradeService);
  private messageService = inject(MessageService);

  form!: FormGroup;
  isEdit = false;
  gradeId: number | null = null;

  ngOnInit() {
    this.form = this.fb.group({
      min_salary: [null, Validators.required],
      mid_salary: [null, Validators.required],
      max_salary: [null, Validators.required],
      lti: [0, Validators.required],
      sti: [0, Validators.required]
    });
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.gradeId = +id;
      this.gradeService.getById(this.gradeId).subscribe({
        next: (g) => this.form.patchValue(g),
        error: () => this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Grade not found', life: 3000 })
      });
    }
  }

  onSubmit() {
    if (this.form.invalid) return;
    const payload = this.form.value;
    if (this.isEdit && this.gradeId) {
      this.gradeService.update(this.gradeId, payload).subscribe({
        next: () => {
          this.messageService.add({ severity: 'success', summary: 'Updated', detail: 'Grade updated', life: 3000 });
          this.router.navigate(['/grades']);
        },
        error: (err) => this.messageService.add({ severity: 'error', summary: 'Error', detail: err.error?.error || 'Update failed', life: 5000 })
      });
    } else {
      this.gradeService.create(payload).subscribe({
        next: () => {
          this.messageService.add({ severity: 'success', summary: 'Created', detail: 'Grade created', life: 3000 });
          this.router.navigate(['/grades']);
        },
        error: (err) => this.messageService.add({ severity: 'error', summary: 'Error', detail: err.error?.error || 'Create failed', life: 5000 })
      });
    }
  }
}
