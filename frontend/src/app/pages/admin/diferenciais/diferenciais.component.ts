import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { ContentService, Diferencial } from '../../../core/services/content.service';

@Component({
  selector: 'app-admin-diferenciais',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule
  ],
  template: `
    <div class="admin-diferenciais">
      <h1>Gerenciar Diferenciais</h1>
      <p class="subtitle">Adicione, edite ou remova diferenciais da landing page</p>

      <mat-card class="form-card">
        <mat-card-header>
          <mat-card-title>{{ editingDiferencial ? 'Editar' : 'Adicionar' }} Diferencial</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <form [formGroup]="diferencialForm" (ngSubmit)="onSubmit()">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Ícone (Material Icons)</mat-label>
              <input matInput formControlName="icon" placeholder="Ex: verified" required>
              <mat-hint>Nome do ícone do Material Icons</mat-hint>
              <mat-error *ngIf="diferencialForm.get('icon')?.hasError('required')">
                Ícone é obrigatório
              </mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Título</mat-label>
              <input matInput formControlName="title" required>
              <mat-error *ngIf="diferencialForm.get('title')?.hasError('required')">
                Título é obrigatório
              </mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Descrição</mat-label>
              <textarea matInput formControlName="description" rows="3" required></textarea>
              <mat-error *ngIf="diferencialForm.get('description')?.hasError('required')">
                Descrição é obrigatória
              </mat-error>
            </mat-form-field>

            <div class="form-actions">
              <button mat-raised-button color="primary" type="submit" [disabled]="diferencialForm.invalid">
                {{ editingDiferencial ? 'Atualizar' : 'Adicionar' }}
              </button>
              <button mat-button type="button" (click)="cancelEdit()" *ngIf="editingDiferencial">
                Cancelar
              </button>
            </div>
          </form>
        </mat-card-content>
      </mat-card>

      <mat-card class="list-card">
        <mat-card-header>
          <mat-card-title>Diferenciais Cadastrados</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <table mat-table [dataSource]="diferenciais" class="diferenciais-table">
            <ng-container matColumnDef="icon">
              <th mat-header-cell *matHeaderCellDef>Ícone</th>
              <td mat-cell *matCellDef="let diferencial">
                <mat-icon>{{ diferencial.icon }}</mat-icon>
              </td>
            </ng-container>

            <ng-container matColumnDef="title">
              <th mat-header-cell *matHeaderCellDef>Título</th>
              <td mat-cell *matCellDef="let diferencial">{{ diferencial.title }}</td>
            </ng-container>

            <ng-container matColumnDef="description">
              <th mat-header-cell *matHeaderCellDef>Descrição</th>
              <td mat-cell *matCellDef="let diferencial">{{ diferencial.description }}</td>
            </ng-container>

            <ng-container matColumnDef="actions">
              <th mat-header-cell *matHeaderCellDef>Ações</th>
              <td mat-cell *matCellDef="let diferencial">
                <button mat-icon-button (click)="editDiferencial(diferencial)" color="primary">
                  <mat-icon>edit</mat-icon>
                </button>
                <button mat-icon-button (click)="deleteDiferencial(diferencial.id)" color="warn">
                  <mat-icon>delete</mat-icon>
                </button>
              </td>
            </ng-container>

            <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
            <tr mat-row *matRowDef="let row; columns: displayedColumns"></tr>
          </table>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .admin-diferenciais {
      padding: 20px 0;
    }

    .admin-diferenciais h1 {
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

    .full-width {
      width: 100%;
      margin-bottom: 16px;
    }

    .form-actions {
      display: flex;
      gap: 16px;
      margin-top: 16px;
    }

    .diferenciais-table {
      width: 100%;
    }

    .diferenciais-table th {
      font-weight: 500;
    }

    .diferenciais-table td {
      padding: 12px;
    }

    @media (max-width: 768px) {
      .diferenciais-table {
        font-size: 0.85rem;
      }
    }
  `]
})
export class AdminDiferenciaisComponent implements OnInit {
  diferencialForm!: FormGroup;
  diferenciais: Diferencial[] = [];
  editingDiferencial: Diferencial | null = null;
  displayedColumns: string[] = ['icon', 'title', 'description', 'actions'];

  constructor(
    private fb: FormBuilder,
    private contentService: ContentService
  ) {}

  ngOnInit() {
    this.diferencialForm = this.fb.group({
      icon: ['', Validators.required],
      title: ['', Validators.required],
      description: ['', Validators.required]
    });

    this.loadDiferenciais();
  }

  loadDiferenciais() {
    this.contentService.diferenciais$.subscribe(diferenciais => {
      this.diferenciais = diferenciais;
    });
  }

  onSubmit() {
    if (this.diferencialForm.valid) {
      if (this.editingDiferencial) {
        this.contentService.updateDiferencial(this.editingDiferencial.id, this.diferencialForm.value);
        alert('Diferencial atualizado com sucesso!');
      } else {
        this.contentService.addDiferencial(this.diferencialForm.value);
        alert('Diferencial adicionado com sucesso!');
      }
      this.cancelEdit();
    }
  }

  editDiferencial(diferencial: Diferencial) {
    this.editingDiferencial = diferencial;
    this.diferencialForm.patchValue(diferencial);
  }

  deleteDiferencial(id: number) {
    if (confirm('Tem certeza que deseja remover este diferencial?')) {
      this.contentService.deleteDiferencial(id);
      alert('Diferencial removido com sucesso!');
    }
  }

  cancelEdit() {
    this.editingDiferencial = null;
    this.diferencialForm.reset();
  }
}

