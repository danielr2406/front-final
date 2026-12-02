
import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'categorias',
    pathMatch: 'full'
  },

  {
    path: 'categorias',
    loadComponent: () =>
      import('./pages/categorias/categorias').then(
        m => m.Categorias
      )
  },

  {
    path: 'ingredientes',
    loadComponent: () =>
      import('./pages/ingredientes/ingredientes').then(
        m => m.Ingredientes
      )
  },

  {
    path: 'platos',
    loadComponent: () =>
      import('./pages/platos/platos').then(
        m => m.Platos
      )
  },

  {
    path: 'clientes',
    loadComponent: () =>
      import('./pages/clientes/clientes').then(
        m => m.Clientes
      )
  }

];
