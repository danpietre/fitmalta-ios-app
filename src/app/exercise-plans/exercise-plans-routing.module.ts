import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ExercisePlansPage } from './exercise-plans.page';

const routes: Routes = [
  {
    path: '',
    component: ExercisePlansPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ExercisePlansPageRoutingModule {}
