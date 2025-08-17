import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Storage } from '@ionic/storage';
import { ApiResponse } from '../models/api-response';
import { ApiService } from '../services/api.service';
import { AppService } from '../services/app.service';
import { UiService } from '../services/ui.service';
import { faHeart, faShoppingCart } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-track-recipe',
  templateUrl: './track-recipe.page.html',
  styleUrls: ['./track-recipe.page.scss'],
})
export class TrackRecipePage implements OnInit {
  faHeart = faHeart;
  faShoppingCart = faShoppingCart;

  recipe = {} as any;
  meal = {} as any;
  numberOfServings = 1;
  favourites: any[] = [];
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
    private storage: Storage,
  ) { }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.setMeal(params['meal']);
      this.setRecipe(params['recipeId']);
    });

    this.api.getFavouriteRecipes().then((res: any) => {
      this.favourites = res.data.data;
    });

    this.api.checkMembership().then(res => {
      const isMember = res?.data;
      if (!isMember) {
        const storageKey = `${new Date().getFullYear()}${new Date().getMonth()}${new Date().getDate()}r`;
        this.storage.get(storageKey).then((limit: any) => {
          if (!limit) {
            this.storage.set(storageKey, 1);
          } else {
            this.storage.set(storageKey, limit + 1);
          }
        });
      }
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

  setRecipe(recipeId: any) {
    this.api.getSingleRecipe(recipeId).then(res => {
      this.recipe = res?.data;
    });
  }

  setSelection(option) {
    this.meal = option;
    this.mealChoiceIsOpen = false;
    this.trackRecipe();
  }

  trackRecipe() {
    this.ui.showLoading('Tracking recipe...');
    const payload = {
      meal_type_id: this.meal.id,
      recipe_id: this.recipe?.id,
      servings: this.numberOfServings,
      date: this.appsService.date,
    };

    this.api.trackRecipe(payload).then((res: any) => {
      if (res.success) {
        this.ui.hideLoading();
        this.api.recordActivity('tracked-recipe');
        this.router.navigate(['/', 'food-diary'], { queryParams: { reload: true } });
      }
    });
  }

  addRecipeToCart() {
    this.ui.showLoading('Adding to Shopping List...');
    const payload = {
      recipe_id: this.recipe.id,
      servings: this.numberOfServings,
    };

    this.api.addRecipeToShoppingList(payload).then((res: any) => {
      if (res.success) {
        this.ui.hideLoading();
        this.api.recordActivity('added-recipe-ingredients-to-cart');
        this.ui.showToast('Recipe ingredients added to shopping list', 'success', [], 2000);
        this.appsService.loadShoppingListToStore();
      }
    });
  }

  addToFavourites() {
    this.ui.showLoading('Adding to Favourites...');
    const payload = {
      recipe_id: this.recipe.id,
    };
    this.recipe.is_user_favourite = true;

    this.api.addRecipeToFavourites(payload).then((res: any) => {
      if (res.success) {
        this.ui.hideLoading();
        this.api.recordActivity('added-recipe-to-favourites');
        this.ui.showToast('Recipe added to favourites', 'success', [], 2000);
      }
    });
  };

  get totalCalories() {
    return (parseFloat(this.recipe?.nutrients__calories) * this.numberOfServings).toFixed(0);
  }

  get recipeIsFavourite() {
    return this.favourites?.some(e => parseInt(e.id) === parseInt(this.recipe?.id));
  }
}
