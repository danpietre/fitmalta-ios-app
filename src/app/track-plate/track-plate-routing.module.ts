import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TrackPlatePage } from './track-plate.page';

const routes: Routes = [
  {
    path: '',
    component: TrackPlatePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TrackPlatePageRoutingModule {}
