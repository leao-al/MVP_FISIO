import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FooterComponent } from '../../layout/footer/footer.component';
import { DiferenciaisComponent } from '../../shared/components/diferenciais/diferenciais.component';
import { WhatsAppFloatComponent } from '../../shared/components/whatsapp-float/whatsapp-float.component';

@Component({
  selector: 'app-diferenciais-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    FooterComponent,
    DiferenciaisComponent,
    WhatsAppFloatComponent
  ],
  template: `
    <mat-toolbar class="header-toolbar-green">
      <div class="container header-content">
        <a routerLink="/" class="logo">
          <div class="logo-icon">
            <img src="assets/icons/obstetricia.png" alt="Clínica Fisio Logo" class="logo-image">
          </div>
          <span class="logo-text">Clínica Fisio</span>
        </a>
        <nav class="nav-menu" [class.menu-open]="menuOpen">
          <a routerLink="/" class="nav-link">Início</a>
          <a routerLink="/quem-somos" class="nav-link">Quem Somos</a>
          <a routerLink="/tratamentos" class="nav-link">Tratamentos</a>
          <a routerLink="/diferenciais" class="nav-link active">Diferenciais</a>
          <a routerLink="/contato" class="nav-link">Contato</a>
          <a routerLink="/admin" class="admin-link">
            <mat-icon>person</mat-icon>
            Admin
          </a>
        </nav>
        <button mat-icon-button class="menu-toggle" (click)="toggleMenu()" aria-label="Menu">
          <mat-icon>{{ menuOpen ? 'close' : 'menu' }}</mat-icon>
        </button>
      </div>
    </mat-toolbar>
    <main>
      <app-diferenciais></app-diferenciais>
    </main>
    <app-footer></app-footer>
    <app-whatsapp-float></app-whatsapp-float>
  `,
  styles: [`
    .header-toolbar-green {
      position: sticky;
      top: 0;
      z-index: 1000;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      background: #2e7d32 !important;
      color: white !important;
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
      cursor: pointer;
      transition: opacity 0.3s;
    }

    .logo:hover {
      opacity: 0.8;
    }

    .logo-icon {
      display: flex;
      align-items: center;
    }

    .logo-image {
      width: 64px;
      height: 64px;
      object-fit: contain;
    }

    .logo-text {
      color: white;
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

    .nav-link.active {
      font-weight: 600;
      border-bottom: 2px solid white;
    }

    .admin-link {
      background: #9c27b0;
      color: white !important;
      border-radius: 4px;
      padding: 8px 16px;
      display: flex;
      align-items: center;
      gap: 4px;
      text-decoration: none;
      transition: background 0.3s;
    }

    .admin-link:hover {
      background: #7b1fa2;
    }

    .admin-link mat-icon {
      font-size: 18px;
      width: 18px;
      height: 18px;
    }

    .menu-toggle {
      display: none;
      color: white;
    }

    main {
      min-height: calc(100vh - 200px);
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
        background: #2e7d32;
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
        color: white;
      }

      .admin-link {
        width: 100%;
        justify-content: center;
      }
    }
  `]
})
export class DiferenciaisPageComponent {
  menuOpen = false;

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }
}
