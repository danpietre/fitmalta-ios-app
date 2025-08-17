import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SharedRoutingModule } from './shared-routing.module';
import { PageHeaderComponent } from './components/page-header/page-header.component';
import { IonicModule } from '@ionic/angular';


@NgModule({
  declarations: [
    PageHeaderComponent,
  ],
  imports: [
    CommonModule,
    SharedRoutingModule,
    IonicModule,
  ],
  exports:[
    PageHeaderComponent,
  ]
})
export class SharedModule { }
