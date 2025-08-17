import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { BodyCompositionPageRoutingModule } from './body-composition-routing.module';
import { SharedModule } from '../shared/shared.module';

import { BodyCompositionPage } from './body-composition.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    BodyCompositionPageRoutingModule,
    SharedModule
  ],
  declarations: [BodyCompositionPage]
})
export class BodyCompositionPageModule {}
