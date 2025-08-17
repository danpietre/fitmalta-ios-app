import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TrackExerciseActivityPageRoutingModule } from './track-exercise-activity-routing.module';

import { TrackExerciseActivityPage } from './track-exercise-activity.page';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TrackExerciseActivityPageRoutingModule,
    FontAwesomeModule,
  ],
  declarations: [TrackExerciseActivityPage]
})
export class TrackExerciseActivityPageModule {}
