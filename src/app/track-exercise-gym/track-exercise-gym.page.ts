
import { Component, OnInit } from '@angular/core';
import { MenuController, NavController } from '@ionic/angular';
import { AppService } from '../services/app.service';
import * as moment from 'moment';
import { Storage } from '@ionic/storage';
import { UiService } from '../services/ui.service';
import { Router } from '@angular/router';
import { UserService } from '../services/user.service';
import { faTimes } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-track-exercise-gym',
  templateUrl: './track-exercise-gym.page.html',
  styleUrls: ['./track-exercise-gym.page.scss'],
})
export class TrackExerciseGymPage implements OnInit {
  chosenDate;
  sections = [];
  selectedTab = 0;
  exercises = [];
  selectedSection = null;
  bodyPartChoiceIsOpen = false;
  faTimes = faTimes;

  constructor(
    private menuCtrl: MenuController,
    private appService: AppService,
    private storage: Storage,
    private ui: UiService,
    private router: Router,
    private userService: UserService,
    private navController: NavController,
  ) { }

  ngOnInit() {
    this.loadData();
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
    this.chosenDate = moment(new Date()).format('YYYY-MM-DD');
    this.storage.get('exercise_sections').then(res => {
      this.sections = res.map(e => ({
        text: e.name,
        value: e.id,
      }));

      this.selectSection(this.sections[0]);
    });
  }

  setSelection(option) {
    this.selectedSection = option;
    this.bodyPartChoiceIsOpen = false;
    this.selectSection(this.selectedSection);
  }

  selectSection(section) {
    this.selectedSection = section;
    this.storage.get('all_exercises').then(resp => {
      this.exercises = resp.filter(e => parseInt(e.activity_id) === parseInt(section.value)).map(e => ({
        name: e.name, id: e.id,
        image: e.thumb_image_url
      }));
    });
  }

  openExercise(id) {
    this.userService.checkMembership('Gym exercises are only available for premium users').then((isMember) => {
      if (isMember) {
        this.router.navigate(['track-exercise-gym', id]);
      }
    });
  }

  goBack() {
    this.navController.back();
  }
}
