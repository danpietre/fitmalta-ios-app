import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { NutriscorePageRoutingModule } from './nutriscore-routing.module';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { NutriscorePage } from './nutriscore.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    NutriscorePageRoutingModule,
    FontAwesomeModule,
  ],
  declarations: [NutriscorePage]
})
export class NutriscorePageModule {}
