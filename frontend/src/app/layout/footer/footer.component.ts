import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { ContentService, FooterContent } from '../../core/services/content.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  template: `
    <footer class="footer">
      <div class="container footer-content">
        <div class="footer-section">
          <h3>Clínica Fisio</h3>
          <p>Cuidando da sua saúde e bem-estar com excelência em fisioterapia.</p>
        </div>
        <div class="footer-section">
          <h4>Contato</h4>
          <p>
            <mat-icon>phone</mat-icon>
            {{ footerContent.phone }}
          </p>
          <p>
            <mat-icon>email</mat-icon>
            {{ footerContent.email }}
          </p>
          <p>
            <mat-icon>location_on</mat-icon>
            {{ footerContent.address }}
          </p>
        </div>
        <div class="footer-section">
          <h4>Horário de Atendimento</h4>
          <p>{{ footerContent.schedule.weekdays }}</p>
          <p>{{ footerContent.schedule.saturday }}</p>
        </div>
      </div>
      <div class="footer-bottom">
        <div class="container">
          <p>&copy; {{ currentYear }} Clínica Fisio. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: #2e7d32;
      color: white;
      padding: 40px 0 0;
    }

    .footer-content {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 40px;
      padding-bottom: 40px;
    }

    .footer-section h3,
    .footer-section h4 {
      margin-bottom: 16px;
      font-weight: 500;
    }

    .footer-section p {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 12px;
      font-size: 0.9rem;
    }

    .footer-section mat-icon {
      font-size: 18px;
      width: 18px;
      height: 18px;
    }

    .footer-bottom {
      background: #1b5e20;
      padding: 20px 0;
      text-align: center;
      font-size: 0.85rem;
    }

    @media (max-width: 768px) {
      .footer-content {
        grid-template-columns: 1fr;
        gap: 30px;
      }
    }
  `]
})
export class FooterComponent implements OnInit {
  currentYear = new Date().getFullYear();
  footerContent = {
    phone: '',
    email: '',
    address: '',
    schedule: { weekdays: '', saturday: '' }
  };

  constructor(private contentService: ContentService) {}

  ngOnInit() {
    this.contentService.footerContent$.subscribe((content: FooterContent) => {
      this.footerContent = content;
    });
  }
}

