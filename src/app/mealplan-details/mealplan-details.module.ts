import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { MealplanDetailsPageRoutingModule } from './mealplan-details-routing.module';

import { MealplanDetailsPage } from './mealplan-details.page';
import { SharedModule } from '../shared/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MealplanDetailsPageRoutingModule,
    SharedModule,
  ],
  declarations: [MealplanDetailsPage]
})
export class MealplanDetailsPageModule { }
