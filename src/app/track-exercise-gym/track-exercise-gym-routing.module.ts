import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TrackExerciseGymPage } from './track-exercise-gym.page';

const routes: Routes = [
  {
    path: '',
    component: TrackExerciseGymPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TrackExerciseGymPageRoutingModule {}
