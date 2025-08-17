import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { SearchFoodsPage } from './search-foods.page';

const routes: Routes = [
  {
    path: '',
    component: SearchFoodsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SearchFoodsPageRoutingModule {}
