import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { MatSidenavModule, MatSidenav } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatSidenavModule,
    MatToolbarModule,
    MatListModule,
    MatIconModule,
    MatButtonModule
  ],
  template: `
    <mat-sidenav-container class="admin-container">
      <mat-sidenav #sidenav mode="side" opened class="admin-sidenav">
        <div class="sidenav-header">
          <h2>
            <mat-icon>admin_panel_settings</mat-icon>
            Admin
          </h2>
        </div>
        <mat-nav-list>
          <a mat-list-item routerLink="/admin" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">
            <mat-icon>dashboard</mat-icon>
            <span>Dashboard</span>
          </a>
          <a mat-list-item routerLink="/admin/hero" routerLinkActive="active">
            <mat-icon>home</mat-icon>
            <span>Hero</span>
          </a>
          <a mat-list-item routerLink="/admin/quem-somos" routerLinkActive="active">
            <mat-icon>info</mat-icon>
            <span>Quem Somos</span>
          </a>
          <a mat-list-item routerLink="/admin/tratamentos" routerLinkActive="active">
            <mat-icon>medical_services</mat-icon>
            <span>Tratamentos</span>
          </a>
          <a mat-list-item routerLink="/admin/diferenciais" routerLinkActive="active">
            <mat-icon>star</mat-icon>
            <span>Diferenciais</span>
          </a>
          <a mat-list-item routerLink="/admin/footer" routerLinkActive="active">
            <mat-icon>contact_mail</mat-icon>
            <span>Footer/Contato</span>
          </a>
          <a mat-list-item routerLink="/admin/statistics" routerLinkActive="active">
            <mat-icon>bar_chart</mat-icon>
            <span>Estatísticas</span>
          </a>
        </mat-nav-list>
      </mat-sidenav>
      <mat-sidenav-content>
        <mat-toolbar color="primary" class="admin-toolbar">
          <button mat-icon-button (click)="sidenav.toggle()" class="menu-toggle">
            <mat-icon>menu</mat-icon>
          </button>
          <span class="toolbar-title">Painel Administrativo</span>
          <span class="spacer"></span>
          <a mat-button routerLink="/" class="back-link">
            <mat-icon>arrow_back</mat-icon>
            Voltar ao Site
          </a>
        </mat-toolbar>
        <div class="admin-content">
          <router-outlet></router-outlet>
        </div>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styles: [`
    .admin-container {
      height: 100vh;
    }

    .admin-sidenav {
      width: 250px;
      background: #2e7d32;
    }

    .sidenav-header {
      padding: 20px;
      background: #1b5e20;
      color: white;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .sidenav-header h2 {
      margin: 0;
      font-size: 1.3rem;
      font-weight: 500;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .sidenav-header mat-icon {
      font-size: 28px;
      width: 28px;
      height: 28px;
    }

    mat-nav-list {
      padding: 0;
    }

    mat-nav-list a {
      color: white;
      padding: 16px 20px;
    }

    mat-nav-list a:hover {
      background: rgba(255, 255, 255, 0.1);
    }

    mat-nav-list a.active {
      background: rgba(255, 255, 255, 0.2);
      border-left: 4px solid white;
    }

    mat-nav-list a mat-icon {
      margin-right: 16px;
    }

    .admin-toolbar {
      position: sticky;
      top: 0;
      z-index: 1000;
    }

    .menu-toggle {
      display: none;
    }

    .toolbar-title {
      margin-left: 16px;
    }

    .spacer {
      flex: 1 1 auto;
    }

    .back-link {
      color: white;
    }

    .admin-content {
      padding: 24px;
      max-width: 1200px;
      margin: 0 auto;
    }

    @media (max-width: 768px) {
      .admin-sidenav {
        width: 200px;
      }

      .menu-toggle {
        display: block;
      }

      .admin-content {
        padding: 16px;
      }
    }
  `]
})
export class AdminLayoutComponent {
  @ViewChild('sidenav') sidenav!: MatSidenav;
}

