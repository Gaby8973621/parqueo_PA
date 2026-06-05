import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { MainPage } from './main.page';

const routes: Routes = [
  {
    path: '',
    component: MainPage,
    children: [
      {
        path: 'home',
        loadChildren: () =>
          import('./home/home.module').then((m) => m.HomePageModule),
      },
      {
        path: 'registro',
        loadChildren: () => import('./registro/registro.module').then( m => m.RegistroPageModule)
      },
      {
        path: 'grafica',
        loadChildren: () => import('./grafica/grafica.module').then( m => m.GraficaPageModule)
      },
      {
        path: 'informacion-uls',
        loadChildren: () => import('./informacion-uls/informacion-uls.module').then( m => m.InformacionULSPageModule)
      },
      {
        path: 'costos',
        loadChildren: () => import('./costos/costos.module').then( m => m.CostosPageModule)
      },
      {
        path: 'disponibilidad',
        loadChildren: () =>
          import('../disponibilidad/disponibilidad.module')
            .then(m => m.DisponibilidadPageModule)
      },
      {
        path: 'entrada',
        loadChildren: () => import('./entrada/entrada.module').then( m => m.EntradaPageModule)
      },
      {
        path: 'salida',
        loadChildren: () => import('./salida/salida.module').then( m => m.SalidaPageModule)
      },
      {
        path: 'reporte',
        loadChildren: () => import('./reporte/reporte.module').then( m => m.ReportePageModule)
      },
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
      }
    ],
  },
  {
    path: 'reporte',
    loadChildren: () => import('./reporte/reporte.module').then( m => m.ReportePageModule)
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MainPageRoutingModule {}
