import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TrackWeightPage } from './track-weight.page';

const routes: Routes = [
  {
    path: '',
    component: TrackWeightPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TrackWeightPageRoutingModule {}
