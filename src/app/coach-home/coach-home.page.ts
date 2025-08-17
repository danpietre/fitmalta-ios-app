import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-coach-home',
  templateUrl: './coach-home.page.html',
  styleUrls: ['./coach-home.page.scss'],
})
export class CoachHomePage implements OnInit {
  coach: any;
  userName: string = 'Jason'; // Default name, replace with actual user data if available
  showMoreStats: boolean = false;
  constructor(private router: Router) {}

  ngOnInit() {
    // Example — replace with actual selected coach logic
    const selected = 'blaze';
    this.coach = this.getCoachData(selected);
  }

  getCoachData(name: string) {
    const coaches = {
      blaze: {
        name: 'Blaze',
        avatar: 'assets/trainers/blaze-circle.png',
        tagline: 'Your no-excuses drill sergeant.',
      },
      luna: {
        name: 'Luna',
        avatar: 'assets/trainers/luna-circle.png',
        tagline: 'Your calm and intuitive wellness guide.',
      },
      max: {
        name: 'Max',
        avatar: 'assets/trainers/max-circle.png',
        tagline: 'Your fun and energetic motivator.',
      }
    };
    return coaches[name];
  }

  startWorkout() {
    this.router.navigate(['/coach-workout-journey']);
  }

  startMealPlan() {
    this.router.navigate(['/meal-plan']);
  }

  suggestBestPlate() {
    this.router.navigate(['/suggest-best-plate']);
  }
}
