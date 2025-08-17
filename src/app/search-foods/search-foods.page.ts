import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Storage } from '@ionic/storage';
import { UiService } from '../services/ui.service';
import { ApiService } from '../services/api.service';
import MiniSearch from 'minisearch';
import { UserService } from '../services/user.service';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, map } from 'rxjs/operators';
import { faTimes, faChevronDown, faSearch, faBarcode, faCamera } from '@fortawesome/free-solid-svg-icons';
import { BarcodeScanner } from '@capacitor-mlkit/barcode-scanning';
import { AlertController } from '@ionic/angular';
import { PhotoService } from '../services/photo.service';
import { CameraDirection } from '@capacitor/camera';

interface Ingredient {
  id: number;
  name: string;
}

@Component({
  selector: 'app-search-foods',
  templateUrl: './search-foods.page.html',
  styleUrls: ['./search-foods.page.scss'],
})

export class SearchFoodsPage implements OnInit {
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
  debug = '';
  meal = '';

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
    this.ingredientsSearchTermUpdate.pipe(
      debounceTime(400),
      distinctUntilChanged())
      .subscribe(value => {
        this.searchIngredientByIngredientName();
      });
  }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.meal = params['meal'];
    });
    this.loadRecipeCategoriesFromStore();
    BarcodeScanner.isSupported().then((result) => {
      this.barcodeSupported = result.supported;
    });
  }

  ionViewWillEnter() {
    this.loadFavourites();
  }

  openIngredientCategorySelection() {
    this.userService.checkMembership('Ingredient categories are only available for premium users').then((isMember) => {
      if (isMember) {
        this.showIngredientCategorySelection = true;
      }
    });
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

  openAIRecognition() {
    this.userService.checkMembership('This feature is only available for premium users.').then((isMember) => {
      if (isMember) {
        this.ui.showConfirm('Take a Photo', 'Take a clear photo of your plate. Placing a fork or spoon next to it for size comparison will help our AI give more accurate results.', [
          {
            text: 'Cancel',
            handler: () => {
            },
            cssClass: 'secondary',
          },
          {
            text: 'Take Photo',
            cssClass: 'primary',
            handler: () => {
              this.ui.showLoading('Taking photo...');
              this.photoService.takePhoto(1024, CameraDirection.Rear).then(photo => {
                this.ui.hideLoading();
                this.ui.showLoading('- Analyzing Plate - Please wait, this may take a while...');
                this.api.newPlate({
                  photo: this.splitStringIntoChunks(photo, 300),
                }).then(plateRes => {
                  if (!plateRes.success) {
                    switch (plateRes.message) {
                      default:
                        this.ui.showToast("Error: " + plateRes.message, 'danger', null, 5000);
                        break;
                    }
                  } else {
                    setTimeout(() => {
                      this.api.recordActivity('scanned-plate');
                      const plateId = plateRes.data.id;
                      this.router.navigate(['track-plate', plateId])
                      this.ui.hideLoading();
                    }, 2500);
                  }
                }).catch(error => {
                  this.ui.showToast("Error: " + error.message, 'danger', null, 5000);
                });
              }).catch(error => {
                this.ui.hideLoading();
                this.ui.showToast("Error: " + error.message, 'danger', null, 5000);
              });
            },
          }
        ]);
      }
    });
  }

  searchCategoryIngredients(option: { text: string; value: number; }) {
    this.showIngredientCategorySelection = false;
    this.userService.checkMembership('Ingredient categories are only available for premium users').then((isMember) => {
      if (isMember) {
        this.api.recordActivity('searched-ingredient-category');
        this.selectedIngredientCategory = option;
        this.ingredientsSearchResults = [];
        this.searchIngredientByIngredientName();
      }
    });
  }

  openRecipesCategorySelection() {
    this.userService.checkMembership('Recipe categories are only available for premium users').then((isMember) => {
      if (isMember) { this.showRecipesCategorySelection = true; }
    });
  }

  openRestaurantCategories() {
    this.showRestaurantCategorySelection = true;
  }

  setRestaurantCategory(option: string) {
    this.showRestaurantCategorySelection = false;
    this.clearSearch();
    this.userService.checkMembership('You have reached the maximum number of recipe searches for today. To get more searches please upgrade your account.').then((isMember) => {
      if (isMember) {
        this.api.recordActivity('searched-restaurant-category');
        this.selectedRestaurantCategory = option;
        this.searchIngredientsByRestaurant();
      }
    });
  }

  clearSearch() {
    this.restaurantSearchTerm = '';
    this.ingredientsSearchTerm = '';
    this.recipesSearchTerm = '';

    this.recipesSearchResults = [];
    this.restaurantIngredientsSearchResults = [];
    this.ingredientsSearchResults = [];

    this.currentPage = 0;
    this.currentRestaurantPage = 0;
    this.lastPage = 0;
  }

  searchIngredientsByRestaurant() {
    const onLastPage = this.currentRestaurantPage === this.lastPage;
    const nextPage = onLastPage ? 1 : this.currentRestaurantPage + 1;

    if ((this.restaurantSearchTerm && this.restaurantSearchTerm.length > 0) || this.selectedRestaurantCategory) {
      if (this.selectedRestaurantCategory) {
        this.api.recordSearchQuery(this.restaurantSearchTerm);
        this.api.searchRestaurantIngredientByName(this.restaurantSearchTerm, nextPage, this.selectedRestaurantCategory).then(res => {
          this.currentRestaurantPage = res?.data.current_page;


          if (this.currentRestaurantPage === 1 && !onLastPage) {
            this.restaurantIngredientsSearchResults = res?.data.data;
          } else {
            this.restaurantIngredientsSearchResults = [
              ...this.restaurantIngredientsSearchResults as Ingredient[],
              ...res?.data.data as Ingredient[],
            ];
          }
          this.lastPage = res?.data.last_page;
        });
      } else {
        this.api.recordSearchQuery(this.restaurantSearchTerm);
        this.api.searchIngredientByIngredientName(this.restaurantSearchTerm, nextPage).then(res => {
          this.currentRestaurantPage = res?.data.current_page;

          if (this.currentRestaurantPage === 1 && !onLastPage) {
            this.restaurantIngredientsSearchResults = res?.data.data;
          } else {
            this.restaurantIngredientsSearchResults = [
              ...this.restaurantIngredientsSearchResults,
              ...res?.data.data,
            ];
          }
          this.lastPage = res?.data.last_page;
        });
      }
    } else {
      this.currentRestaurantPage = 0;
      this.lastPage = 0;
      this.restaurantIngredientsSearchResults = [];
    }
  }

  loadFavourites() {
    this.api.getFavouriteIngredients().then((res: any) => {
      this.favouriteIngredients = res?.data;
    });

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

  searchIngredientByIngredientName() {
    const onLastPage = this.currentPage === this.lastPage;
    const nextPage = onLastPage ? 1 : this.currentPage + 1;

    if ((this.ingredientsSearchTerm && this.ingredientsSearchTerm.length > 0) || this.selectedIngredientCategory.value) {
      if (this.selectedIngredientCategory.value) {
        this.api.recordSearchQuery(this.ingredientsSearchTerm);
        this.api.searchIngredientByIngredientNameInCategory(this.ingredientsSearchTerm, nextPage, this.selectedIngredientCategory.value).then(res => {
          this.currentPage = res?.data.current_page;

          if (this.currentPage === 1 && !onLastPage) {
            this.ingredientsSearchResults = res?.data.data;
          } else {
            this.ingredientsSearchResults = [
              ...this.ingredientsSearchResults as Ingredient[],
              ...res?.data.data as Ingredient[],
            ];
          }
          this.lastPage = res?.data.last_page;
        });
      } else {
        this.api.recordSearchQuery(this.ingredientsSearchTerm);
        this.api.searchIngredientByIngredientName(this.ingredientsSearchTerm, nextPage).then(res => {
          this.currentPage = res?.data.current_page;

          if (this.currentPage === 1 && !onLastPage) {
            this.ingredientsSearchResults = res?.data.data;
          } else {
            this.ingredientsSearchResults = [
              ...this.ingredientsSearchResults,
              ...res?.data.data,
            ];
          }
          this.lastPage = res?.data.last_page;
        });
      }
    } else {
      this.currentPage = 0;
      this.lastPage = 0;
      this.ingredientsSearchResults = [];
    }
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

  openRecipe(meal: any, recipeId: any) {
    this.api.checkMembership().then(res => {
      const isMember = res?.data;
      if (!isMember) {
        const storageKey = `${new Date().getFullYear()}${new Date().getMonth()}${new Date().getDate()}r`;
        this.storage.get(storageKey).then((limit: any) => {
          if (limit >= 1) {
            this.userService.checkMembership('You have reached the maximum number of recipe searches for today. To get more searches please upgrade your account.').then(() => {
            });
          } else {
            this.router.navigate(['/track-recipe', meal, recipeId]);
          }
        });
      } else {
        this.router.navigate(['/track-recipe', meal, recipeId]);
      }
    });
  }

  openBarcodeScanner() {
    this.userService.checkMembership('Barcode scanning is only available for premium users').then((isMember) => {
      if (isMember) {
        this.scanBarcode();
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

  async scanBarcode(): Promise<void> {
    const granted = await this.requestPermissions();
    if (!granted) {
      this.presentAlert();
      return;
    }

    const { barcodes } = await BarcodeScanner.scan();
    const barcode = barcodes[0].displayValue;
    this.ui.showLoading('Searching ingredient...');
    this.api.searchIngredientByBarcode(barcode).then((barcodeRes) => {
      const create = (barcodeRes?.data === null);
      this.ui.hideLoading();
      this.handleIngredient(create ? { barcode } : barcodeRes?.data, create);
    });
  }

  async requestPermissions(): Promise<boolean> {
    const { camera } = await BarcodeScanner.requestPermissions();
    return camera === 'granted' || camera === 'limited';
  }

  async presentAlert(): Promise<void> {
    const alert = await this.alertController.create({
      header: 'Permission denied',
      message: 'Please grant camera permission to use the barcode scanner.',
      buttons: ['OK'],
    });
    await alert.present();
  }


  handleIngredient(ingredient: { id: any; }, create: boolean) {
    if (!create) {
      this.router.navigate(['/track-ingredient', this.meal, ingredient.id]);
    } else {
      this.ui.showConfirm(
        'Unable to find ingredient',
        'We couldn\'t find this ingredient. Would you like to create it manually?',
        [
          {
            text: 'Yes',
            cssClass: 'primary',
            handler: () => {
              this.router.navigate(['/create-ingredient'], {
                state: {
                  ingredient,
                  meal: this.meal,
                }
              });
            },
          },
          {
            text: 'No',
            handler: () => {
            },
            cssClass: "",
          }
        ]);
    }
  }
}


// get favouriteRecipes() {
//   const favourites = [];

//   this.favourites?.filter(e => e.recipe_id).forEach(recipe => {
//     if (favourites.filter(e => e.id === recipe.recipe_id).length === 0) {
//       const rec = this.allRecipes.find(e => e.id === recipe.recipe_id);

//       if (rec) {
//         favourites.push(rec);
//       }
//     }
//   });

//   return favourites;
// }