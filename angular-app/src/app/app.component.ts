import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { UserDrawerComponent } from './components/user-drawer/user-drawer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, UserDrawerComponent],
  template: `
    <div class="app-layout">
      <aside class="sidebar">
        <div class="sidebar-brand">
          <img src="/images/hr-team.svg" alt="HR" class="sidebar-logo" />
          <span class="brand-text">HR Portal</span>
        </div>
        <nav class="sidebar-nav">
          <a routerLink="/job-titles" routerLinkActive="active" class="nav-item" title="Job Titles">
            <i class="pi pi-briefcase"></i>
            <span class="nav-label">Job Titles</span>
          </a>
          <a routerLink="/grades" routerLinkActive="active" class="nav-item" title="Compensation Grades">
            <i class="pi pi-dollar"></i>
            <span class="nav-label">Compensation Grades</span>
          </a>
        </nav>
      </aside>
      <div class="main-area">
        <header class="app-header">
          <div class="header-pattern"></div>
          <div class="header-content">
            <div class="header-banner">
              <span class="brand-text">HR Portal</span>
              <span class="brand-dot"></span>
            </div>
            <div class="header-right">
              <button type="button" class="welcome" (click)="openUserDrawer()" aria-label="Open user menu">
                <i class="pi pi-user"></i>
                Welcome, User
              </button>
              <app-user-drawer
              [(visible)]="userDrawerVisible"
              userName="User"
              userEmail="user@example.com"
              (logout)="onLogout()"
            />
            </div>
          </div>
        </header>
        <main class="content">
          <img src="/images/hr-team.svg" alt="" class="content-bg-image" aria-hidden="true" />
          <div class="content-inner">
            <router-outlet />
          </div>
        </main>
        <footer class="app-footer">
          &copy; {{ currentYear }} HR Portal. All rights reserved.
        </footer>
      </div>
    </div>
  `,
  styles: [`
    .app-layout {
      display: flex;
      min-height: 100vh;
    }
    .sidebar {
      width: 64px;
      background: var(--hr-menu-header);
      color: #ffffff;
      flex-shrink: 0;
      transition: width 0.25s ease;
      overflow: hidden;
    }
    .sidebar:hover {
      width: 240px;
    }
    .sidebar-brand {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 20px;
      font-weight: 600;
      font-size: 1.25rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      min-width: 240px;
    }
    .sidebar-brand .brand-text {
      white-space: nowrap;
      opacity: 0;
      width: 0;
      overflow: hidden;
      transition: opacity 0.2s ease, width 0.2s ease;
    }
    .sidebar:hover .sidebar-brand .sidebar-brand-text {
      opacity: 1;
      width: auto;
    }
    .sidebar-logo {
      width: 36px;
      height: 36px;
      object-fit: contain;
      flex-shrink: 0;
    }
    .sidebar-nav {
      padding: 16px 0;
    }
    .nav-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 20px;
      color: rgba(255, 255, 255, 0.9);
      text-decoration: none;
      transition: background 0.2s;
      min-width: 240px;
    }
    .nav-item .nav-label {
      white-space: nowrap;
      opacity: 0;
      width: 0;
      overflow: hidden;
      transition: opacity 0.2s ease, width 0.2s ease;
    }
    .sidebar:hover .nav-item .nav-label {
      opacity: 1;
      width: auto;
    }
    .nav-item:hover {
      background: rgba(46, 125, 50, 0.4);
      color: #ffffff;
    }
    .nav-item.active {
      background: rgba(46, 125, 50, 0.5);
      color: #ffffff;
      font-weight: 500;
    }
    .nav-item i {
      font-size: 1.25rem;
      flex-shrink: 0;
      min-width: 24px;
      text-align: center;
    }
    .main-area {
      flex: 1;
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }
    .app-header {
      padding: 18px 28px;
      flex-shrink: 0;
      width: 100%;
      position: relative;
      overflow: hidden;
      background: linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%);
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
    }
    .app-header::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 3px;
      background: linear-gradient(90deg, transparent, #2e7d32, transparent);
      opacity: 0.6;
    }
    .header-pattern {
      position: absolute;
      inset: 0;
      background-image: 
        radial-gradient(circle at 20% 50%, rgba(46, 125, 50, 0.15) 0%, transparent 50%),
        radial-gradient(circle at 80% 50%, rgba(255, 255, 255, 0.05) 0%, transparent 40%);
      pointer-events: none;
    }
    .header-content {
      position: relative;
      z-index: 1;
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
    }
    .header-banner {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .header-right {
      margin-left: auto;
      display: flex;
      align-items: center;
    }
    .brand-text {
      font-size: 1.35rem;
      font-weight: 700;
      color: #ffffff;
      letter-spacing: 0.5px;
      text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
    }
    .brand-dot {
      width: 8px;
      height: 8px;
      background: #2e7d32;
      border-radius: 50%;
      box-shadow: 0 0 12px rgba(46, 125, 50, 0.6);
      animation: pulse 2s ease-in-out infinite;
    }
    @keyframes pulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.7; transform: scale(1.1); }
    }
    .welcome {
      font-size: 0.95rem;
      font-weight: 500;
      color: rgba(255, 255, 255, 0.95);
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 16px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 24px;
      backdrop-filter: blur(8px);
      border: 1px solid rgba(255, 255, 255, 0.15);
      cursor: pointer;
      font-family: inherit;
      transition: background 0.2s;
    }
    .welcome:hover {
      background: rgba(255, 255, 255, 0.18);
    }
    .welcome i {
      font-size: 1rem;
    }
    .content {
      flex: 1;
      padding: 24px;
      width: 100%;
      position: relative;
      overflow: hidden;
    }
    .content-bg-image {
      position: absolute;
      right: 0;
      bottom: 0;
      max-width: 45%;
      max-height: 70%;
      object-fit: contain;
      object-position: right bottom;
      opacity: 0.12;
      pointer-events: none;
    }
    .content-inner {
      position: relative;
      z-index: 1;
    }
    .app-footer {
      padding: 16px 24px;
      background: #ffffff;
      border-top: 1px solid #e2e8f0;
      font-size: 0.875rem;
      color: #64748b;
      flex-shrink: 0;
    }
  `]
})
export class AppComponent {
  currentYear = new Date().getFullYear();
  userDrawerVisible = false;

  openUserDrawer(): void {
    this.userDrawerVisible = true;
  }

  onLogout(): void {
    // TODO: implement logout (clear session, redirect to login)
    console.log('Logout');
  }
}
