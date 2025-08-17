import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CreateIngredientPageRoutingModule } from './create-ingredient-routing.module';

import { CreateIngredientPage } from './create-ingredient.page';
import { SharedModule } from '../shared/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CreateIngredientPageRoutingModule,
    SharedModule,
  ],
  declarations: [CreateIngredientPage]
})
export class CreateIngredientPageModule {}
