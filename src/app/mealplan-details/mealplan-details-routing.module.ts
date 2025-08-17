import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { MealplanDetailsPage } from './mealplan-details.page';

const routes: Routes = [
  {
    path: '',
    component: MealplanDetailsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MealplanDetailsPageRoutingModule {}
