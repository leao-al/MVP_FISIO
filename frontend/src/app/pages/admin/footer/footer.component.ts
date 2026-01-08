import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { ContentService } from '../../../core/services/content.service';

@Component({
  selector: 'app-admin-footer',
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
    <div class="admin-footer">
      <h1>Gerenciar Footer e Contato</h1>
      <p class="subtitle">Edite as informações de contato e configurações do WhatsApp</p>

      <mat-card class="form-card">
        <mat-card-header>
          <mat-card-title>Informações de Contato</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <form [formGroup]="footerForm" (ngSubmit)="onSubmitFooter()">
            <h3>Contato</h3>
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Telefone</mat-label>
              <input matInput formControlName="phone" required>
              <mat-error *ngIf="footerForm.get('phone')?.hasError('required')">
                Telefone é obrigatório
              </mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Email</mat-label>
              <input matInput type="email" formControlName="email" required>
              <mat-error *ngIf="footerForm.get('email')?.hasError('required')">
                Email é obrigatório
              </mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Endereço</mat-label>
              <input matInput formControlName="address" required>
              <mat-error *ngIf="footerForm.get('address')?.hasError('required')">
                Endereço é obrigatório
              </mat-error>
            </mat-form-field>

            <h3>Horários</h3>
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Segunda a Sexta</mat-label>
              <input matInput formControlName="weekdays" required>
              <mat-error *ngIf="footerForm.get('weekdays')?.hasError('required')">
                Horário é obrigatório
              </mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Sábado</mat-label>
              <input matInput formControlName="saturday" required>
              <mat-error *ngIf="footerForm.get('saturday')?.hasError('required')">
                Horário é obrigatório
              </mat-error>
            </mat-form-field>

            <div class="form-actions">
              <button mat-raised-button color="primary" type="submit" [disabled]="footerForm.invalid">
                Salvar Footer
              </button>
            </div>
          </form>
        </mat-card-content>
      </mat-card>

      <mat-card class="form-card">
        <mat-card-header>
          <mat-card-title>Seção de Contato</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <form [formGroup]="contatoForm" (ngSubmit)="onSubmitContato()">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Texto de Chamada</mat-label>
              <textarea matInput formControlName="text" rows="3" required></textarea>
              <mat-error *ngIf="contatoForm.get('text')?.hasError('required')">
                Texto é obrigatório
              </mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Link do WhatsApp</mat-label>
              <input matInput formControlName="whatsappLink" placeholder="https://wa.me/5511999999999" required>
              <mat-hint>Formato: https://wa.me/55XXXXXXXXX</mat-hint>
              <mat-error *ngIf="contatoForm.get('whatsappLink')?.hasError('required')">
                Link do WhatsApp é obrigatório
              </mat-error>
            </mat-form-field>

            <div class="form-actions">
              <button mat-raised-button color="primary" type="submit" [disabled]="contatoForm.invalid">
                Salvar Contato
              </button>
            </div>
          </form>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .admin-footer {
      padding: 20px 0;
    }

    .admin-footer h1 {
      font-size: 2rem;
      margin-bottom: 8px;
      color: #2e7d32;
    }

    .subtitle {
      color: #666;
      margin-bottom: 24px;
    }

    .form-card {
      margin-bottom: 24px;
    }

    .form-card h3 {
      font-size: 1.2rem;
      margin: 24px 0 16px;
      color: #2e7d32;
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
export class AdminFooterComponent implements OnInit {
  footerForm!: FormGroup;
  contatoForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private contentService: ContentService
  ) {}

  ngOnInit() {
    const footer = this.contentService.getFooterContent();
    const contato = this.contentService.getContatoContent();

    this.footerForm = this.fb.group({
      phone: [footer.phone, Validators.required],
      email: [footer.email, Validators.required],
      address: [footer.address, Validators.required],
      weekdays: [footer.schedule.weekdays, Validators.required],
      saturday: [footer.schedule.saturday, Validators.required]
    });

    this.contatoForm = this.fb.group({
      text: [contato.text, Validators.required],
      whatsappLink: [contato.whatsappLink, Validators.required]
    });
  }

  onSubmitFooter() {
    if (this.footerForm.valid) {
      const value = this.footerForm.value;
      this.contentService.updateFooterContent({
        phone: value.phone,
        email: value.email,
        address: value.address,
        schedule: {
          weekdays: value.weekdays,
          saturday: value.saturday
        }
      });
      alert('Footer atualizado com sucesso!');
    }
  }

  onSubmitContato() {
    if (this.contatoForm.valid) {
      this.contentService.updateContatoContent(this.contatoForm.value);
      alert('Seção de contato atualizada com sucesso!');
    }
  }
}

