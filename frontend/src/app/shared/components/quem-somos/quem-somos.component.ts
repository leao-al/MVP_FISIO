import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContentService } from '../../../core/services/content.service';

@Component({
  selector: 'app-quem-somos',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="quem-somos section">
      <div class="container">
        <h2 class="section-title">Quem Somos</h2>
        <div class="quem-somos-content">
          <div class="quem-somos-text">
            <p *ngFor="let paragraph of paragraphs">
              {{ paragraph }}
            </p>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .quem-somos {
      background: #f5f5f5;
    }

    .quem-somos-content {
      max-width: 900px;
      margin: 0 auto;
    }

    .quem-somos-text {
      text-align: center;
    }

    .quem-somos-text p {
      font-size: 1.1rem;
      line-height: 1.8;
      margin-bottom: 20px;
      color: #555;
    }

    @media (max-width: 768px) {
      .quem-somos-text p {
        font-size: 1rem;
      }
    }
  `]
})
export class QuemSomosComponent implements OnInit {
  paragraphs: string[] = [];

  constructor(private contentService: ContentService) {}

  ngOnInit() {
    this.contentService.quemSomosContent$.subscribe(content => {
      this.paragraphs = content.paragraphs;
    });
  }
}

