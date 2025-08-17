import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { MetabolicPageRoutingModule } from './metabolic-routing.module';
import { SharedModule } from '../shared/shared.module';

import { MetabolicPage } from './metabolic.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MetabolicPageRoutingModule,
    SharedModule
  ],
  declarations: [MetabolicPage]
})
export class MetabolicPageModule {}
