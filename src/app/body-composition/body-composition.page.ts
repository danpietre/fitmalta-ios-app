import { Component, OnInit } from '@angular/core';
import { Storage } from '@ionic/storage-angular';

@Component({
  selector: 'app-body-composition',
  templateUrl: './body-composition.page.html',
  styleUrls: ['./body-composition.page.scss'],
})
export class BodyCompositionPage implements OnInit {

  user: any;
  bodyComposition: any;
  metricsTitles = {
    'fat_mass_kg': 'Fat Mass (kg)',
    'lean_body_mass_kg': 'Lean Body Mass (kg)',
    'water_percentage': 'Water Percentage (%)',
    'visceral_fat_level': 'Visceral Fat Level',
    'metabolic_age': 'Metabolic Age'
  }

  // Keys for comments, if needed in the future
  commentKeys: {
    [key: string]: string;
  } = {
    'fat_mass_kg': 'fat_mass_comment',
    'lean_body_mass_kg': 'lean_body_mass_comment',
    'water_percentage': 'water_comment',
    'visceral_fat_level': 'visceral_fat_comment',
    'metabolic_age': 'metabolic_age_comment'
  }

  constructor(
    private storage: Storage
  ) { }

  ngOnInit() {
    // Load user
    this.storage.get('user').then((user) => {
      if (user) {
        this.user = user;
        this.bodyComposition = JSON.parse(user.meta_data.body_json_composition);
      } else {
        console.warn('No user data found in storage');
      }
    }
    ).catch((error) => {
      console.error('Error retrieving user data from storage:', error);
    });
  }

}
