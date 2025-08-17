import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TrackPlatePageRoutingModule } from './track-plate-routing.module';

import { TrackPlatePage } from './track-plate.page';
import { SharedModule } from '../shared/shared.module';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TrackPlatePageRoutingModule,
    SharedModule,
    FontAwesomeModule,
  ],
  declarations: [TrackPlatePage]
})
export class TrackPlatePageModule {}
