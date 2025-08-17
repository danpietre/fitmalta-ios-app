import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { StartMealplanPage } from './start-mealplan.page';

const routes: Routes = [
  {
    path: '',
    component: StartMealplanPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class StartMealplanPageRoutingModule {}
