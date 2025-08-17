import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { KetoPage } from './keto.page';

const routes: Routes = [
  {
    path: '',
    component: KetoPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class KetoPageRoutingModule {}
