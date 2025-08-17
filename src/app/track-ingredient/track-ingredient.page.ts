import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../services/api.service';
import { AppService } from '../services/app.service';
import { UiService } from '../services/ui.service';
import { faChevronDown, faHeart, faShoppingCart, faTimes } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-track-ingredient',
  templateUrl: './track-ingredient.page.html',
  styleUrls: ['./track-ingredient.page.scss'],
})
export class TrackIngredientPage implements OnInit {

  pickerColumns;
  pickerButtons = [
    {
      text: 'Cancel',
      role: 'cancel',
    },
    {
      text: 'Confirm',
      handler: (option) => {
        this.selectedUnit = { text: option.measurement.value, value: option.measurement.value };
        this.foodTrackingQuantityInput = `${option.quantity.value + option.fraction.value}`;
        this.foodTrackingUnit = this.measurements[this.measurements.findIndex(e => e.measurement_name === option.measurement.value)];
        this.servingSelectionOpen = false;
        document.getElementById("open-picker-qty").focus();
      },
    },
  ];

  servingSelectionOpen = false;
  faChevronDown = faChevronDown;
  faHeart = faHeart;
  faShoppingCart = faShoppingCart;
  faTimes = faTimes;

  ingredient = {
    id: 0 as any,
    measurements_data: "",
    nutrients: [] as any[],
    allergens: "" as any,
    manufacturer: "" as any,
    html_name: "" as any,
    barcode: null as any,
  };
  meal = {
    id: 1,
    name: 'Breakfast',
  };

