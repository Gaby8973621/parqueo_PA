import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CostosPageRoutingModule } from './costos-routing.module';

import { CostosPage } from './costos.page';
import { SharedModule } from 'src/app/shared/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CostosPageRoutingModule,
    SharedModule
  ],
  declarations: [CostosPage]
})
export class CostosPageModule {}
