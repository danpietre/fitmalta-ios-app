import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { MyProgressPageRoutingModule } from './my-progress-routing.module';

import { MyProgressPage } from './my-progress.page';
import { NgApexchartsModule } from 'ng-apexcharts';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MyProgressPageRoutingModule,
    NgApexchartsModule,
    FontAwesomeModule,
  ],
  declarations: [MyProgressPage]
})
export class MyProgressPageModule {}
