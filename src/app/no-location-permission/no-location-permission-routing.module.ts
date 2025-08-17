import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { NoLocationPermissionPage } from './no-location-permission.page';

const routes: Routes = [
  {
    path: '',
    component: NoLocationPermissionPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class NoLocationPermissionPageRoutingModule {}
