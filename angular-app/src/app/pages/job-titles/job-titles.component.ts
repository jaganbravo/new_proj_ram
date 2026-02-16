import { Component, OnInit } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { InputTextModule } from 'primeng/inputtext';
import { MessageService } from 'primeng/api';
import { TooltipModule } from 'primeng/tooltip';
import { JobTitle } from '../../models/job-title.model';
import { JobTitleService } from '../../services/job-title.service';

@Component({
  selector: 'app-job-titles',
  standalone: true,
  imports: [TableModule, ButtonModule, ToastModule, InputTextModule, TooltipModule, RouterLink, DecimalPipe, FormsModule],
  providers: [MessageService],
  template: `
    <p-toast />
    <div class="page-header">
      <h1>Job Titles</h1>
      <a pButton icon="pi pi-plus" routerLink="/job-titles/new" pTooltip="Add Job Title" class="p-button-rounded p-button-primary add-icon"></a>
    </div>
    <div class="search-filters">
      <span class="p-input-icon-left">
        <i class="pi pi-search"></i>
        <input pInputText type="text" [(ngModel)]="jobTitleSearch" placeholder="Search by job title" class="search-input" />
      </span>
      <span class="p-input-icon-left">
        <i class="pi pi-search"></i>
        <input pInputText type="text" [(ngModel)]="jobCodeSearch" placeholder="Search by job code" class="search-input" />
      </span>
    </div>
    <p-table [value]="filteredJobTitles" [tableStyle]="{'width': '100%', 'min-width': '50rem'}" styleClass="p-datatable-striped hr-table rounded-table" tableStyleClass="hr-table-header">
      <ng-template pTemplate="header">
        <tr>
          <th>Job Title</th>
          <th>Job Code</th>
          <th>Grade ID</th>
          <th>Min Salary</th>
          <th>Mid Salary</th>
          <th>Max Salary</th>
          <th style="width: 120px">Actions</th>
        </tr>
      </ng-template>
      <ng-template pTemplate="body" let-row>
        <tr>
          <td>{{ row.job_title }}</td>
          <td>{{ row.job_code }}</td>
          <td>{{ row.grade_id }}</td>
          <td>{{ row.min_salary | number:'1.2-2' }}</td>
          <td>{{ row.mid_salary | number:'1.2-2' }}</td>
          <td>{{ row.max_salary | number:'1.2-2' }}</td>
          <td>
            <a pButton [routerLink]="['/job-titles/edit', row.job_title_id]" icon="pi pi-pencil" pTooltip="Edit" class="p-button-rounded p-button-text p-button-sm"></a>
            <button pButton icon="pi pi-trash" pTooltip="Delete" class="p-button-rounded p-button-text p-button-danger p-button-sm" (click)="delete(row)"></button>
          </td>
        </tr>
      </ng-template>
      <ng-template pTemplate="emptymessage">
        <tr>
          <td colspan="7" class="empty-state">
            <div>
              <img src="/images/hr-empty.svg" alt="" class="empty-icon" />
              <p>No job titles found. Add one to get started.</p>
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
    .search-filters {
      display: flex;
      gap: 16px;
      margin-bottom: 20px;
      flex-wrap: wrap;
    }
    .search-filters .search-input {
      min-width: 200px;
    }
    .search-filters .p-input-icon-left {
      position: relative;
    }
    .search-filters .p-input-icon-left i {
      position: absolute;
      left: 12px;
      top: 50%;
      transform: translateY(-50%);
      color: #64748b;
    }
    .search-filters .p-input-icon-left input {
      padding-left: 36px;
    }
    .add-icon {
      width: 42px;
      height: 42px;
    }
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
export class JobTitlesComponent implements OnInit {
  jobTitles: JobTitle[] = [];
  jobTitleSearch = '';
  jobCodeSearch = '';

  get filteredJobTitles(): JobTitle[] {
    let items = this.jobTitles;
    const title = this.jobTitleSearch?.trim().toLowerCase();
    const code = this.jobCodeSearch?.trim().toLowerCase();
    if (title) {
      items = items.filter(j => (j.job_title ?? '').toLowerCase().includes(title));
    }
    if (code) {
      items = items.filter(j => (j.job_code ?? '').toLowerCase().includes(code));
    }
    return items;
  }

  constructor(
    private jobTitleService: JobTitleService,
    private messageService: MessageService
  ) {}

  ngOnInit() {
    this.loadJobTitles();
  }

  loadJobTitles() {
    this.jobTitleService.getAll().subscribe({
      next: (items) => this.jobTitles = items,
      error: (err) => this.messageService.add({ severity: 'error', summary: 'Error', detail: err.error?.error || err.message, life: 5000 })
    });
  }

  delete(item: JobTitle) {
    if (!confirm(`Delete "${item.job_title}"?`)) return;
    this.jobTitleService.delete(item.job_title_id).subscribe({
      next: () => {
        this.messageService.add({ severity: 'success', summary: 'Deleted', detail: 'Job title deleted', life: 3000 });
        this.loadJobTitles();
      },
      error: (err) => this.messageService.add({ severity: 'error', summary: 'Error', detail: err.error?.error || 'Delete failed', life: 5000 })
    });
  }
}