  foodTrackingQuantityInput = '1';
  foodTrackingUnit = null as any;
  measurements = [] as any[];
  measurementsArray = [] as any[];
  selectedUnit = { text: '', value: '' };
  firstTimeChanging = true;
  measurementUnits = [];
  favourites: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private api: ApiService,
    private ui: UiService,
    private appService: AppService,
    private router: Router,
  ) { }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.setMeal(params['meal']);
      this.setIngredient(params['ingredientId']);
      this.loadFavourites();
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
      default:
        this.meal = {
          id: -1,
          name: 'All',
        };
        break;
    }
  }

  loadFavourites() {
    this.api.getFavouriteIngredients().then((res: any) => {
      this.favourites = res.data;
    });
  }

  setIngredient(ingredientId: any) {
    this.api.getIngredientsById(ingredientId).then((res: any) => {
      this.ingredient = res?.data;
      this.measurements = JSON.parse(this.ingredient?.measurements_data);

      this.measurements.forEach(m => {
        this.measurementsArray.push(JSON.stringify(m));
      });

      if (this.ingredient.barcode) {
        this.foodTrackingUnit = this.measurements.find(e => e.measurement_name === "100 g") || this.measurements[0];
      } else {
        this.foodTrackingUnit = this.measurements[0];
      }
      
      this.selectedUnit = { text: this.foodTrackingUnit.measurement_name, value: this.foodTrackingUnit.measurement_name };
      this.measurementUnits = this.measurements.map(e => ({ text: e.measurement_name, value: e.measurement_name }));

      this.pickerColumns = [
        {
          name: 'quantity',
          options: Array.from({ length: 100 }, (_, i) => i).map(e => ({ text: e.toString(), value: e })),
        },
        {
          name: 'fraction',
          options: [
            { text: '-', value: 0 },
            { text: '1/4', value: 0.25 },
            { text: '1/2', value: 0.5 },
            { text: '3/4', value: 0.75 },
          ],
        },
        {
          name: 'measurement',
          options: this.measurementUnits,
        },
      ];
    });
  }

  trackFood() {
    this.ui.showLoading('Tracking food...');
    const payload = {
      meal_type_id: this.meal.id,
      ingredient_id: this.ingredient.id,
      servings: this.foodTrackingQuantity,
      ingredient_measurement: this.measurementsArray.indexOf(JSON.stringify(this.foodTrackingUnit)),
      date: this.appService.date,
    };

    this.api.trackFood(payload).then((res: any) => {
      if (res.success) {
        this.api.recordActivity('tracked-food-ingredient');
        this.ui.hideLoading();
        this.router.navigate(['/', 'food-diary'], { queryParams: { reload: true } });
      }
    });
  }

  addIngredientToCart() {
    this.ui.showLoading('Adding to Shopping List...');

    const payload = {
      ingredient_id: this.ingredient.id,
      quantity: this.foodTrackingQuantity > 0 ? this.foodTrackingQuantity : 1,
      unit: this.foodTrackingUnit?.measurement_name,
    };

    this.api.addFoodToShoppingList(payload).then((res: any) => {
      if (res.success) {
        this.ui.hideLoading();
        this.ui.showToast('Item added to shopping list', 'success', [], 2000);
        this.appService.loadShoppingListToStore();
      }
    });
  }

  addToFavourites() {
    this.ui.showLoading('Adding to Favourites...');
    const payload = {
      ingredient_id: this.ingredient.id,
    };

    this.api.addFoodToFavourites(payload).then((res: any) => {
      if (res.success) {
        this.ui.hideLoading();
        this.ui.showToast('Item added to favourites', 'success', [], 2000);
        this.loadFavourites();
      }
    });
  }

  setMeasurementUnit(option) {
    this.selectedUnit = option;
    this.foodTrackingUnit = this.measurements[this.measurements.findIndex(e => e.measurement_name === option.value)];
    this.servingSelectionOpen = false;
  }

  get computedNutrients() {
    if (!this.ingredient || !this.foodTrackingUnit) { return null; }

    const totalGrams = (this.foodTrackingQuantity * this.foodTrackingUnit.multiplier_of_minimum);

    const caloriesPerGram = this.ingredient?.nutrients.find((n: { nutrient_id: number; }) => n.nutrient_id === 1).value_per_gram;
    const calories = (caloriesPerGram * totalGrams).toFixed(0);

    const totalFatPerGram = this.ingredient.nutrients.find((n: { nutrient_id: number; }) => n.nutrient_id === 4).value_per_gram;
    const totalFat = (totalFatPerGram * totalGrams).toFixed(2);

    const saturatedFatPerGram = this.ingredient.nutrients.find((n: { nutrient_id: number; }) => n.nutrient_id === 5).value_per_gram;
    const saturatedFat = (saturatedFatPerGram * totalGrams).toFixed(2);

    const cholesterolPerGram = this.ingredient.nutrients.find((n: { nutrient_id: number; }) => n.nutrient_id === 8).value_per_gram;
    const cholesterol = (cholesterolPerGram * totalGrams).toFixed(2);

    const saltPerGram = this.ingredient.nutrients.find((n: { nutrient_id: number; }) => n.nutrient_id === 12).value_per_gram;
    const salt = (saltPerGram * totalGrams).toFixed(2);

    const totalCarbsPerGram = this.ingredient.nutrients.find((n: { nutrient_id: number; }) => n.nutrient_id === 9).value_per_gram;
    const totalCarbs = (totalCarbsPerGram * totalGrams).toFixed(2);

    const fibrePerGram = this.ingredient.nutrients.find((n: { nutrient_id: number; }) => n.nutrient_id === 10).value_per_gram;
    const fibre = (fibrePerGram * totalGrams).toFixed(2);

    const sugarsPerGram = this.ingredient.nutrients.find((n: { nutrient_id: number; }) => n.nutrient_id === 11).value_per_gram;
    const sugars = (sugarsPerGram * totalGrams).toFixed(2);

    const proteinPerGram = this.ingredient.nutrients.find((n: { nutrient_id: number; }) => n.nutrient_id === 3).value_per_gram;
    const protein = (proteinPerGram * totalGrams).toFixed(2);

    return {
      calories,
      totalFat,
      saturatedFat,
      cholesterol,
      salt,
      totalCarbs,
      fibre,
      sugars,
      protein,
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

  resetQuantity() {
    if (this.foodTrackingQuantity === 1 && this.firstTimeChanging) {
      this.foodTrackingQuantityInput = '';
      this.firstTimeChanging = false;
    }
  }

  get ingredientIsFavourite() {
    return this.favourites?.some(e => parseInt(e.ingredient_id) === parseInt(this.ingredient.id));
  }

  get allergens() {
    return this.ingredient.allergens?.replace('en:', '');
  }

  get foodTrackingQuantity() {
    const qty = this.foodTrackingQuantityInput === '' || this.foodTrackingQuantityInput === null ? '0' : this.foodTrackingQuantityInput;
    return parseFloat(qty);
  }
}
