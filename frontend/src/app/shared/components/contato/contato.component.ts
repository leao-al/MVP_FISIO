import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ContentService } from '../../../core/services/content.service';

@Component({
  selector: 'app-contato',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule],
  template: `
    <section class="contato section">
      <div class="container">
        <div class="contato-header">
          <h2 class="section-title">Entre em Contato</h2>
          <p class="contato-subtitle">
            {{ contatoContent.text }}
          </p>
        </div>
        <div class="contato-content">
          <div class="contact-info-block">
            <div class="contact-item">
              <mat-icon class="contact-icon">phone</mat-icon>
              <span>{{ contatoContent.phone }}</span>
            </div>
            <div class="contact-item">
              <mat-icon class="contact-icon">email</mat-icon>
              <span>{{ contatoContent.email }}</span>
            </div>
            <div class="contact-item">
              <mat-icon class="contact-icon">location_on</mat-icon>
              <span>{{ contatoContent.address }}</span>
            </div>
            <div class="whatsapp-cta">
              <p>Ou mande uma mensagem para nós no WhatsApp</p>
              <p class="whatsapp-hint">Clique no ícone ao lado →</p>
            </div>
          </div>
          <div class="map-block">
            <iframe
              [src]="getMapUrl()"
              width="100%"
              height="100%"
              style="border:0; border-radius: 12px;"
              allowfullscreen=""
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              class="google-map"
              title="Localização da Clínica"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .contato {
      background: #f5f5f5;
      position: relative;
      padding: 60px 0;
      overflow: hidden;
      min-height: calc(100vh - 200px);
    }

    .contato::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-image: 
        radial-gradient(circle at 20% 30%, rgba(76, 175, 80, 0.08) 0%, transparent 50%),
        radial-gradient(circle at 80% 70%, rgba(102, 187, 106, 0.08) 0%, transparent 50%);
      pointer-events: none;
    }

    .contato-header {
      text-align: center;
      margin-bottom: 3rem;
      position: relative;
      z-index: 1;
    }

    .section-title {
      font-size: 2.5rem;
      font-weight: 500;
      color: #2e7d32;
      margin-bottom: 1rem;
    }

    .contato-subtitle {
      font-size: 1.1rem;
      color: #666;
      max-width: 800px;
      margin: 0 auto;
      line-height: 1.6;
    }

    .contato-content {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 30px;
      position: relative;
      z-index: 1;
    }

    .contact-info-block,
    .map-block {
      background: rgba(255, 255, 255, 0.9);
      backdrop-filter: blur(10px);
      border-radius: 16px;
      padding: 40px;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.3);
    }

    .contact-info-block {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }

    .contact-item {
      display: flex;
      align-items: center;
      gap: 16px;
      font-size: 1.1rem;
      color: #333;
    }

    .contact-icon {
      color: #2e7d32;
      font-size: 28px;
      width: 28px;
      height: 28px;
    }

    .whatsapp-cta {
      margin-top: 24px;
      padding-top: 24px;
      border-top: 1px solid rgba(0, 0, 0, 0.1);
    }

    .whatsapp-cta p {
      margin: 8px 0;
      color: #666;
      font-size: 0.95rem;
    }

    .whatsapp-hint {
      color: #2e7d32;
      font-weight: 500;
    }

    .map-block {
      min-height: 500px;
      padding: 0;
      overflow: hidden;
    }

    .google-map {
      width: 100%;
      height: 100%;
      min-height: 500px;
      border: none;
    }

    @media (max-width: 968px) {
      .contato-content {
        grid-template-columns: 1fr;
        gap: 30px;
      }

      .map-block {
        min-height: 400px;
      }

      .google-map {
        min-height: 400px;
      }
    }

    @media (max-width: 768px) {
      .section-title {
        font-size: 2rem;
      }

      .contato-subtitle {
        font-size: 1rem;
      }

      .contact-info-block,
      .map-block {
        padding: 24px;
      }

      .contact-item {
        font-size: 1rem;
      }

    }
  `]
})
export class ContatoComponent implements OnInit {
  contatoContent = { text: '', whatsappLink: '', phone: '', email: '', address: '' };
  mapUrl: SafeResourceUrl;

  constructor(
    private contentService: ContentService,
    private sanitizer: DomSanitizer
  ) {
    // Link compartilhado do Google Maps fornecido: https://maps.app.goo.gl/th29om9VvS2gZ2Z19
    // Convertendo o link compartilhado para formato de embed
    // O link compartilhado precisa ser acessado e convertido manualmente para embed
    // Para obter o código de embed correto:
    // 1. Acesse: https://maps.app.goo.gl/th29om9VvS2gZ2Z19
    // 2. Clique nos três pontos (menu) > "Incorporar um mapa"
    // 3. Copie o src do iframe fornecido e substitua a URL abaixo
    // Por enquanto, usando uma URL de embed genérica que será substituída pelo código correto
    // NOTA: Substitua a URL abaixo pelo código de embed real obtido do Google Maps
    const embedUrl = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.197576088!2d-46.633309!3d-23.550520!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDMzJzAxLjkiUyA0NsKwMzcnNTkuOSJX!5e0!3m2!1spt-BR!2sbr!4v1234567890123!5m2!1spt-BR!2sbr';
    this.mapUrl = this.sanitizer.bypassSecurityTrustResourceUrl(embedUrl);
  }

  ngOnInit() {
    this.contentService.contatoContent$.subscribe(content => {
      this.contatoContent = content;
    });
  }

  getMapUrl(): SafeResourceUrl {
    return this.mapUrl;
  }
}

