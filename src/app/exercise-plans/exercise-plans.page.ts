import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Storage } from '@ionic/storage';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-exercise-plans',
  templateUrl: './exercise-plans.page.html',
  styleUrls: ['./exercise-plans.page.scss'],
})
export class ExercisePlansPage implements OnInit {
  exercisePlans;
  constructor(
    private storage: Storage,
    private userService: UserService,
    private router: Router,
  ) { }

  ngOnInit() {
    this.storage.get('exercise_plans').then(data => {
      this.exercisePlans = data;
    });
  }

  goToPlan() {

  }

  openPlan(id) {
    this.userService.checkMembership('Exercise plans are only available for premium users').then((isMember) => {
      if (isMember) {
        this.router.navigate(['exercise-plans', id]);
      }
    });
  }
}
