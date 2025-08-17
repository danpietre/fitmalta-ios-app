import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { GpsTrackerPage } from './gps-tracker.page';

const routes: Routes = [
  {
    path: '',
    component: GpsTrackerPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class GpsTrackerPageRoutingModule {}
