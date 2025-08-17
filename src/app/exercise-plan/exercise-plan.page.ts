/* eslint-disable radix */
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, } from '@angular/router';
import { Storage } from '@ionic/storage';
import { ApiService } from '../services/api.service';
import { faTimes } from '@fortawesome/free-solid-svg-icons';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-exercise-plan',
  templateUrl: './exercise-plan.page.html',
  styleUrls: ['./exercise-plan.page.scss'],
})
export class ExercisePlanPage implements OnInit {
  faTimes = faTimes;
  exercisePlan;
  days;
  tabs = ['info'];
  selectedTab = 'info';
  storageKey;

  constructor(
    private route: ActivatedRoute,
    private api: ApiService,
    private storage: Storage,
    private navController: NavController,
  ) { }

  ngOnInit() {
    this.route.params.subscribe((params) => {
      this.storageKey = `exercise_plan_${params['id']}`;
      this.storage.get('exercise_plans').then(data => {
        this.exercisePlan = data.find(e => parseInt(e.id) === parseInt(params['id']));
      });

      this.storage.get(this.storageKey).then(data => {
        if (!data) {
          this.loadDaysForTheFirstTime(params['id']);
        } else {
          this.days = data;
          this.setTabs();
        }
      });
    });
  }

  /**
   * It gets the exercise plan from the API and saves it to the local storage
   *
   * @param id - the id of the exercise plan
   */
  loadDaysForTheFirstTime(id) {
    this.api.getExercisePlan(id).then(async (res) => {
      this.days = res.data;
      await this.storage.set(this.storageKey, this.days);
      this.setTabs();
    });
  }

  setTabs() {
    this.tabs = [
      'info',
      ...Object.keys(this.days),
    ];
  }

 /**
  * It returns the value of the days property at the index of the selectedTab property
  *
  * @returns The dayExercises property is returning the days array at the index of the selectedTab
  * property.
  */
  get dayExercises() {
    return this.days[this.selectedTab];
  }

}

