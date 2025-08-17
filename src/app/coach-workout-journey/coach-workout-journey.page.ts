import { Component } from '@angular/core';

@Component({
  selector: 'app-coach-workout-journey',
  templateUrl: './coach-workout-journey.page.html',
  styleUrls: ['./coach-workout-journey.page.scss']
})
export class CoachWorkoutJourneyPage {
  userName = 'Jason';
  coach = {
    name: 'Blaze',
    avatar: 'assets/trainers/blaze-circle.png',
    tagline: 'Your no-excuses drill sergeant.'
  };

  workout = {
    duration: null,
    type: '',
    equipment: ''
  };

  workoutPlan: any[] | null = null;
  caloriesBurned: number | null = null;

  startWorkout() {
    const weightKg = 80;
    const durationHr = this.workout.duration / 60;
    const metValues = {
      cardio: 8.0,
      strength: 6.0,
      hiit: 9.0,
      stretching: 2.5
    };
    const met = metValues[this.workout.type.toLowerCase()] || 5;
    this.caloriesBurned = Math.round(met * weightKg * durationHr);

    this.workoutPlan = [
      { name: 'Jumping Jacks', reps: 30, sets: 2, note: 'Warm-up' },
      { name: 'Push-ups', reps: 12, sets: 3, note: 'Upper body strength' },
      { name: 'Bodyweight Squats', reps: 15, sets: 3, note: 'Leg focus' },
      { name: 'Plank Hold', reps: '60 sec', sets: 3, note: 'Core stability' },
      { name: 'Mountain Climbers', reps: 20, sets: 3, note: 'Cardio burst' },
      { name: 'Cool Down Stretch', reps: '-', sets: 1, note: 'Full body stretch' }
    ];
  }

  resetWorkout() {
    this.workoutPlan = null;
    this.caloriesBurned = null;
    this.workout = {
      duration: null,
      type: '',
      equipment: ''
    };
  }

  logWorkout() {
    console.log('Workout logged:', {
      workout: this.workout,
      calories: this.caloriesBurned,
      plan: this.workoutPlan
    });
    // Replace with actual API call later
  }
}