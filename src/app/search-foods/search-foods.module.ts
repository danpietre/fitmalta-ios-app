import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { SearchFoodsPageRoutingModule } from './search-foods-routing.module';

import { SearchFoodsPage } from './search-foods.page';
import { SharedModule } from '../shared/shared.module';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SearchFoodsPageRoutingModule,
    SharedModule,
    FontAwesomeModule,
  ],
  declarations: [SearchFoodsPage]
})
export class SearchFoodsPageModule {}
