import { Component, OnInit } from '@angular/core';
import { MenuController } from '@ionic/angular';
import * as moment from 'moment';
import { ApiService } from '../services/api.service';
import { AppService } from '../services/app.service';
import { UiService } from '../services/ui.service';
import { faTimes } from '@fortawesome/free-solid-svg-icons';
import { Router } from '@angular/router';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-exercise-diary',
  templateUrl: './exercise-diary.page.html',
  styleUrls: ['./exercise-diary.page.scss'],
})
export class ExerciseDiaryPage implements OnInit {
  chosenDate;
  todaysExercises = [];
  loading = false;
  faTimes = faTimes;

  constructor(
    private menuCtrl: MenuController,
    private appService: AppService,
    private apiService: ApiService,
    private uiService: UiService,
    private router: Router,
    private userService: UserService,
  ) { }

  back(): void {
    this.router.navigate(['dashboard'])
  }

  ngOnInit() {
    this.loadData();
  }

  ionViewWillEnter() {
    this.loadData();
  }

  toggleNavigation() {
    this.menuCtrl.toggle();
  }

  dateChanged(event) {
    if (this.chosenDate === moment(event.detail.value).format('YYYY-MM-DD')) {
      return;
    }
    this.appService.date = moment(event.detail.value).format('YYYY-MM-DD');
    this.chosenDate = this.appService.date;
    this.loadData();
  }

  loadData() {
    if (this.loading === true) { return; }
    this.loading = true;

    this.chosenDate = moment(new Date()).format('YYYY-MM-DD');
    this.todaysExercises = [];

    const getExercises = new Promise((resolve) => {
      this.apiService.getExerciseforDate(this.chosenDate).subscribe(res => {
        res.data.forEach(e => {
          this.todaysExercises.push({
            name: e.activity_description,
            duration: parseFloat(e.duration).toFixed(0),
            calories: parseFloat(e.energy_burnt_value).toFixed(0),
            trackingId: e.id,
            icon: e.image_url,
            type: 'normal',
          });
        });

        resolve(true);
      });
    });


    const getGPSExercises = new Promise((resolve) => {
      this.apiService.getGPSTrainingTracking(this.chosenDate).then((res: any) => {
        res.data.forEach(e => {
          this.todaysExercises.push({
            name: e.exercise,
            duration: parseFloat(e.duration).toFixed(0),
            calories: parseFloat(e.calories_burnt).toFixed(0),
            trackingId: e.id,
            icon: e.image_url,
            type: 'gps',
          });
        });
        resolve(true);
      });
    });

    Promise.all([
      getExercises,
      getGPSExercises,
    ]).then(() => {
      this.loading = false;
    });
  }

  openGymTracker() {
    this.userService.checkMembership('Gym tracking is available for premium users.').then((isMember) => {
      if (isMember) {
        this.router.navigate(['/track-exercise-gym']);
      }
    }); 
  }

  deleteActivityTracking(id) {
    this.uiService.showLoading('Deleting Exercise');

    this.apiService.deleteExerciseTracking(id).then(res => {
      this.uiService.hideLoading();
      this.loadData();
    });
  }

  deleteGPSTracking(id) {
    this.uiService.showLoading('Deleting Exercise');

    this.apiService.deleteGPSExerciseTracking(id).then(res => {
      this.uiService.hideLoading();
      this.loadData();
    });
  }
}
