import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { ContentService } from '../../../core/services/content.service';

@Component({
  selector: 'app-admin-hero',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  template: `
    <div class="admin-hero">
      <h1>Gerenciar Hero</h1>
      <p class="subtitle">Edite o conteúdo da seção principal da landing page</p>

      <mat-card>
        <mat-card-content>
          <form [formGroup]="heroForm" (ngSubmit)="onSubmit()">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Título</mat-label>
              <input matInput formControlName="title" required>
              <mat-error *ngIf="heroForm.get('title')?.hasError('required')">
                Título é obrigatório
              </mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Subtítulo</mat-label>
              <textarea matInput formControlName="subtitle" rows="4" required></textarea>
              <mat-error *ngIf="heroForm.get('subtitle')?.hasError('required')">
                Subtítulo é obrigatório
              </mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Texto do Botão</mat-label>
              <input matInput formControlName="buttonText" required>
              <mat-error *ngIf="heroForm.get('buttonText')?.hasError('required')">
                Texto do botão é obrigatório
              </mat-error>
            </mat-form-field>

            <div class="form-actions">
              <button mat-raised-button color="primary" type="submit" [disabled]="heroForm.invalid">
                Salvar Alterações
              </button>
              <button mat-button type="button" (click)="resetForm()">
                Cancelar
              </button>
            </div>
          </form>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .admin-hero {
      padding: 20px 0;
    }

    .admin-hero h1 {
      font-size: 2rem;
      margin-bottom: 8px;
      color: #2e7d32;
    }

    .subtitle {
      color: #666;
      margin-bottom: 24px;
    }

    .full-width {
      width: 100%;
      margin-bottom: 16px;
    }

    .form-actions {
      display: flex;
      gap: 16px;
      margin-top: 24px;
    }
  `]
})
export class AdminHeroComponent implements OnInit {
  heroForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private contentService: ContentService
  ) {}

  ngOnInit() {
    const hero = this.contentService.getHeroContent();
    this.heroForm = this.fb.group({
      title: [hero.title, Validators.required],
      subtitle: [hero.subtitle, Validators.required],
      buttonText: [hero.buttonText, Validators.required]
    });
  }

  onSubmit() {
    if (this.heroForm.valid) {
      this.contentService.updateHeroContent(this.heroForm.value);
      alert('Hero atualizado com sucesso!');
    }
  }

  resetForm() {
    const hero = this.contentService.getHeroContent();
    this.heroForm.reset(hero);
  }
}

