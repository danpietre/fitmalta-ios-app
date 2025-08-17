import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CoachWorkoutJourneyPageRoutingModule } from './coach-workout-journey-routing.module';

import { CoachWorkoutJourneyPage } from './coach-workout-journey.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CoachWorkoutJourneyPageRoutingModule
  ],
  declarations: [CoachWorkoutJourneyPage]
})
export class CoachWorkoutJourneyPageModule {}
