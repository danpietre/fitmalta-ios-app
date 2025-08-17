import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { NoLocationPermissionPageRoutingModule } from './no-location-permission-routing.module';

import { NoLocationPermissionPage } from './no-location-permission.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    NoLocationPermissionPageRoutingModule
  ],
  declarations: [NoLocationPermissionPage]
})
export class NoLocationPermissionPageModule {}
