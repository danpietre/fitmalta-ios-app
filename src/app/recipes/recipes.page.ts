import { Component, OnInit } from '@angular/core';
import { faTimes, faChevronDown, faSearch, faBarcode, faCamera } from '@fortawesome/free-solid-svg-icons';
import { Subject } from 'rxjs';
import { UiService } from '../services/ui.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../services/api.service';
import { UserService } from '../services/user.service';
import { AlertController } from '@ionic/angular';
import { PhotoService } from '../services/photo.service';
import { debounceTime, distinctUntilChanged, map } from 'rxjs/operators';
import { Storage } from '@ionic/storage-angular';
import MiniSearch from 'minisearch';

interface Ingredient {
  id: number;
  name: string;
}

@Component({
  selector: 'app-recipes',
  templateUrl: './recipes.page.html',
  styleUrls: ['./recipes.page.scss'],
})
export class RecipesPage implements OnInit {
  barcodeSupported = false;
  faTimes = faTimes;
  faChevronDown = faChevronDown;
  faSearch = faSearch;
  faBarcode = faBarcode;
  faCamera = faCamera;

  selectedTab = 'ingredients';

  showIngredientCategorySelection = false;
  showRecipesCategorySelection = false;
  showRestaurantCategorySelection = false;

  ingredientsSearchResults = [] as Ingredient[];
  recipesSearchResults = [] as any[];
  restaurantIngredientsSearchResults = [] as any[];

  public ingredientsSearchTerm!: string;
  ingredientsSearchTermUpdate = new Subject<string>();
  nextPageUrl = null;
  recipesSearchTerm = '';
  restaurantSearchTerm = '';
  favouriteIngredients: any;
  favouriteRecipes: any;
  favourites: any;
  allRecipes: any[] = [];

  currentPage = 0;
  currentRestaurantPage = 0;
  lastPage!: number;

  tabs = [
    { text: 'Ingredients', value: 'ingredients' },
    { text: 'Recipes', value: 'recipes' },
    { text: 'Favourites', value: 'favourites' },
    { text: 'Restaurants', value: 'restaurants' },
    // { text: 'Recent', value: 'recent' },
  ];

  ingredientCategories = [
    { text: 'All Foods', value: 0 },
    { text: 'Highly Alkaline', value: 16 },
    { text: 'Moderate Alkaline', value: 17 },
    { text: 'Low Alkaline', value: 18 },
    { text: 'Very Low Alkaline', value: 19 },
    { text: 'High Protein', value: 24 },
    { text: 'High in Fiber', value: 28 },
    { text: 'High in Calcium', value: 29 },
    { text: 'High in Vitamin B 12', value: 30 },
    { text: 'High in Vitamin D', value: 31 },
    { text: 'High in Magnesium', value: 32 },
    { text: 'High in Potassium', value: 33 },
    { text: 'High in Zinc', value: 34 },
    { text: 'Keto Food', value: 35 },
    { text: 'Low FODMAP foods', value: 37 },
    { text: 'Anti Oxidant Foods', value: 100 },
    { text: 'Low / Medium GI', value: 101 },
    { text: 'Metabolic Foods', value: 38 }
  ];

  recipeCategories = [] as any[];

  selectedIngredientCategory = { text: 'All Foods', value: 0 };
  selectedRecipeCategory = { text: 'All Recipes', value: 0 };
  selectedRestaurantCategory = 'Select Restaurant';
  searchTimeout = null;
  restaurantCategories = [
    'Burger King', 'Cinnabon', 'Costa Coffee', 'Domino\'s', 'General', 'KFC',
    'McDonald\'s', 'Ocean Basket', 'Pizza Hut', 'Starbucks', 'Subway', 'TGI Friday\'s',
    'Taco Bell', 'Wendy\'s'
  ];

  constructor(
    private ui: UiService,
    private storage: Storage,
    private route: ActivatedRoute,
    private api: ApiService,
    private router: Router,
    private userService: UserService,
    private alertController: AlertController,
    private photoService: PhotoService,
  ) {
  }

  ngOnInit() {
    this.loadRecipeCategoriesFromStore();
    this.api.recordActivity('visited-recipes-page');
  }

  ionViewWillEnter() {
    this.loadFavourites();
  }

  openIngredientCategorySelection() {
    this.showIngredientCategorySelection = true;
  }

  splitStringIntoChunks(str, n) {
    // Initialize an array to hold the substrings
    let chunks = [];

    // Loop through the string, incrementing by `n` each time
    for (let i = 0; i < str.length; i += n) {
      // Slice the string from the current position to the current position + n
      chunks.push(str.slice(i, i + n));
    }

    // Return the array of substrings
    return chunks;
  }

  openRecipesCategorySelection() {
    this.showRecipesCategorySelection = true;
  }


  clearSearch() {
    this.recipesSearchTerm = '';
    this.recipesSearchResults = [];

    this.currentPage = 0;
    this.lastPage = 0;
  }


