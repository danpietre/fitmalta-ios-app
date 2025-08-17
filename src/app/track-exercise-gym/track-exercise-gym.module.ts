import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TrackExerciseGymPageRoutingModule } from './track-exercise-gym-routing.module';

import { TrackExerciseGymPage } from './track-exercise-gym.page';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TrackExerciseGymPageRoutingModule,
    FontAwesomeModule,
  ],
  declarations: [TrackExerciseGymPage]
})
export class TrackExerciseGymPageModule {}
