import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { KetoPageRoutingModule } from './keto-routing.module';
import { SharedModule } from '../shared/shared.module';

import { KetoPage } from './keto.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    KetoPageRoutingModule,
    SharedModule
  ],
  declarations: [KetoPage]
})
export class KetoPageModule {}
