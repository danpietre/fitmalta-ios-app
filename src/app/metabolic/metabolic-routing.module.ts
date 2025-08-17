import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { MetabolicPage } from './metabolic.page';

const routes: Routes = [
  {
    path: '',
    component: MetabolicPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MetabolicPageRoutingModule {}
