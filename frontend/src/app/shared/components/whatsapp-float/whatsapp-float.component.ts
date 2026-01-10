import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContentService } from '../../../core/services/content.service';

@Component({
  selector: 'app-whatsapp-float',
  standalone: true,
  imports: [CommonModule],
  template: `
    <a
      [href]="whatsappLink"
      target="_blank"
      rel="noopener noreferrer"
      class="whatsapp-float"
      aria-label="WhatsApp"
    >
      <img 
        src="https://img.icons8.com/?size=100&id=QkXeKixybttw&format=png&color=25d366" 
        alt="WhatsApp"
        class="whatsapp-icon"
      />
    </a>
  `,
  styles: [`
    .whatsapp-float {
      position: fixed;
      bottom: 30px;
      right: 30px;
      width: 64px;
      height: 64px;
      background: #25d366;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 16px rgba(37, 211, 102, 0.4);
      z-index: 1000;
      transition: all 0.3s ease;
      text-decoration: none;
      color: white;
    }

    .whatsapp-float:hover {
      transform: scale(1.1);
      box-shadow: 0 6px 20px rgba(37, 211, 102, 0.6);
    }

    .whatsapp-icon {
      width: 48px;
      height: 48px;
      object-fit: contain;
    }

    @media (max-width: 768px) {
      .whatsapp-float {
        width: 56px;
        height: 56px;
        bottom: 20px;
        right: 20px;
      }

      .whatsapp-icon {
        width: 40px;
        height: 40px;
      }
    }
  `]
})
export class WhatsAppFloatComponent implements OnInit {
  whatsappLink = '';

  constructor(private contentService: ContentService) {}

  ngOnInit() {
    this.contentService.contatoContent$.subscribe(content => {
      this.whatsappLink = content.whatsappLink;
    });
  }
}
