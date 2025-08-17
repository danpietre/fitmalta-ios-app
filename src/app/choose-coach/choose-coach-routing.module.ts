import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ChooseCoachPage } from './choose-coach.page';

const routes: Routes = [
  {
    path: '',
    component: ChooseCoachPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ChooseCoachPageRoutingModule {}
