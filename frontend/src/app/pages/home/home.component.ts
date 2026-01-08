import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../../layout/header/header.component';
import { FooterComponent } from '../../layout/footer/footer.component';
import { HeroComponent } from '../../shared/components/hero/hero.component';
import { QuemSomosComponent } from '../../shared/components/quem-somos/quem-somos.component';
import { TratamentosComponent } from '../../shared/components/tratamentos/tratamentos.component';
import { DiferenciaisComponent } from '../../shared/components/diferenciais/diferenciais.component';
import { ContatoComponent } from '../../shared/components/contato/contato.component';
import { StatisticsComponent } from '../../shared/components/statistics/statistics.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    FooterComponent,
    HeroComponent,
    QuemSomosComponent,
    TratamentosComponent,
    DiferenciaisComponent,
    StatisticsComponent,
    ContatoComponent
  ],
  template: `
    <app-header></app-header>
    <main>
      <app-hero id="home"></app-hero>
      <app-quem-somos id="quem-somos"></app-quem-somos>
      <app-tratamentos id="tratamentos"></app-tratamentos>
      <app-diferenciais id="diferenciais"></app-diferenciais>
      <app-statistics id="estatisticas"></app-statistics>
      <app-contato id="contato"></app-contato>
    </main>
    <app-footer></app-footer>
  `,
  styles: [`
    main {
      min-height: calc(100vh - 200px);
    }
  `]
})
export class HomeComponent {}

