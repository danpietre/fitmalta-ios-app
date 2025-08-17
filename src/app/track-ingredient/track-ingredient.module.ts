import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TrackIngredientPageRoutingModule } from './track-ingredient-routing.module';

import { TrackIngredientPage } from './track-ingredient.page';
import { SharedModule } from '../shared/shared.module';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TrackIngredientPageRoutingModule,
    SharedModule,
    FontAwesomeModule,
  ],
  declarations: [TrackIngredientPage]
})
export class TrackIngredientPageModule {}
