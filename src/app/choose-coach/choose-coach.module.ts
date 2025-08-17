import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ChooseCoachPageRoutingModule } from './choose-coach-routing.module';
import { SharedModule } from '../shared/shared.module';

import { ChooseCoachPage } from './choose-coach.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ChooseCoachPageRoutingModule,
    SharedModule,
  ],
  declarations: [ChooseCoachPage]
})
export class ChooseCoachPageModule {}
