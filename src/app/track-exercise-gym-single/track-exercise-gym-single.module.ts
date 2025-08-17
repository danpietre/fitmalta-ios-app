import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TrackExerciseGymSinglePageRoutingModule } from './track-exercise-gym-single-routing.module';

import { TrackExerciseGymSinglePage } from './track-exercise-gym-single.page';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TrackExerciseGymSinglePageRoutingModule,
    FontAwesomeModule
  ],
  declarations: [TrackExerciseGymSinglePage]
})
export class TrackExerciseGymSinglePageModule {}
