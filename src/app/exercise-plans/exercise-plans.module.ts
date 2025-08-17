import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ExercisePlansPageRoutingModule } from './exercise-plans-routing.module';

import { ExercisePlansPage } from './exercise-plans.page';
import { SharedModule } from '../shared/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ExercisePlansPageRoutingModule,
    SharedModule
  ],
  declarations: [ExercisePlansPage]
})
export class ExercisePlansPageModule {}
