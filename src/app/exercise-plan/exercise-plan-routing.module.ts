import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ExercisePlanPage } from './exercise-plan.page';

const routes: Routes = [
  {
    path: '',
    component: ExercisePlanPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ExercisePlanPageRoutingModule {}
