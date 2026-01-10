import { bootstrapApplication } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import { AppComponent } from './app/app.component';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

bootstrapApplication(AppComponent, {
  providers: [
    provideAnimations(),
    provideHttpClient(),
    provideRouter([
      { path: '', loadComponent: () => import('./app/pages/home/home.component').then(m => m.HomeComponent) },
      { path: 'quem-somos', loadComponent: () => import('./app/pages/quem-somos-page/quem-somos-page.component').then(m => m.QuemSomosPageComponent) },
      { path: 'tratamentos', loadComponent: () => import('./app/pages/tratamentos-page/tratamentos-page.component').then(m => m.TratamentosPageComponent) },
      { path: 'diferenciais', loadComponent: () => import('./app/pages/diferenciais-page/diferenciais-page.component').then(m => m.DiferenciaisPageComponent) },
      { path: 'estatisticas', loadComponent: () => import('./app/pages/estatisticas-page/estatisticas-page.component').then(m => m.EstatisticasPageComponent) },
      { path: 'contato', loadComponent: () => import('./app/pages/contato-page/contato-page.component').then(m => m.ContatoPageComponent) },
      {
        path: 'admin',
        loadComponent: () => import('./app/pages/admin/admin-layout/admin-layout.component').then(m => m.AdminLayoutComponent),
        children: [
          { path: '', loadComponent: () => import('./app/pages/admin/dashboard/dashboard.component').then(m => m.DashboardComponent) },
          { path: 'hero', loadComponent: () => import('./app/pages/admin/hero/hero.component').then(m => m.AdminHeroComponent) },
          { path: 'quem-somos', loadComponent: () => import('./app/pages/admin/quem-somos/quem-somos.component').then(m => m.AdminQuemSomosComponent) },
          { path: 'tratamentos', loadComponent: () => import('./app/pages/admin/tratamentos/tratamentos.component').then(m => m.AdminTratamentosComponent) },
          { path: 'diferenciais', loadComponent: () => import('./app/pages/admin/diferenciais/diferenciais.component').then(m => m.AdminDiferenciaisComponent) },
          { path: 'footer', loadComponent: () => import('./app/pages/admin/footer/footer.component').then(m => m.AdminFooterComponent) },
          { path: 'statistics', loadComponent: () => import('./app/pages/admin/statistics/statistics.component').then(m => m.AdminStatisticsComponent) },
        ]
      }
    ])
  ]
}).catch(err => console.error(err));

