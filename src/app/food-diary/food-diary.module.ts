import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { FoodDiaryPageRoutingModule } from './food-diary-routing.module';

import { FoodDiaryPage } from './food-diary.page';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { NgCircleProgressModule } from 'ng-circle-progress';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    FoodDiaryPageRoutingModule,
    FontAwesomeModule,
    NgCircleProgressModule,
  ],
  declarations: [FoodDiaryPage]
})
export class FoodDiaryPageModule {}
