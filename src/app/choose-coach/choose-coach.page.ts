import { Component } from '@angular/core';
import { NavController } from '@ionic/angular';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-choose-coach',
  templateUrl: './choose-coach.page.html',
  styleUrls: ['./choose-coach.page.scss'],
})
export class ChooseCoachPage {
  coaches = [
    {
      id: 'blaze',
      name: 'Blaze',
      emoji: '🔥',
      image: 'assets/trainers/blaze-circle.png',
      description: [
        'No excuses. No shortcuts.',
        'Blaze pushes you with military-grade discipline.',
      ],
    },
    {
      id: 'luna',
      name: 'Luna',
      emoji: '🌙',
      image: 'assets/trainers/luna-circle.png',
      description: [
        'Gentle, calm, and centred.',
        'Guides you with mindful energy.',
      ],
    },
    {
      id: 'max',
      name: 'Max',
      emoji: '😎',
      image: 'assets/trainers/max-circle.png',
      description: [
        'Your fun, casual best mate.',
        'Keeps things light and keeps you moving.',
      ],
    },
  ];

  constructor(private navCtrl: NavController,
    private apiService: ApiService,
  ) {}

  selectCoach(coachId: string) {
    localStorage.setItem('selectedCoach', coachId);
    
  }
}
