import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { ContentService, Tratamento } from '../../../core/services/content.service';

@Component({
  selector: 'app-admin-tratamentos',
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
    <div class="admin-tratamentos">
      <h1>Gerenciar Tratamentos</h1>
      <p class="subtitle">Adicione, edite ou remova tratamentos da landing page</p>

      <mat-card class="form-card">
        <mat-card-header>
          <mat-card-title>{{ editingTratamento ? 'Editar' : 'Adicionar' }} Tratamento</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <form [formGroup]="tratamentoForm" (ngSubmit)="onSubmit()">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Ícone (Material Icons)</mat-label>
              <input matInput formControlName="icon" placeholder="Ex: fitness_center" required>
              <mat-hint>Nome do ícone do Material Icons</mat-hint>
              <mat-error *ngIf="tratamentoForm.get('icon')?.hasError('required')">
                Ícone é obrigatório
              </mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Título</mat-label>
              <input matInput formControlName="title" required>
              <mat-error *ngIf="tratamentoForm.get('title')?.hasError('required')">
                Título é obrigatório
              </mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Descrição</mat-label>
              <textarea matInput formControlName="description" rows="3" required></textarea>
              <mat-error *ngIf="tratamentoForm.get('description')?.hasError('required')">
                Descrição é obrigatória
              </mat-error>
            </mat-form-field>

            <div class="form-actions">
              <button mat-raised-button color="primary" type="submit" [disabled]="tratamentoForm.invalid">
                {{ editingTratamento ? 'Atualizar' : 'Adicionar' }}
              </button>
              <button mat-button type="button" (click)="cancelEdit()" *ngIf="editingTratamento">
                Cancelar
              </button>
            </div>
          </form>
        </mat-card-content>
      </mat-card>

      <mat-card class="list-card">
        <mat-card-header>
          <mat-card-title>Tratamentos Cadastrados</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <table mat-table [dataSource]="tratamentos" class="tratamentos-table">
            <ng-container matColumnDef="icon">
              <th mat-header-cell *matHeaderCellDef>Ícone</th>
              <td mat-cell *matCellDef="let tratamento">
                <mat-icon>{{ tratamento.icon }}</mat-icon>
              </td>
            </ng-container>

            <ng-container matColumnDef="title">
              <th mat-header-cell *matHeaderCellDef>Título</th>
              <td mat-cell *matCellDef="let tratamento">{{ tratamento.title }}</td>
            </ng-container>

            <ng-container matColumnDef="description">
              <th mat-header-cell *matHeaderCellDef>Descrição</th>
              <td mat-cell *matCellDef="let tratamento">{{ tratamento.description }}</td>
            </ng-container>

            <ng-container matColumnDef="actions">
              <th mat-header-cell *matHeaderCellDef>Ações</th>
              <td mat-cell *matCellDef="let tratamento">
                <button mat-icon-button (click)="editTratamento(tratamento)" color="primary">
                  <mat-icon>edit</mat-icon>
                </button>
                <button mat-icon-button (click)="deleteTratamento(tratamento.id)" color="warn">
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
    .admin-tratamentos {
      padding: 20px 0;
    }

    .admin-tratamentos h1 {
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

    .tratamentos-table {
      width: 100%;
    }

    .tratamentos-table th {
      font-weight: 500;
    }

    .tratamentos-table td {
      padding: 12px;
    }

    @media (max-width: 768px) {
      .tratamentos-table {
        font-size: 0.85rem;
      }
    }
  `]
})
export class AdminTratamentosComponent implements OnInit {
  tratamentoForm!: FormGroup;
  tratamentos: Tratamento[] = [];
  editingTratamento: Tratamento | null = null;
  displayedColumns: string[] = ['icon', 'title', 'description', 'actions'];

  constructor(
    private fb: FormBuilder,
    private contentService: ContentService
  ) {}

  ngOnInit() {
    this.tratamentoForm = this.fb.group({
      icon: ['', Validators.required],
      title: ['', Validators.required],
      description: ['', Validators.required]
    });

    this.loadTratamentos();
  }

  loadTratamentos() {
    this.contentService.tratamentos$.subscribe(tratamentos => {
      this.tratamentos = tratamentos;
    });
  }

  onSubmit() {
    if (this.tratamentoForm.valid) {
      if (this.editingTratamento) {
        this.contentService.updateTratamento(this.editingTratamento.id, this.tratamentoForm.value);
        alert('Tratamento atualizado com sucesso!');
      } else {
        this.contentService.addTratamento(this.tratamentoForm.value);
        alert('Tratamento adicionado com sucesso!');
      }
      this.cancelEdit();
    }
  }

  editTratamento(tratamento: Tratamento) {
    this.editingTratamento = tratamento;
    this.tratamentoForm.patchValue(tratamento);
  }

  deleteTratamento(id: number) {
    if (confirm('Tem certeza que deseja remover este tratamento?')) {
      this.contentService.deleteTratamento(id);
      alert('Tratamento removido com sucesso!');
    }
  }

  cancelEdit() {
    this.editingTratamento = null;
    this.tratamentoForm.reset();
  }
}

