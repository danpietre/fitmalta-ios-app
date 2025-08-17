import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TrackRecipePageRoutingModule } from './track-recipe-routing.module';

import { TrackRecipePage } from './track-recipe.page';
import { SharedModule } from '../shared/shared.module';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TrackRecipePageRoutingModule,
    SharedModule,
    FontAwesomeModule,
  ],
  declarations: [TrackRecipePage]
})
export class TrackRecipePageModule {}
