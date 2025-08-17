import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MenuController, NavController } from '@ionic/angular';
import { Storage } from '@ionic/storage';
import { ApiService } from '../services/api.service';
import { AppService } from '../services/app.service';
import { PhotoService } from '../services/photo.service';
import { UiService } from '../services/ui.service';
import { UserService } from '../services/user.service';
import { faTimes } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-track-weight',
  templateUrl: './track-weight.page.html',
  styleUrls: ['./track-weight.page.scss'],
})
export class TrackWeightPage implements OnInit {
  chosenDate!: string;
  weight: any;
  photo!: string;
  userBmiDescription = '';
  userBmi = 0;
  gender = '';
  faTimes = faTimes;

  constructor(
    private menuCtrl: MenuController,
    private router: Router,
    private appService: AppService,
    private photoService: PhotoService,
    private uiService: UiService,
    private apiService: ApiService,
    private userService: UserService,
    private navController: NavController,
    private storage: Storage) { }

  ngOnInit() {
    this.chosenDate = this.appService.date;
    this.userService.getDashboardWeight(this.chosenDate).then((data: any) => {
      this.userBmiDescription = data.data.bmi_category
      switch (data.data.bmi_category) {
        case 'Normal':
          this.userBmi = 1;
          break;
        case 'Overweight':
          this.userBmi = 2;
          break;
        case 'Obese Class 1':
          this.userBmi = 3;
          break;
        case 'Obese Class 2':
          this.userBmi = 4;
          break;
        case 'Obese Class 3':
          this.userBmi = 5;
          break;
        case 'Obese Class 4':
          this.userBmi = 6;
          break;
      }
    });
    this.storage.get('user').then((res) => {
      this.gender = res.meta_data.gender;
    });
  }

  toggleNavigation() {
    this.menuCtrl.toggle();
  }

  goToDashboard() {
    this.router.navigate(['dashboard']);
  }

  takePhoto() {
    this.photoService.takePhoto().then(res => {
      this.photo = res;
    }).catch(err => {
      this.uiService.showToast(err.message, 'danger', null, 5000);
    });
  }

  submitWeight() {
    this.appService.weightChanged = true;
    this.uiService.showLoading('Saving new weight');

    const uploadPhotoPromise = new Promise((resolve) => {
      this.apiService.uploadPhoto({
        b64img: this.photo
      }).subscribe(data => {
        this.apiService.trackWeight({
          metric_type: 'weight',
          value: this.weight,
          date: this.chosenDate,
          photo: data.data,
        }).then(() => {
          this.uiService.hideLoading();
          this.apiService.recordActivity('tracked-weight');
          const getUserInfoAndRedirect = () => {
            this.apiService.getLoggedInUserInfo().then((user: { data: any; }) => {
              this.appService.foodChanged = true;
              this.storage.set('user', user.data).then(() => {
                resolve(true);
              });
            });

            // Redirect to dashboard
            this.router.navigate(['dashboard']);
          };

          this.apiService.checkMembership().then(res => {
            if (!res) return;
            const isMember = res.data;

            if (isMember) {
              this.uiService.showLoading('Calculating Body Profile');
              this.apiService.calculateBodyComposition().then(() => {
                this.uiService.hideLoading();
                getUserInfoAndRedirect();
              }).catch((err) => {
                this.uiService.hideLoading();
                this.uiService.showToast('An error occurred while calculating your Body Profile', 'danger', null, 2000);
              });
            } else {
              this.uiService.hideLoading();
              getUserInfoAndRedirect();
            }

          });
        });
      });
    }).then(() => {
      this.uiService.hideLoading();
      this.uiService.showToast('Weight tracked successfully', 'success', [], 3000);
      this.router.navigate(['dashboard']);
    });
  }

  goBack() {
    this.navController.back();
  }

  get canSave() {
    return !!this.chosenDate && !!this.weight;
  }

  get bmiImage() {
    if (this.userBmi > 0) {
      return `assets/bmi/${this.gender}/${this.userBmi}.png`;
    } else {
      return null;
    }
  }

}
