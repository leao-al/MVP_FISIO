import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { ContentService } from '../../../core/services/content.service';

@Component({
  selector: 'app-tratamentos',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule],
  template: `
    <section class="tratamentos section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Nossos Tratamentos</h2>
          <p class="section-subtitle">
            Oferecemos uma variedade de tratamentos especializados para atender às suas necessidades de reabilitação e bem-estar.
          </p>
        </div>
        <div class="tratamentos-grid">
          <mat-card class="tratamento-card" *ngFor="let tratamento of allTratamentos; let i = index">
            <div class="card-inner">
              <div class="card-content-wrapper">
                <div class="card-icon-wrapper">
                  <mat-icon class="card-icon">{{ tratamento.icon }}</mat-icon>
                </div>
                <div class="card-text">
                  <h3>{{ tratamento.title }}</h3>
                  <p>{{ tratamento.description }}</p>
                </div>
              </div>
              <div class="card-image-container">
                <img 
                  *ngIf="getTreatmentImage(i).loaded"
                  [src]="getTreatmentImage(i).path" 
                  [alt]="getTreatmentImage(i).alt"
                  class="treatment-img"
                  (error)="onImageError(i)"
                  (load)="onImageLoad(i)"
                />
                <div class="image-placeholder" *ngIf="!getTreatmentImage(i).loaded">
                  <mat-icon class="placeholder-icon">photo</mat-icon>
                  <p>{{ getTreatmentImage(i).placeholder }}</p>
                </div>
              </div>
            </div>
          </mat-card>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .tratamentos {
      background: #f5f5f5;
      position: relative;
      padding: 60px 0;
      overflow: hidden;
    }

    .tratamentos::before {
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

    .section-header {
      text-align: center;
      margin-bottom: 4rem;
      position: relative;
      z-index: 1;
    }

    .section-title {
      font-size: 2.5rem;
      font-weight: 500;
      color: #2e7d32;
      margin-bottom: 1rem;
    }

    .section-subtitle {
      font-size: 1.1rem;
      color: #666;
      max-width: 800px;
      margin: 0 auto;
      line-height: 1.6;
    }

    .tratamentos-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 30px;
      position: relative;
      z-index: 1;
      align-items: stretch;
    }

    .tratamento-card {
      background: linear-gradient(135deg, #ffffff 0%, #f5f7f6 100%);
      box-shadow: 0 4px 20px rgba(0,0,0,0.1);
      transition: transform 0.3s, box-shadow 0.3s;
      overflow: hidden;
      margin: 0;
      padding: 0;
      border-radius: 16px;
      position: relative;
      display: flex;
      flex-direction: column;
      min-height: 200px;
    }

    .tratamento-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 24px rgba(0,0,0,0.12);
    }

    .card-inner {
      display: flex;
      align-items: stretch;
      min-height: 200px;
      flex: 1;
    }

    .card-content-wrapper {
      display: flex;
      gap: 20px;
      align-items: flex-start;
      padding: 28px;
      flex: 1;
      position: relative;
      z-index: 2;
      background: linear-gradient(to right, 
        rgba(255,255,255,1) 0%, 
        rgba(255,255,255,0.9) 70%,
        rgba(255,255,255,0) 100%);
    }

    .card-icon-wrapper {
      width: 60px;
      height: 60px;
      border-radius: 50%;
      background: #2e7d32;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .card-icon {
      font-size: 28px;
      width: 28px;
      height: 28px;
      color: white;
    }

    .card-text {
      flex: 1;
    }

    .card-text h3 {
      font-size: 1.25rem;
      font-weight: 600;
      margin-bottom: 10px;
      color: #2e7d32;
      text-shadow: 0 1px 3px rgba(255,255,255,0.9);
      position: relative;
      z-index: 3;
    }

    .card-text p {
      color: #555;
      line-height: 1.6;
      margin: 0;
      font-size: 1rem;
      text-shadow: 0 1px 2px rgba(255,255,255,0.7);
      position: relative;
      z-index: 3;
    }

    .card-image-container {
      width: 180px;
      min-width: 180px;
      height: 100%;
      min-height: 180px;
      overflow: hidden;
      position: relative;
      background: linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%);
      box-shadow: inset -25px 0 50px -15px rgba(255,255,255,0.8);
    }

    .card-image-container::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      width: 50px;
      background: linear-gradient(to right, 
        rgba(255,255,255,0.9) 0%, 
        rgba(255,255,255,0.5) 50%,
        transparent 100%);
      z-index: 2;
      pointer-events: none;
      backdrop-filter: blur(3px);
    }

    .treatment-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      opacity: 0.88;
      filter: brightness(1.05) contrast(1.05);
      mask-image: linear-gradient(to right, 
        transparent 0%, 
        rgba(0,0,0,0.2) 8%,
        rgba(0,0,0,0.6) 15%,
        rgba(0,0,0,0.9) 20%,
        rgba(0,0,0,1) 22%,
        rgba(0,0,0,1) 78%,
        rgba(0,0,0,0.9) 80%,
        rgba(0,0,0,0.6) 85%,
        rgba(0,0,0,0.2) 92%,
        transparent 100%);
      -webkit-mask-image: linear-gradient(to right, 
        transparent 0%, 
        rgba(0,0,0,0.2) 8%,
        rgba(0,0,0,0.6) 15%,
        rgba(0,0,0,0.9) 20%,
        rgba(0,0,0,1) 22%,
        rgba(0,0,0,1) 78%,
        rgba(0,0,0,0.9) 80%,
        rgba(0,0,0,0.6) 85%,
        rgba(0,0,0,0.2) 92%,
        transparent 100%);
      position: relative;
      z-index: 1;
    }

    .image-placeholder {
      width: 100%;
      height: 100%;
      background: linear-gradient(135deg, #a5d6a7 0%, #81c784 100%);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      color: white;
    }

    .placeholder-icon {
      font-size: 40px;
      width: 40px;
      height: 40px;
      margin-bottom: 8px;
      opacity: 0.8;
    }

    .image-placeholder p {
      font-size: 0.8rem;
      text-align: center;
      margin: 0;
      padding: 0 10px;
    }

    @media (max-width: 968px) {
      .tratamentos-grid {
        grid-template-columns: 1fr;
        gap: 40px;
      }

      .card-inner {
        flex-direction: column;
      }

      .card-image-container {
        width: 100%;
        min-width: 100%;
        height: 250px;
        min-height: 250px;
      }
    }

    @media (max-width: 768px) {
      .section-title {
        font-size: 2rem;
      }

      .section-subtitle {
        font-size: 1rem;
      }

      .card-inner {
        flex-direction: column;
      }

      .card-content-wrapper {
        flex-direction: column;
        gap: 16px;
        text-align: center;
        padding: 24px;
      }

      .card-icon-wrapper {
        margin: 0 auto;
      }

      .card-image-container {
        width: 100%;
        min-width: 100%;
        height: 200px;
        min-height: 200px;
      }
    }
  `]
})
export class TratamentosComponent implements OnInit {
  allTratamentos: any[] = [];
  treatmentImages = [
    {
      path: 'assets/images/tratamentos/tratamento-1.jpg',
      alt: 'Fisioterapia Ortopédica',
      placeholder: 'Fisioterapia Ortopédica',
      loaded: false
    },
    {
      path: 'assets/images/tratamentos/neurologica.png',
      alt: 'Fisioterapia Neurológica',
      placeholder: 'Fisioterapia Neurológica',
      loaded: false
    },
    {
      path: 'assets/images/tratamentos/respiracao.png',
      alt: 'Fisioterapia Respiratória',
      placeholder: 'Fisioterapia Respiratória',
      loaded: false
    },
    {
      path: 'assets/images/tratamentos/tratamento-2.jpg',
      alt: 'Fisioterapia Pélvica',
      placeholder: 'Fisioterapia Pélvica',
      loaded: false
    },
    {
      path: 'assets/images/tratamentos/tratamento-3.jpg',
      alt: 'Fisioterapia Geriátrica',
      placeholder: 'Fisioterapia Geriátrica',
      loaded: false
    },
    {
      path: 'assets/images/tratamentos/mulher-esportiva-gravida-com-bola-em-forma-no-ginasio-o-conceito-de-estilo-de-vida-esportivo.jpg',
      alt: 'Fisioterapia Esportiva',
      placeholder: 'Fisioterapia Esportiva',
      loaded: false
    }
  ];

  constructor(private contentService: ContentService) {}

  ngOnInit() {
    this.contentService.tratamentos$.subscribe(tratamentos => {
      // Mostra todos os 6 tratamentos
      this.allTratamentos = tratamentos;
    });
    // Tenta carregar todas as imagens
    this.treatmentImages.forEach((img, index) => {
      this.checkImageExists(index);
    });
  }

  getTreatmentImage(index: number) {
    return this.treatmentImages[index] || this.treatmentImages[0];
  }

  checkImageExists(index: number) {
    const img = new Image();
    img.onload = () => {
      this.treatmentImages[index].loaded = true;
    };
    img.onerror = () => {
      this.treatmentImages[index].loaded = false;
    };
    img.src = this.treatmentImages[index].path;
  }

  onImageError(index: number) {
    this.treatmentImages[index].loaded = false;
  }

  onImageLoad(index: number) {
    this.treatmentImages[index].loaded = true;
  }
}

