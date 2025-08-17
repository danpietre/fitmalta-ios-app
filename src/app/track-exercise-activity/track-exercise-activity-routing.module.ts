import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TrackExerciseActivityPage } from './track-exercise-activity.page';

const routes: Routes = [
  {
    path: '',
    component: TrackExerciseActivityPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TrackExerciseActivityPageRoutingModule {}
