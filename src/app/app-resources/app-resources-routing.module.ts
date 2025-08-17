import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AppResourcesPage } from './app-resources.page';

const routes: Routes = [
  {
    path: '',
    component: AppResourcesPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AppResourcesPageRoutingModule {}
