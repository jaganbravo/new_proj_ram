import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DrawerModule } from 'primeng/drawer';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-user-drawer',
  standalone: true,
  imports: [DrawerModule, RouterLink],
  template: `
    <p-drawer
      [(visible)]="visible"
      position="right"
      [modal]="true"
      [dismissible]="true"
      [closable]="true"
      header=""
      styleClass="user-drawer"
      (visibleChange)="visibleChange.emit($event)"
    >
      <ng-template pTemplate="header">
        <div class="user-drawer-header">
          <div class="user-avatar">
            <i class="pi pi-user"></i>
          </div>
          <div class="user-info">
            <span class="user-name">{{ userName }}</span>
            <span class="user-email">{{ userEmail }}</span>
          </div>
        </div>
      </ng-template>

      <nav class="user-drawer-nav">
        <a class="drawer-item" routerLink="/profile" (click)="close()">
          <i class="pi pi-user"></i>
          <span>Profile</span>
        </a>
        <a class="drawer-item" routerLink="/settings" (click)="close()">
          <i class="pi pi-cog"></i>
          <span>Settings</span>
        </a>
        <div class="drawer-divider"></div>
        <button type="button" class="drawer-item drawer-item--danger" (click)="onLogout()">
          <i class="pi pi-sign-out"></i>
          <span>Sign out</span>
        </button>
      </nav>
    </p-drawer>
  `,
  styles: [`
    :host ::ng-deep .user-drawer .p-drawer-header {
      padding: 20px;
      background: linear-gradient(135deg, #1e3a5f 0%, #2c5364 100%);
      color: #fff;
      border-bottom: none;
    }

    :host ::ng-deep .user-drawer .p-drawer-content {
      padding: 0;
    }

    :host ::ng-deep .user-drawer .p-drawer-close {
      color: rgba(255, 255, 255, 0.9);
    }

    .user-drawer-header {
      display: flex;
      align-items: center;
      gap: 16px;
      padding-right: 2rem;
    }

    .user-avatar {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.2);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .user-avatar i {
      font-size: 1.5rem;
    }

    .user-info {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .user-name {
      font-weight: 600;
      font-size: 1rem;
    }

    .user-email {
      font-size: 0.875rem;
      opacity: 0.9;
    }

    .user-drawer-nav {
      display: flex;
      flex-direction: column;
    }

    .drawer-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 14px 20px;
      color: #1e3a5f;
      text-decoration: none;
      background: none;
      border: none;
      width: 100%;
      text-align: left;
      font-size: 0.95rem;
      cursor: pointer;
      transition: background 0.2s;
      font-family: inherit;
    }

    .drawer-item:hover {
      background: rgba(46, 125, 50, 0.08);
      color: #1e3a5f;
    }

    .drawer-item i {
      font-size: 1.1rem;
      color: #64748b;
    }

    .drawer-item:hover i {
      color: #2e7d32;
    }

    .drawer-item--danger:hover {
      background: rgba(220, 38, 38, 0.08);
    }

    .drawer-item--danger i {
      color: #dc2626;
    }

    .drawer-item--danger:hover i {
      color: #b91c1c;
    }

    .drawer-divider {
      height: 1px;
      background: #e2e8f0;
      margin: 8px 0;
    }
  `]
})
export class UserDrawerComponent {
  @Input() visible = false;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Input() userName = 'User';
  @Input() userEmail = 'user@example.com';
  @Output() logout = new EventEmitter<void>();

  close(): void {
    this.visible = false;
    this.visibleChange.emit(false);
  }

  onLogout(): void {
    this.logout.emit();
    this.close();
  }
}
