import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { ContentService } from '../../../core/services/content.service';

@Component({
  selector: 'app-quem-somos',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  template: `
    <section class="quem-somos section">
      <div class="container">
        <div class="section-header">
          <div class="section-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L15 5L12 8L9 5L12 2Z" fill="#2e7d32"/>
              <path d="M15 5L18 8L15 11L12 8L15 5Z" fill="#388e3c"/>
              <path d="M9 5L12 8L9 11L6 8L9 5Z" fill="#388e3c"/>
              <path d="M12 8L15 11L12 14L9 11L12 8Z" fill="#4caf50"/>
            </svg>
          </div>
          <h2 class="section-title">Quem Somos</h2>
        </div>
        <div class="quem-somos-content">
          <div class="quem-somos-left">
            <div class="features-grid">
              <div class="feature-item" *ngFor="let feature of features">
                <div class="feature-icon">
                  <mat-icon>{{ feature.icon }}</mat-icon>
                </div>
                <div class="feature-content">
                  <h3 class="feature-title">{{ feature.title }}</h3>
                  <p class="feature-description">{{ feature.description }}</p>
                </div>
              </div>
            </div>
            <div class="quem-somos-text">
              <div class="text-item" *ngFor="let paragraph of paragraphs">
                <mat-icon class="check-icon">check_circle</mat-icon>
                <p>{{ paragraph }}</p>
              </div>
            </div>
          </div>
          <div class="quem-somos-right">
            <div class="image-wrapper">
              <img 
                *ngIf="imageLoaded"
                [src]="teamImagePath" 
                alt="Equipe da Clínica Fisio"
                class="quem-somos-image"
                (error)="onImageError()"
                (load)="onImageLoad()"
              />
              <div class="image-placeholder" *ngIf="!imageLoaded">
                <mat-icon class="image-icon">groups</mat-icon>
                <p>Equipe da Clínica</p>
              </div>
              <div class="image-decoration"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .quem-somos {
      background: #f5f5f5;
      position: relative;
      padding: 60px 0;
      overflow: hidden;
    }

    .quem-somos::before {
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
    }

    .section-header {
      text-align: center;
      margin-bottom: 3rem;
      position: relative;
      z-index: 1;
    }

    .section-icon {
      display: inline-flex;
      margin-bottom: 1rem;
    }

    .section-title {
      font-size: 2.5rem;
      font-weight: 500;
      color: #2e7d32;
      margin: 0;
    }

    .quem-somos-content {
      display: flex;
      gap: 60px;
      align-items: flex-start;
      position: relative;
      z-index: 1;
    }

    .quem-somos-left {
      flex: 1;
    }

    .features-grid {
      display: flex;
      flex-direction: column;
      gap: 24px;
      margin-bottom: 40px;
    }

    .feature-item {
      display: flex;
      gap: 20px;
      align-items: flex-start;
    }

    .feature-icon {
      width: 60px;
      height: 60px;
      border-radius: 50%;
      background: #2e7d32;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .feature-icon mat-icon {
      color: white;
      font-size: 28px;
      width: 28px;
      height: 28px;
    }

    .feature-content {
      flex: 1;
    }

    .feature-title {
      font-size: 1.2rem;
      font-weight: 500;
      color: #2e7d32;
      margin-bottom: 8px;
    }

    .feature-description {
      font-size: 1rem;
      color: #666;
      line-height: 1.6;
      margin: 0;
    }

    .quem-somos-text {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .text-item {
      display: flex;
      gap: 12px;
      align-items: flex-start;
    }

    .check-icon {
      color: #4caf50;
      font-size: 24px;
      width: 24px;
      height: 24px;
      flex-shrink: 0;
      margin-top: 2px;
    }

    .text-item p {
      font-size: 1rem;
      line-height: 1.8;
      color: #555;
      margin: 0;
    }

    .quem-somos-right {
      flex: 1;
      position: relative;
    }

    .image-wrapper {
      position: relative;
      width: 100%;
      padding-top: 100%;
    }

    .quem-somos-image {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 20px;
      z-index: 1;
    }

    .image-placeholder {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(135deg, #a5d6a7 0%, #81c784 100%);
      border-radius: 20px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      color: white;
      overflow: hidden;
      z-index: 1;
    }

    .image-decoration {
      position: absolute;
      top: -40px;
      right: -40px;
      width: 300px;
      height: 300px;
      background: rgba(76, 175, 80, 0.25);
      border-radius: 50% 40% 60% 30%;
      transform: rotate(-15deg);
      z-index: 0;
    }

    .image-wrapper::before {
      content: '';
      position: absolute;
      bottom: -30px;
      left: -30px;
      width: 200px;
      height: 200px;
      background: rgba(102, 187, 106, 0.2);
      border-radius: 60% 40% 50% 50%;
      transform: rotate(20deg);
      z-index: 0;
    }

    .image-icon {
      font-size: 100px;
      width: 100px;
      height: 100px;
      margin-bottom: 16px;
      opacity: 0.8;
    }

    .image-placeholder p {
      font-size: 1.1rem;
      font-weight: 500;
    }

    @media (max-width: 968px) {
      .quem-somos-content {
        flex-direction: column;
        gap: 40px;
      }

      .quem-somos-right {
        width: 100%;
      }

      .image-wrapper {
        padding-top: 80%;
      }
    }

    @media (max-width: 768px) {
      .section-title {
        font-size: 2rem;
      }

      .feature-item {
        flex-direction: column;
        text-align: center;
      }

      .feature-icon {
        margin: 0 auto;
      }

      .text-item {
        flex-direction: column;
        text-align: center;
      }

      .check-icon {
        margin: 0 auto;
      }
    }
  `]
})
export class QuemSomosComponent implements OnInit {
  features: any[] = [];
  paragraphs: string[] = [];
  teamImagePath = 'assets/images/quem-somos/equipe.jpg';
  imageLoaded = false;

  constructor(private contentService: ContentService) {}

  ngOnInit() {
    this.contentService.quemSomosContent$.subscribe(content => {
      this.features = content.features || [];
      this.paragraphs = content.paragraphs || [];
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
    img.src = this.teamImagePath;
  }

  onImageError() {
    this.imageLoaded = false;
  }

  onImageLoad() {
    this.imageLoaded = true;
  }
}

