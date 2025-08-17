import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { AiCoachIntroPageRoutingModule } from './ai-coach-intro-routing.module';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { AiCoachIntroPage } from './ai-coach-intro.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AiCoachIntroPageRoutingModule,
    FontAwesomeModule,
  ],
  declarations: [AiCoachIntroPage]
})
export class AiCoachIntroPageModule {}
