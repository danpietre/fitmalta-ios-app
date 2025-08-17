import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CoachWorkoutJourneyPage } from './coach-workout-journey.page';

const routes: Routes = [
  {
    path: '',
    component: CoachWorkoutJourneyPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CoachWorkoutJourneyPageRoutingModule {}
