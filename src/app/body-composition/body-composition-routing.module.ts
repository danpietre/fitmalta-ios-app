import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { BodyCompositionPage } from './body-composition.page';

const routes: Routes = [
  {
    path: '',
    component: BodyCompositionPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BodyCompositionPageRoutingModule {}
