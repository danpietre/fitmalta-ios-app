import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AiCoachIntroPage } from './ai-coach-intro.page';

const routes: Routes = [
  {
    path: '',
    component: AiCoachIntroPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AiCoachIntroPageRoutingModule {}