  loadFavourites() {
    this.api.getFavouriteRecipes().then((result: any) => {
      this.storage.get('recipes').then(res => {
        this.allRecipes = res.map((e: { id: any; name: any; photo_url: any; nutrients_per_serving: any[]; }) => ({ id: e.id, name: e.name, photo: e.photo_url, caloriesPerServing: e.nutrients_per_serving.find((nps: { name: string; }) => nps.name === 'Calories').per_serving }));

        this.favouriteRecipes = result.data.data.map((e: { id: string; }) => this.allRecipes.find((r: { id: string; }) => parseInt(r.id) === parseInt(e.id)));
      });
    });
  }

  loadRecipeCategoriesFromStore() {
    this.storage.get('recipe_categories').then(res => {
      this.recipeCategories = [
        { text: 'All Recipes', value: 0 },
        ...res.map((e: { name: any; id: any; }) => ({ text: e.name, value: e.id }))
      ];
    });
  }

  searchRecipes(force = false) {
    this.showRecipesCategorySelection = false;
    if (this.recipesSearchTerm.length < 4 && !force) {
      this.recipesSearchResults = [];
      return;
    }

    if (this.selectedRecipeCategory.value === 0) {
      this.storage.get('recipes').then(res => {
        const allRecipes = res.map((e: { id: any; name: any; photo_url: any; nutrients_per_serving: any[]; }) => ({ id: e.id, name: e.name, photo: e.photo_url, caloriesPerServing: e.nutrients_per_serving.find((nps: { name: string; }) => nps.name === 'Calories').per_serving }));

        const miniSearch = new MiniSearch({
          fields: ['name'], // fields to index for full-text search
          storeFields: ['name', 'id', 'photo', 'caloriesPerServing'], // fields to return with search results
          searchOptions: {
            fuzzy: 0.2
          }
        });

        miniSearch.addAll(allRecipes);

        const results = miniSearch.search(this.recipesSearchTerm.toLowerCase());

        this.recipesSearchResults = results;
      });
    } else {
      this.storage.get('recipe_categories_index').then(res => {
        const recipeIDs = res.filter((e: { recipe_category_id: number; }) => e.recipe_category_id === this.selectedRecipeCategory.value).map((e: { recipe_id: any; }) => e.recipe_id);
        this.storage.get('recipes').then(recipesRes => {
          const allRecipes = recipesRes.map((e: { id: any; name: any; photo_url: any; nutrients_per_serving: any[]; }) => ({ id: e.id, name: e.name, photo: e.photo_url, caloriesPerServing: e.nutrients_per_serving?.find((nps: { name: string; }) => nps.name === 'Calories').per_serving }));

          let results = allRecipes
            .filter((e: { id: any; }) => recipeIDs.includes(e.id))
            .filter((e: { name: string; }) => e.name.toLowerCase().includes(this.recipesSearchTerm?.toLowerCase()))
            .sort((a: { name: string | any[]; }, b: { name: string | any[]; }) => a.name.length - b.name.length)
            .sort((a: { name: string; }, b: { name: string; }) => a.name.toLowerCase().indexOf(this.recipesSearchTerm) - b.name.toLowerCase().indexOf(this.recipesSearchTerm))
            .sort((a: { id: string; }, b: { id: string; }) => parseInt(b.id) - parseInt(a.id));

          if (this.recipesSearchTerm) {
            const miniSearch = new MiniSearch({
              fields: ['name'], // fields to index for full-text search
              storeFields: ['name', 'id', 'photo', 'caloriesPerServing'], // fields to return with search results
              searchOptions: {
                fuzzy: 0.2
              }
            });

            miniSearch.addAll(allRecipes);

            results = miniSearch.search(this.recipesSearchTerm.toLowerCase());
          }

          this.recipesSearchResults = results;
        });
      });
    }
  }

  openRecipe(recipeId: any) {
    this.api.checkMembership().then(res => {
      const isMember = res?.data;
      if (!isMember) {
        const storageKey = `${new Date().getFullYear()}${new Date().getMonth()}${new Date().getDate()}r`;
        this.storage.get(storageKey).then((limit: any) => {
          if (limit >= 1) {
            this.userService.checkMembership('You have reached the maximum number of recipe searches for today. To get more searches please upgrade your account.').then(() => {
            });
          } else {
            this.router.navigate(['/track-recipe', 'none', recipeId]);
          }
        });
      } else {
        this.router.navigate(['/track-recipe', 'none', recipeId]);
      }
    });
  }

  handleRecipeCategory(option) {
    this.showRecipesCategorySelection = false;
    this.userService.checkMembership('Recipe categories are only available for premium users').then((isMember) => {
      if (isMember) {
        this.selectedRecipeCategory = option || this.selectedRecipeCategory;
        this.searchRecipes(true);
      }
    });
  }
}
