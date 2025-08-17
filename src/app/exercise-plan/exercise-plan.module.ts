import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ExercisePlanPageRoutingModule } from './exercise-plan-routing.module';

import { ExercisePlanPage } from './exercise-plan.page';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ExercisePlanPageRoutingModule,
    FontAwesomeModule,
  ],
  declarations: [ExercisePlanPage]
})
export class ExercisePlanPageModule {}
