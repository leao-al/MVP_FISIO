import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ContentService } from '../../../core/services/content.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule],
  template: `
    <section class="hero">
      <div class="hero-container">
        <div class="hero-content-wrapper">
          <h1 class="hero-title">{{ heroContent.title }}</h1>
          <div class="hero-text">
            <p class="hero-paragraph">Cuidamos da sua saúde e bem-estar com tratamentos especializados em fisioterapia.</p>
            <p class="hero-paragraph">Nossa missão é ajudar você a recuperar sua qualidade de vida.</p>
          </div>
          <div class="hero-contact">
            <div class="contact-item">
              <mat-icon>phone</mat-icon>
              <span>{{ heroContent.phone }}</span>
            </div>
            <div class="contact-item">
              <mat-icon>location_on</mat-icon>
              <span>{{ heroContent.address }}</span>
            </div>
          </div>
        </div>
        <img
          *ngIf="imageLoaded"
          [src]="heroImagePath"
          alt="Fisioterapia - Clínica Fisio"
          class="hero-image"
          (error)="onImageError()"
          (load)="onImageLoad()"
        />
        <div class="hero-image-placeholder" *ngIf="!imageLoaded">
          <mat-icon class="image-icon">medical_services</mat-icon>
          <p>Imagem da Clínica</p>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .hero {
      min-height: 90vh;
      position: relative;
      overflow: hidden;
      background: #f5f5f5;
    }

    .hero::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-image: 
        radial-gradient(circle at 20% 30%, rgba(76, 175, 80, 0.1) 0%, transparent 50%),
        radial-gradient(circle at 80% 70%, rgba(102, 187, 106, 0.1) 0%, transparent 50%);
      pointer-events: none;
      z-index: 0;
    }

    .hero-container {
      display: flex;
      min-height: 90vh;
      position: relative;
      z-index: 1;
      align-items: center;
      padding: 0;
      gap: 0;
    }

    .hero-content-wrapper {
      flex: 1;
      width: 50%;
      position: relative;
      z-index: 2;
      padding: 80px 60px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      min-height: 90vh;
    }

    .hero-title {
      font-size: 3.5rem;
      font-weight: 700;
      margin-bottom: 32px;
      line-height: 1.2;
      color: #2e7d32;
      font-family: 'Inter', 'Segoe UI', system-ui, sans-serif;
    }

    .hero-text {
      margin-bottom: 40px;
    }

    .hero-paragraph {
      font-size: 1.1rem;
      line-height: 1.8;
      color: #2e7d32;
      margin-bottom: 16px;
      font-family: 'Inter', 'Segoe UI', system-ui, sans-serif;
    }

    .hero-paragraph:last-child {
      margin-bottom: 0;
    }

    .hero-cta-button {
      background: #7A2E8E !important;
      color: white !important;
      padding: 14px 32px;
      font-size: 1.1rem;
      font-weight: 500;
      border-radius: 8px;
      margin-bottom: 40px;
      display: flex;
      align-items: center;
      gap: 8px;
      box-shadow: 0 4px 12px rgba(122, 46, 142, 0.3);
      transition: all 0.3s ease;
    }

    .hero-cta-button:hover {
      background: #6a2580 !important;
      box-shadow: 0 6px 16px rgba(122, 46, 142, 0.4);
      transform: translateY(-2px);
    }

    .hero-cta-button mat-icon {
      font-size: 20px;
      width: 20px;
      height: 20px;
    }

    .hero-contact {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .contact-item {
      display: flex;
      align-items: center;
      gap: 12px;
      color: #2e7d32;
      font-size: 1rem;
    }

    .contact-item mat-icon {
      font-size: 20px;
      width: 20px;
      height: 20px;
      color: #2e7d32;
    }

    .hero-image {
      flex: 1;
      width: 50%;
      max-width: 750px;
      height: 90vh;
      max-height: 850px;
      object-fit: cover;
      position: relative;
      z-index: 2;
      display: block;
      border-radius: 12px;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
      margin: 20px;
    }

    .hero-image-placeholder {
      flex: 1;
      width: 50%;
      max-width: 750px;
      height: 90vh;
      max-height: 850px;
      min-height: 600px;
      background: linear-gradient(135deg, #a5d6a7 0%, #81c784 100%);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      color: white;
      position: relative;
      z-index: 2;
      border-radius: 12px;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
      margin: 20px;
    }

    .image-icon {
      font-size: 120px;
      width: 120px;
      height: 120px;
      margin-bottom: 20px;
      opacity: 0.8;
    }

    .hero-image-placeholder p {
      font-size: 1.2rem;
      font-weight: 500;
    }

    /* ========== RESPONSIVIDADE ========== */
    @media (max-width: 968px) {
      .hero-container {
        flex-direction: column;
        min-height: auto;
        padding: 60px 40px;
        gap: 40px;
      }

      .hero-content-wrapper {
        width: 100%;
        max-width: 100%;
        text-align: center;
        padding: 40px;
      }

      .hero-image,
      .hero-image-placeholder {
        width: 100%;
        max-width: 100%;
        min-height: 400px;
      }

      .hero-contact {
        align-items: center;
      }

      .contact-item {
        justify-content: center;
      }
    }

    @media (max-width: 768px) {
      .hero {
        min-height: auto;
      }

      .hero-container {
        padding: 40px 20px;
      }

      .hero-content {
        padding: 30px 20px;
      }

      .hero-title {
        font-size: 2rem;
      }

      .hero-paragraph {
        font-size: 1rem;
      }

      .hero-image-container {
        min-height: 300px;
      }
    }
  `]
})
export class HeroComponent implements OnInit {
  heroContent = { title: '', subtitle: '', buttonText: '', phone: '', address: '' };
  heroImagePath = 'assets/images/hero/fisio-gestantes-edited.jpg';
  imageLoaded = false;

  constructor(private contentService: ContentService) {}

  ngOnInit() {
    this.contentService.heroContent$.subscribe(content => {
      this.heroContent = content;
    });
    // Tenta carregar a imagem
    this.checkImageExists();
  }

  checkImageExists() {
    const img = new Image();
    img.onload = () => {
      this.imageLoaded = true;
    };
    img.onerror = () => {
      this.imageLoaded = false;
    };
    img.src = this.heroImagePath;
  }

  onImageError() {
    this.imageLoaded = false;
  }

  onImageLoad() {
    this.imageLoaded = true;
  }

  scrollToContact() {
    const element = document.getElementById('contato');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      // Se não encontrar, tenta navegar para a rota de contato
      window.location.href = '/contato';
    }
  }

}

