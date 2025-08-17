import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { NutriscorePage } from './nutriscore.page';

const routes: Routes = [
  {
    path: '',
    component: NutriscorePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class NutriscorePageRoutingModule {}
