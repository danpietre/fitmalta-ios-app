import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TrackRecipePage } from './track-recipe.page';

const routes: Routes = [
  {
    path: '',
    component: TrackRecipePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TrackRecipePageRoutingModule {}
