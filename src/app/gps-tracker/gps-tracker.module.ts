import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { GpsTrackerPageRoutingModule } from './gps-tracker-routing.module';

import { GpsTrackerPage } from './gps-tracker.page';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { BackgroundGeolocation } from '@ionic-native/background-geolocation/ngx';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    GpsTrackerPageRoutingModule,
    FontAwesomeModule,
  ],
  declarations: [GpsTrackerPage],
  providers: [BackgroundGeolocation],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class GpsTrackerPageModule { }
