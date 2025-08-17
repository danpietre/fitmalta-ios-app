import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TrackExerciseGymSinglePage } from './track-exercise-gym-single.page';

const routes: Routes = [
  {
    path: '',
    component: TrackExerciseGymSinglePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TrackExerciseGymSinglePageRoutingModule {}
