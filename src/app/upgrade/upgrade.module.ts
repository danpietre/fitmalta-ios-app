import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { UpgradePageRoutingModule } from './upgrade-routing.module';

import { UpgradePage } from './upgrade.page';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    UpgradePageRoutingModule,
    FontAwesomeModule,
  ],
  declarations: [UpgradePage],
})
export class UpgradePageModule {}
