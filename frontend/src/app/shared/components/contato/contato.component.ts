import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ContentService } from '../../../core/services/content.service';

@Component({
  selector: 'app-contato',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule],
  template: `
    <section class="contato section">
      <div class="container">
        <h2 class="section-title">Entre em Contato</h2>
        <div class="contato-content">
          <p class="contato-text">
            {{ contatoContent.text }}
          </p>
          <a
            [href]="contatoContent.whatsappLink"
            target="_blank"
            rel="noopener noreferrer"
            class="whatsapp-button"
          >
            <button mat-raised-button color="primary" class="whatsapp-btn">
              <mat-icon>chat</mat-icon>
              Falar no WhatsApp
            </button>
          </a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .contato {
      background: white;
    }

    .contato-content {
      text-align: center;
      max-width: 600px;
      margin: 0 auto;
    }

    .contato-text {
      font-size: 1.1rem;
      color: #666;
      margin-bottom: 40px;
      line-height: 1.8;
    }

    .whatsapp-button {
      text-decoration: none;
      display: inline-block;
    }

    .whatsapp-btn {
      font-size: 1.1rem;
      padding: 16px 40px;
      height: auto;
      background: #25d366;
      color: white;
    }

    .whatsapp-btn:hover {
      background: #20ba5a;
    }

    .whatsapp-btn mat-icon {
      margin-right: 8px;
    }

    @media (max-width: 768px) {
      .contato-text {
        font-size: 1rem;
      }

      .whatsapp-btn {
        width: 100%;
        max-width: 300px;
      }
    }
  `]
})
export class ContatoComponent implements OnInit {
  contatoContent = { text: '', whatsappLink: '' };

  constructor(private contentService: ContentService) {}

  ngOnInit() {
    this.contentService.contatoContent$.subscribe(content => {
      this.contatoContent = content;
    });
  }
}

