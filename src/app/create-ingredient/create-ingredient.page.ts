import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../services/api.service';
import { UiService } from '../services/ui.service';

@Component({
  selector: 'app-create-ingredient',
  templateUrl: './create-ingredient.page.html',
  styleUrls: ['./create-ingredient.page.scss'],
})
export class CreateIngredientPage implements OnInit {
  ingredient;
  ingredientNutrients = [];
  meal;

  foodLabels = [];
  nutrients = [];
  servingDescriptions = [
    'gram(s)',
    'ml',
    'oz',
    'slice(s)',
    'pack(s)',
    'serving(s)',
  ];

  constructor(
    private ui: UiService,
    private api: ApiService,
    private router: Router,
  ) { }

  ngOnInit() {
    this.ingredient = history.state.ingredient || {};
    this.meal = history.state.meal || '';

    this.api.getFoodLabels().then(res => {
      this.foodLabels = res.data.map((e) => ({id: e.id, name: e.name}));
    });

    this.api.getNutrients().then(res => {
      const showingNutrients = [
        'nutrients__calories',
        'nutrients__energy_kj',
        'nutrients__protein',
        'nutrients__total_fat',
        'nutrients__saturated_fat',
        'nutrients__dietary_fibres',
        'nutrients__salt',
        'nutrients__carbohydrates_available'
      ];

      this.nutrients = res.data.filter(e => showingNutrients.includes(e.ingredient_column));

      this.nutrients.forEach(e => {
        this.ingredientNutrients[e.ingredient_column] = 0;
      });
    });
  }

  saveIngredient() {
    const payload: any = {
      new_ingredient: this.ingredient.name,
      barcode: this.ingredient.barcode,
      manufacturer: this.ingredient.manufacturer,
      packaging_description: this.ingredient.packaging_description,
      packaging_quantity: this.ingredient.packaging_quantity,
      new_ingredient_food_labels: this.ingredient.food_labels,
      serving_description: this.ingredient.serving_description,
      serving_quantity: this.ingredient.serving_quantity,
    };

    payload.nutrients = [];

    for (const [key, value] of Object.entries(this.ingredientNutrients)) {
      payload.nutrients.push({key, value});
    }

    if (!payload.new_ingredient) {
      this.ui.showToast('Ingredient Name is required', 'danger', null, 2000);
      return false;
    }

    if (!payload.serving_description) {
      this.ui.showToast('Serving Description is required', 'danger', null, 2000);
      return false;
    }

    this.ui.showLoading('Creating ingredient');

    this.api.createIngredient(payload).then(res => {
      if (res) {
        this.ui.hideLoading();
        this.ui.showToast('Ingredient added', 'primary', null, 5000);
        this.router.navigate(['/track-ingredient', this.meal, res.data.id]);
      }
    });
    return true;
  }

}
