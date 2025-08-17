import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TrackIngredientPage } from './track-ingredient.page';

const routes: Routes = [
  {
    path: '',
    component: TrackIngredientPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TrackIngredientPageRoutingModule {}
