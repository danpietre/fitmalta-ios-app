import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Storage } from '@ionic/storage';
import { ApiService } from '../services/api.service';
import { AppService } from '../services/app.service';
import { UiService } from '../services/ui.service';
import { UserService } from '../services/user.service';
import * as moment from 'moment';

@Component({
  selector: 'app-metabolic',
  templateUrl: './metabolic.page.html',
  styleUrls: ['./metabolic.page.scss'],
})
export class MetabolicPage implements OnInit {

  constructor(
    private ui: UiService,
    private api: ApiService,
    private storage: Storage,
    private appService: AppService,
    private router: Router,
    private userService: UserService,
  ) { }


  ngOnInit() {
  }

  startMetabolic() {
    this.userService.checkMembership('Metabolic Diet is only available for Premium Users').then((isMember) => {
      if (isMember) {
        this.ui.showLoading('Starting Metabolic Diet');
        this.api.updateProfileDetails({
          profile: {
            recommended_intake_calculation: 'menopause'
          }
        }).subscribe(() => {
          this.api.clearDiary(moment().format('YYYY-MM-DD')).then(() => {
            this.api.getLoggedInUserInfo().then((user: any) => {
              this.storage.set('user', user.data);
              setTimeout(() => {
                this.ui.hideLoading();
                this.appService.foodChanged = true;
                this.router.navigate(['dashboard']);
                this.api.recordActivity('started-metabolic-diet');
                this.ui.showToast('Metabolic Diet started', 'success', [], 2000);
              }, 2000);
            });
          });
        });
      }
    });
  }
}
