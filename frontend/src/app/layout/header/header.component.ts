import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, MatToolbarModule, MatButtonModule, MatIconModule],
  template: `
    <mat-toolbar color="primary" class="header-toolbar">
      <div class="container header-content">
        <div class="logo">
          <mat-icon>healing</mat-icon>
          <span class="logo-text">Clínica Fisio</span>
        </div>
        <nav class="nav-menu" [class.menu-open]="menuOpen">
          <a href="#home" class="nav-link">Início</a>
          <a href="#quem-somos" class="nav-link">Quem Somos</a>
          <a href="#tratamentos" class="nav-link">Tratamentos</a>
          <a href="#diferenciais" class="nav-link">Diferenciais</a>
          <a href="#contato" class="nav-link">Contato</a>
          <a routerLink="/admin" class="nav-link admin-link">
            <mat-icon>admin_panel_settings</mat-icon>
            Admin
          </a>
        </nav>
        <button mat-icon-button class="menu-toggle" (click)="toggleMenu()" aria-label="Menu">
          <mat-icon>{{ menuOpen ? 'close' : 'menu' }}</mat-icon>
        </button>
      </div>
    </mat-toolbar>
  `,
  styles: [`
    .header-toolbar {
      position: sticky;
      top: 0;
      z-index: 1000;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
      padding: 0 20px;
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 1.5rem;
      font-weight: 500;
      color: white;
      text-decoration: none;
    }

    .logo mat-icon {
      font-size: 32px;
      width: 32px;
      height: 32px;
    }

    .nav-menu {
      display: flex;
      gap: 24px;
      align-items: center;
    }

    .nav-link {
      color: white;
      text-decoration: none;
      font-weight: 400;
      transition: opacity 0.3s;
      padding: 8px 0;
    }

    .nav-link:hover {
      opacity: 0.8;
    }

    .admin-link {
      background: rgba(255, 255, 255, 0.2);
      border-radius: 4px;
      padding: 8px 16px;
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .admin-link mat-icon {
      font-size: 18px;
      width: 18px;
      height: 18px;
    }

    .menu-toggle {
      display: none;
    }

    @media (max-width: 768px) {
      .menu-toggle {
        display: block;
      }

      .nav-menu {
        position: absolute;
        top: 64px;
        left: 0;
        right: 0;
        background: #388e3c;
        flex-direction: column;
        padding: 20px;
        gap: 16px;
        transform: translateY(-100%);
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
      }

      .nav-menu.menu-open {
        transform: translateY(0);
        opacity: 1;
        visibility: visible;
      }

      .nav-link {
        width: 100%;
        text-align: center;
        padding: 12px;
        border-bottom: 1px solid rgba(255,255,255,0.1);
      }
    }
  `]
})
export class HeaderComponent {
  menuOpen = false;

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }
}

