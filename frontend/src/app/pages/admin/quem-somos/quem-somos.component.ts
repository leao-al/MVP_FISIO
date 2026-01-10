import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormArray, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ContentService } from '../../../core/services/content.service';

@Component({
  selector: 'app-admin-quem-somos',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <div class="admin-quem-somos">
      <h1>Gerenciar Quem Somos</h1>
      <p class="subtitle">Edite os parágrafos da seção "Quem Somos"</p>

      <mat-card>
        <mat-card-content>
          <form [formGroup]="quemSomosForm" (ngSubmit)="onSubmit()">
            <div formArrayName="paragraphs">
              <div *ngFor="let paragraph of paragraphs.controls; let i = index" [formGroupName]="i" class="paragraph-item">
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Parágrafo {{ i + 1 }}</mat-label>
                  <textarea matInput formControlName="text" rows="4" required></textarea>
                  <mat-error *ngIf="paragraphs.at(i).get('text')?.hasError('required')">
                    Parágrafo é obrigatório
                  </mat-error>
                </mat-form-field>
                <button mat-icon-button type="button" (click)="removeParagraph(i)" *ngIf="paragraphs.length > 1">
                  <mat-icon>delete</mat-icon>
                </button>
              </div>
            </div>

            <button mat-button type="button" (click)="addParagraph()" class="add-button">
              <mat-icon>add</mat-icon>
              Adicionar Parágrafo
            </button>

            <div class="form-actions">
              <button mat-raised-button color="primary" type="submit" [disabled]="quemSomosForm.invalid">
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
    .admin-quem-somos {
      padding: 20px 0;
    }

    .admin-quem-somos h1 {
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

    .paragraph-item {
      display: flex;
      gap: 8px;
      align-items: flex-start;
      margin-bottom: 16px;
    }

    .paragraph-item mat-form-field {
      flex: 1;
    }

    .add-button {
      margin-bottom: 24px;
    }

    .form-actions {
      display: flex;
      gap: 16px;
      margin-top: 24px;
    }
  `]
})
export class AdminQuemSomosComponent implements OnInit {
  quemSomosForm!: FormGroup;

  get paragraphs() {
    return this.quemSomosForm.get('paragraphs') as FormArray;
  }

  constructor(
    private fb: FormBuilder,
    private contentService: ContentService
  ) {}

  ngOnInit() {
    const content = this.contentService.getQuemSomosContent();
    const paragraphControls = content.paragraphs.map(p => 
      this.fb.group({ text: [p, Validators.required] })
    );

    this.quemSomosForm = this.fb.group({
      paragraphs: this.fb.array(paragraphControls)
    });
  }

  addParagraph() {
    this.paragraphs.push(this.fb.group({ text: ['', Validators.required] }));
  }

  removeParagraph(index: number) {
    this.paragraphs.removeAt(index);
  }

  onSubmit() {
    if (this.quemSomosForm.valid) {
      const paragraphs = this.paragraphs.value.map((p: any) => p.text);
      const currentContent = this.contentService.getQuemSomosContent();
      this.contentService.updateQuemSomosContent({ 
        features: currentContent.features,
        paragraphs 
      });
      alert('Conteúdo atualizado com sucesso!');
    }
  }

  resetForm() {
    const content = this.contentService.getQuemSomosContent();
    this.paragraphs.clear();
    content.paragraphs.forEach(p => {
      this.paragraphs.push(this.fb.group({ text: [p, Validators.required] }));
    });
  }
}

