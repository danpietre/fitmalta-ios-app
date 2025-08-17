import { Component, OnInit } from '@angular/core';
import { MenuController } from '@ionic/angular';
import { AppService } from '../services/app.service';
import * as moment from 'moment';
import { ApiService } from '../services/api.service';
import { UiService } from '../services/ui.service';
import { Router } from '@angular/router';
import { faTimes, faAngleUp, faAngleDown, faChevronDown, faChevronUp } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-track-exercise-activity',
  templateUrl: './track-exercise-activity.page.html',
  styleUrls: ['./track-exercise-activity.page.scss'],
})
export class TrackExerciseActivityPage implements OnInit {
  chosenDate;
  mainActivities = [];
  motions = [];
  selectedMainActivity = { text: 'Exercise', value: 0 };
  selectedMotion = { text: 'Intensity', value: 0 };
  minutes = 30;
  step = 5;

  faTimes = faTimes;
  faAngleUp = faAngleUp;
  faAngleDown = faAngleDown;
  faChevronDown = faChevronDown;
  faChevronUp = faChevronUp;

  mainActivitySelectionIsOpen = false;
  motionSelectionIsOpen = false;

  constructor(
    private menuCtrl: MenuController,
    private appService: AppService,
    private apiService: ApiService,
    private ui: UiService,
    private router: Router,
  ) { }

  ngOnInit() {
    this.loadData();
    this.apiService.getExercises().then(res => {
      // this.mainActivities = res.data;
      this.mainActivities = res.data.sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' })).filter(e => e.personal_training !== "1");
    });
  }

  toggleNavigation() {
    this.menuCtrl.toggle();
  }

  dateChanged(event) {
    this.appService.date = moment(event.detail.value).format('YYYY-MM-DD');
    this.chosenDate = this.appService.date;
    this.loadData();
  }

  loadData() {
    this.chosenDate = this.appService.date;
  }

  setSelectedMainActivity(option) {
    this.selectedMainActivity = option;
    this.mainActivitySelectionIsOpen = false;

    this.apiService.getExerciseMotions(this.selectedMainActivity.value).then(resp => {
      this.motions = resp.data.specific_motions.map(e => ({ text: e.name, value: e.id }));

      if (this.motions.length === 1) {
        this.selectedMotion = this.motions[0];
      }
    });
  }

  async openMainActivitySelection() {
    await this.ui.showSimpleSelect(
      this.mainActivities.map(e => ({ text: e.name, value: e.id })),
      true,
      'Filter Exercises',
    ).then(res => {
      this.selectedMainActivity = res || this.selectedMainActivity;
      this.apiService.getExerciseMotions(this.selectedMainActivity.value).then(resp => {
        this.motions = resp.data.specific_motions.map(e => ({ text: e.name, value: e.id }));

        if (this.motions.length === 1) {
          this.selectedMotion = this.motions[0];
        }
      });
    });
  }

  async openMotionSelections() {
    this.motionSelectionIsOpen = true;
  }

  submitExercise() {
    this.ui.showLoading('Saving Exercise...');
    this.apiService.trackExercise({
      date: this.appService.date,
      activity_id: this.selectedMainActivity.value,
      activity_specific_motion_id: this.selectedMotion.value,
      duration: this.minutes,
    }).then(() => {
      this.ui.hideLoading();
      this.apiService.recordActivity('tracked-exercise-activity');
      this.router.navigate(['/exercise-diary']);
    });
  }

  stepUp() {
    this.minutes = this.minutes + this.step;
  }

  stepDown() {
    if (this.minutes > 0) {
      this.minutes = this.minutes - this.step;
      if (this.minutes < 0) {
        this.minutes = 0;
      }
    }
  }

  get disableSubmit() {
    return this.selectedMainActivity.value === 0 || this.selectedMotion.value === 0;
  }
}
