import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../services/api.service';
import { AppService } from '../services/app.service';
import { UiService } from '../services/ui.service';
import { Recipe } from '../models/recipe';
import { faHeart, faShoppingCart } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-recipe-details',
  templateUrl: './recipe-details.page.html',
  styleUrls: ['./recipe-details.page.scss'],
})


export class RecipeDetailsPage implements OnInit {
  recipe: Recipe | undefined
  numberOfServings = 1;
  faHeart = faHeart;
  faShoppingCart = faShoppingCart;

  constructor(
    private route: ActivatedRoute,
    private api: ApiService,
    private ui: UiService,
    private appService: AppService,
  ) { }

  ngOnInit() {
    this.api.recordActivity('viewed-recipe');
    this.route.params.subscribe((params: { [x: string]: any; }) => {
      this.setRecipe(params['recipeId']);
    });
  }


  setRecipe(recipeId: any) {
    this.api.getSingleRecipe(recipeId).then((res) => {
      if (!res) return;
      this.recipe = res.data;
    });
  }

  addRecipeToCart() {
    if (!this.recipe) return;
    this.ui.showLoading('Adding to Shopping List...');
    const payload = {
      recipe_id: this.recipe.id,
      servings: this.numberOfServings,
    };

    this.api.addRecipeToShoppingList(payload).then((res: any) => {
      if (res.success) {
        this.ui.hideLoading();
        this.ui.showToast('Recipe ingredients added to shopping list', 'success', [], 2000);
        this.appService.loadShoppingListToStore();
      }
    });
  }

  addToFavourites() {
    this.ui.showLoading('Adding to Favourites...');
    const payload = {
      recipe_id: this.recipe?.id,
    };

    this.api.addRecipeToFavourites(payload).then((res: any) => {
      if (res.success) {
        this.ui.hideLoading();
        this.ui.showToast('Recipe added to favourites', 'success', [], 2000);
      }
    });
  };

  get totalCalories() {
    if (!this.recipe) return 0;
    return (parseFloat(this.recipe.nutrients__calories) * this.numberOfServings).toFixed(0);
  }
}
