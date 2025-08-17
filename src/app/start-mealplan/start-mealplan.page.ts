import { Component, OnInit } from '@angular/core';
import { Storage } from '@ionic/storage';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-start-mealplan',
  templateUrl: './start-mealplan.page.html',
  styleUrls: ['./start-mealplan.page.scss'],
})
export class StartMealplanPage implements OnInit {
  mealPlans: any;

  constructor(
    private api: ApiService,
    private storage: Storage,
  ) { }

  ngOnInit() {
    this.api.getAllMealPlans().then(res => {
      this.mealPlans = res?.data;
      this.storage.set('mealplans', this.mealPlans);
    });
  }

}
