import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TrackBodyMeasurementsPage } from './track-body-measurements.page';

const routes: Routes = [
  {
    path: '',
    component: TrackBodyMeasurementsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TrackBodyMeasurementsPageRoutingModule {}
