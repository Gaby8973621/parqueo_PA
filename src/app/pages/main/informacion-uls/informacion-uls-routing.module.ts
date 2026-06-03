import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { InformacionULSPage } from './informacion-uls.page';

const routes: Routes = [
  {
    path: '',
    component: InformacionULSPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class InformacionULSPageRoutingModule {}
