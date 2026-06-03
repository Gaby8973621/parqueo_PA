import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { InformacionULSPageRoutingModule } from './informacion-uls-routing.module';

import { InformacionULSPage } from './informacion-uls.page';
import { SharedModule } from 'src/app/shared/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    InformacionULSPageRoutingModule,
    SharedModule
  ],
  declarations: [InformacionULSPage]
})
export class InformacionULSPageModule {}
