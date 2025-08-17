import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { StartMealplanPageRoutingModule } from './start-mealplan-routing.module';

import { StartMealplanPage } from './start-mealplan.page';
import { SharedModule } from '../shared/shared.module';
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    StartMealplanPageRoutingModule,
    SharedModule,
  ],
  declarations: [StartMealplanPage]
})
export class StartMealplanPageModule {}
