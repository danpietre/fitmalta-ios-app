import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TrackBodyMeasurementsPageRoutingModule } from './track-body-measurements-routing.module';

import { TrackBodyMeasurementsPage } from './track-body-measurements.page';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TrackBodyMeasurementsPageRoutingModule,
    FontAwesomeModule
  ],
  declarations: [TrackBodyMeasurementsPage]
})
export class TrackBodyMeasurementsPageModule {}
