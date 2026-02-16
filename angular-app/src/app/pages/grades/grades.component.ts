import { Component, OnInit } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { Grade } from '../../models/grade.model';
import { GradeService } from '../../services/grade.service';

@Component({
  selector: 'app-grades',
  standalone: true,
  imports: [TableModule, ButtonModule, ToastModule, RouterLink, DecimalPipe],
  providers: [MessageService],
  template: `
    <p-toast />
    <div class="page-header">
      <h1>Compensation Grades</h1>
      <a pButton label="Add Grade" icon="pi pi-plus" routerLink="/grades/new" class="p-button-primary"></a>
    </div>
    <p-table [value]="grades" [tableStyle]="{'width': '100%', 'min-width': '50rem'}" styleClass="p-datatable-striped hr-table rounded-table" tableStyleClass="hr-table-header">
      <ng-template pTemplate="header">
        <tr>
          <th>ID</th>
          <th>Min Salary</th>
          <th>Mid Salary</th>
          <th>Max Salary</th>
          <th>LTI</th>
          <th>STI</th>
          <th style="width: 120px">Actions</th>
        </tr>
      </ng-template>
      <ng-template pTemplate="body" let-row>
        <tr>
          <td>{{ row.grade_id }}</td>
          <td>{{ row.min_salary | number:'1.2-2' }}</td>
          <td>{{ row.mid_salary | number:'1.2-2' }}</td>
          <td>{{ row.max_salary | number:'1.2-2' }}</td>
          <td>{{ row.lti | number:'1.2-2' }}</td>
          <td>{{ row.sti | number:'1.2-2' }}</td>
          <td>
            <a pButton [routerLink]="['/grades/edit', row.grade_id]" icon="pi pi-pencil" pTooltip="Edit" class="p-button-rounded p-button-text p-button-sm"></a>
            <button pButton icon="pi pi-trash" pTooltip="Delete" class="p-button-rounded p-button-text p-button-danger p-button-sm" (click)="delete(row)"></button>
          </td>
        </tr>
      </ng-template>
      <ng-template pTemplate="emptymessage">
        <tr>
          <td colspan="7" class="empty-state">
            <div>
              <img src="/images/hr-empty.svg" alt="" class="empty-icon" />
              <p>No grades found. Add one to get started.</p>
            </div>
          </td>
        </tr>
      </ng-template>
    </p-table>
  `,
  styles: [`
    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
    }
    .page-header h1 { margin: 0; }
    .empty-state {
      text-align: center;
      padding: 40px 20px !important;
    }
    .empty-state .empty-icon {
      width: 80px;
      height: 48px;
      opacity: 0.6;
      margin-bottom: 12px;
    }
    .empty-state p {
      margin: 0;
      color: #64748b;
    }
    :host ::ng-deep .p-datatable-thead tr th,
    :host ::ng-deep .p-datatable thead tr th,
    :host ::ng-deep .p-datatable .p-datatable-thead tr th {
      background: var(--hr-menu-header) !important;
      background-color: var(--hr-menu-header) !important;
      color: #ffffff !important;
      border-color: rgba(255, 255, 255, 0.2) !important;
    }
  `]
})
export class GradesComponent implements OnInit {
  grades: Grade[] = [];

  constructor(
    private gradeService: GradeService,
    private messageService: MessageService
  ) {}

  ngOnInit() {
    this.loadGrades();
  }

  loadGrades() {
    this.gradeService.getAll().subscribe({
      next: (g) => this.grades = g,
      error: (err) => this.messageService.add({ severity: 'error', summary: 'Error', detail: err.error?.error || err.message, life: 5000 })
    });
  }

  delete(grade: Grade) {
    if (!confirm(`Delete grade ID ${grade.grade_id}?`)) return;
    this.gradeService.delete(grade.grade_id).subscribe({
      next: () => {
        this.messageService.add({ severity: 'success', summary: 'Deleted', detail: 'Grade deleted', life: 3000 });
        this.loadGrades();
      },
      error: (err) => this.messageService.add({ severity: 'error', summary: 'Error', detail: err.error?.error || 'Delete failed', life: 5000 })
    });
  }
}
