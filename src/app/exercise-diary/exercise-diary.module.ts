import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ExerciseDiaryPageRoutingModule } from './exercise-diary-routing.module';

import { ExerciseDiaryPage } from './exercise-diary.page';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ExerciseDiaryPageRoutingModule,
    FontAwesomeModule
  ],
  declarations: [ExerciseDiaryPage]
})
export class ExerciseDiaryPageModule {}
