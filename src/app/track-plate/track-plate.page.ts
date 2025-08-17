import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../services/api.service';
import { UiService } from '../services/ui.service';
import { AppService } from '../services/app.service';

@Component({
  selector: 'app-track-plate',
  templateUrl: './track-plate.page.html',
  styleUrls: ['./track-plate.page.scss'],
})

export class TrackPlatePage implements OnInit {
  loading = true;
  plate = null as any;
  meal = {} as any;
  numberOfServings = 1;
  favourites: any[] = [];
  photo_url = "";
  mealChoiceIsOpen = false;
  mealOptions = [
    { id: 1, name: 'Breakfast' },
    { id: 2, name: 'Morning Snack' },
    { id: 3, name: 'Lunch' },
    { id: 4, name: 'Afternoon Snack' },
    { id: 5, name: 'Dinner' },
  ];

  constructor(
    private route: ActivatedRoute,
    private api: ApiService,
    private ui: UiService,
    private appsService: AppService,
    private router: Router,
  ) { }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.setMeal(params['meal']);
      this.setPlate(params['plateId']);
    });
  }

  setMeal(meal: any) {
    switch (meal) {
      case 'breakfast':
        this.meal = {
          id: 1,
          name: 'Breakfast',
        };
        break;
      case 'morning_snack':
        this.meal = {
          id: 2,
          name: 'Morning Snack',
        };
        break;
      case 'lunch':
        this.meal = {
          id: 3,
          name: 'Lunch',
        };
        break;
      case 'afternoon_snack':
        this.meal = {
          id: 4,
          name: 'Afternoon Snack',
        };
        break;
      case 'dinner':
        this.meal = {
          id: 5,
          name: 'Dinner',
        };
        break;
    }
  }

  setPlate(plateId: any) {
    this.ui.showLoading('Loading plate...');
    this.api.getPlateById(plateId).then(res => {
      this.photo_url = res?.data.photo_url;
      this.plate = {
        id: plateId,
        ...JSON.parse(res.data.response)
      };
      this.loading = false;
      this.ui.hideLoading();
    });
  }

  trackPlate() {
    this.ui.showLoading('Tracking plate...');
    const payload = {
      meal_type_id: this.meal.id,
      plate_id: this.plate?.id,
      servings: this.numberOfServings,
      date: this.appsService.date,
    };

    this.api.trackPlate(payload).then((res: any) => {
      if (res.success) {
        this.api.recordActivity('tracked-plate');
        this.ui.hideLoading();
        this.router.navigate(['/', 'food-diary'], { queryParams: { reload: true } });
      }
    });
  }

  setSelection(option) {
    this.meal = option;
    this.mealChoiceIsOpen = false;
    this.trackPlate();
  }

  get totalCalories() {
    return (this.plate?.calories * this.numberOfServings).toFixed(0);
  }

  get computedNutrients() {
    if (!this.plate) { return null; }

    const calories = (this.plate?.calories * this.numberOfServings).toFixed(0);
    const totalFat = (this.plate?.fat * this.numberOfServings).toFixed(0);
    const saturatedFat = (this.plate?.saturated_fat * this.numberOfServings).toFixed(0);
    const totalCarbs = (this.plate?.carbohydrates * this.numberOfServings).toFixed(0);
    const fibre = (this.plate?.fiber * this.numberOfServings).toFixed(0);
    const protein = (this.plate?.protein * this.numberOfServings).toFixed(0);
    const sugars = (this.plate?.sugar * this.numberOfServings).toFixed(0);
    const salt = (this.plate?.salt * this.numberOfServings).toFixed(0);

    return {
      calories,
      totalFat,
      saturatedFat,
      totalCarbs,
      fibre,
      protein,
      sugars,
      salt,
    };
  }

  get trafficLights() {
    if (!this.computedNutrients) return undefined;
    const totalFat = parseFloat(this.computedNutrients.totalFat);
    const saturatedFat = parseFloat(this.computedNutrients.saturatedFat);
    const sugars = parseFloat(this.computedNutrients.sugars);
    const salt = parseFloat(this.computedNutrients.salt);

    let totalFatClass; let saturatedFatClass; let sugarsClass; let saltClass;
    let totalFatStatus; let saturatedFatStatus; let sugarsStatus; let saltStatus;

    if (totalFat >= 20) {
      totalFatClass = 'red';
      totalFatStatus = 'High';
    }

    if (totalFat > 3 && totalFat < 20) {
      totalFatClass = 'amber';
      totalFatStatus = 'Medium';
    }

    if (totalFat <= 3) {
      totalFatClass = 'green';
      totalFatStatus = 'Low';
    }

    if (saturatedFat >= 5) {
      saturatedFatClass = 'red';
      saturatedFatStatus = 'High';
    }

    if (saturatedFat > 1.5 && saturatedFat < 5) {
      saturatedFatClass = 'amber';
      saturatedFatStatus = 'Medium';
    }

    if (saturatedFat <= 1.5) {
      saturatedFatClass = 'green';
      saturatedFatStatus = 'Low';
    }

    if (sugars >= 22.5) {
      sugarsClass = 'red';
      sugarsStatus = 'High';
    }

    if (sugars > 5 && sugars < 22.5) {
      sugarsClass = 'amber';
      sugarsStatus = 'Medium';
    }

    if (sugars <= 5) {
      sugarsClass = 'green';
      sugarsStatus = 'Low';
    }

    if (salt >= 1500) {
      saltClass = 'red';
      saltStatus = 'High';
    }

    if (salt > 300 && salt < 1500) {
      saltClass = 'amber';
      saltStatus = 'Medium';
    }

    if (salt <= 300) {
      saltClass = 'green';
      saltStatus = 'Low';
    }

    return {
      totalFatClass,
      totalFatStatus,
      saturatedFatClass,
      saturatedFatStatus,
      sugarsClass,
      sugarsStatus,
      saltClass,
      saltStatus,
    };
  }

}
