import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MenuController, NavController } from '@ionic/angular';
import { ApiService } from '../services/api.service';
import { AppService } from '../services/app.service';
import { PhotoService } from '../services/photo.service';
import { UiService } from '../services/ui.service';
import { faTimes } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-track-body-measurements',
  templateUrl: './track-body-measurements.page.html',
  styleUrls: ['./track-body-measurements.page.scss'],
})
export class TrackBodyMeasurementsPage implements OnInit {
  chosenDate: any;
  weight: any;
  photo: any;
  faTimes = faTimes;
  bodyParts = [
    'neck',
    'chest',
    'upperarm',
    'bicep',
    'waist',
    'hips',
    'thigh',
    'calf'
  ];

  newTracking_neck = "";
  newTracking_chest = "";
  newTracking_upperarm = "";
  newTracking_bicep = "";
  newTracking_waist = "";
  newTracking_hips = "";
  newTracking_thigh = "";
  newTracking_calf = "";

  constructor(
    private menuCtrl: MenuController,
    private router: Router,
    private appService: AppService,
    private photoService: PhotoService,
    private uiService: UiService,
    private apiService: ApiService,
    private navController: NavController) { }

  ngOnInit() {
    this.chosenDate = this.appService.date;
  }

  toggleNavigation() {
    this.menuCtrl.toggle();
  }

  goBack() {
    this.router.navigate(['my-progress']);
  }

  takePhoto() {
    this.photoService.takePhoto().then(res => {
      this.photo = res;
    });
  }

  submit() {
    this.uiService.showLoading('Saving new Measurements');

    const uploadPhotoPromise = new Promise((resolve) => {
      this.apiService.uploadPhoto({
        b64img: this.photo
      }).subscribe(data => {
        this.apiService.trackMeasurements({
          measurements: JSON.stringify([
            { Name: 'neck', Value: this.newTracking_neck },
            { Name: 'chest', Value: this.newTracking_chest },
            { Name: 'upperarm', Value: this.newTracking_upperarm },
            { Name: 'bicep', Value: this.newTracking_bicep },
            { Name: 'waist', Value: this.newTracking_waist },
            { Name: 'hips', Value: this.newTracking_hips },
            { Name: 'thigh', Value: this.newTracking_thigh },
            { Name: 'calf', Value: this.newTracking_calf },
          ]),
          date: this.chosenDate,
          photo: data.data,
        }).then(() => {
          this.apiService.recordActivity('tracked-body-measurements');
          resolve(true);
        });
      });
    }).then(() => {
      this.uiService.hideLoading();
      this.uiService.showToast('Measurements tracked successfully', 'success', [], 3000);
      this.goBack();
    });
  }

  get canSave() {
    return !!this.chosenDate;
  }

}
