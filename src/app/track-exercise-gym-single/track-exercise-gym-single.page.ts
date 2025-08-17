import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Storage } from '@ionic/storage';
import { ApiService } from '../services/api.service';
import { UiService } from '../services/ui.service';
import { faTimes } from '@fortawesome/free-solid-svg-icons';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-track-exercise-gym-single',
  templateUrl: './track-exercise-gym-single.page.html',
  styleUrls: ['./track-exercise-gym-single.page.scss'],
})
export class TrackExerciseGymSinglePage implements OnInit {
  faTimes = faTimes;
  history = [];
  exercise = null;
  selectedTab = 'track';
  sets = [
    { intensity_value: '', duration_value: '' }
  ];

  constructor(
    private apiService: ApiService,
    private route: ActivatedRoute,
    private storage: Storage,
    private ui: UiService,
    private router: Router,
    private navController: NavController,
  ) { }

  ngOnInit() {
    this.loadExercise();
  }


  loadHistory() {
    this.apiService.getPersonalTrainingExerciseHistory(this.exercise.id).then(res => {
      this.history = res.data;
    });
  }

  loadExercise() {
    this.route.params.subscribe(params => {
      this.storage.get('all_exercises').then(data => {
        this.exercise = data.find(e => parseInt(e.id) === parseInt(params['id']));
        this.loadHistory();
      });
    });
  }

  addSet() {
    this.sets.push({ intensity_value: '', duration_value: '' });
  }

  removeSet(set) {
    this.sets.splice(set, 1);
  }

  saveExercise() {
    const sets = [];
    let i = 1;

    this.sets.forEach(e => {
      sets.push({
        name: i,
        intensity: 'Kg',
        duration: 'reps',
        intensity_value: e.intensity_value,
        duration_value: e.duration_value,
        done: false,
      });

      i++;
    });


    this.apiService.trackPersonalTrainingExercise({
      id: 0,
      activity_id: this.exercise.id,
      sets,
      rest: 0
    }).then((response) => {
      this.apiService.recordActivity('tracked-exercise-gym');
      if (response.success) {
        this.ui.showToast('Exercise has been tracked', 'success', null, 2000);
        this.sets = [
          { intensity_value: '', duration_value: '' }
        ];
        this.router.navigate(['/track-exercise-gym']);
      }
    });

  }


  goBack() {
    this.navController.back();
  }
}
