import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TrackWeightPageRoutingModule } from './track-weight-routing.module';

import { TrackWeightPage } from './track-weight.page';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TrackWeightPageRoutingModule,
    FontAwesomeModule,
  ],
  declarations: [TrackWeightPage]
})
export class TrackWeightPageModule {}
