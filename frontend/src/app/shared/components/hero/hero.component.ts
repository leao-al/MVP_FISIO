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
      <div class="container hero-content">
        <h1 class="hero-title">{{ heroContent.title }}</h1>
        <p class="hero-subtitle">
          {{ heroContent.subtitle }}
        </p>
        <button mat-raised-button color="accent" class="hero-cta" (click)="scrollToContact()">
          <mat-icon>phone</mat-icon>
          {{ heroContent.buttonText }}
        </button>
      </div>
    </section>
  `,
  styles: [`
    .hero {
      background: linear-gradient(135deg, #4caf50 0%, #388e3c 100%);
      color: white;
      padding: 120px 0;
      text-align: center;
    }

    .hero-content {
      max-width: 800px;
    }

    .hero-title {
      font-size: 3.5rem;
      font-weight: 500;
      margin-bottom: 24px;
      line-height: 1.2;
    }

    .hero-subtitle {
      font-size: 1.25rem;
      margin-bottom: 40px;
      line-height: 1.8;
      opacity: 0.95;
    }

    .hero-cta {
      font-size: 1.1rem;
      padding: 16px 32px;
      height: auto;
    }

    .hero-cta mat-icon {
      margin-right: 8px;
    }

    @media (max-width: 768px) {
      .hero {
        padding: 80px 0;
      }

      .hero-title {
        font-size: 2.5rem;
      }

      .hero-subtitle {
        font-size: 1.1rem;
      }

      .hero-cta {
        width: 100%;
        max-width: 300px;
      }
    }
  `]
})
export class HeroComponent implements OnInit {
  heroContent = { title: '', subtitle: '', buttonText: '' };

  constructor(private contentService: ContentService) {}

  ngOnInit() {
    this.contentService.heroContent$.subscribe(content => {
      this.heroContent = content;
    });
  }

  scrollToContact() {
    const element = document.getElementById('contato');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }
}

