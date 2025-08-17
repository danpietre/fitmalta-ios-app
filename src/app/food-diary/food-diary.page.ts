
import { Component, OnInit } from '@angular/core';
import { MenuController } from '@ionic/angular';
import { AppService } from '../services/app.service';
import * as moment from 'moment';
import { Storage } from '@ionic/storage';
import { ApiService } from '../services/api.service';
import { UiService } from '../services/ui.service';
import { UserService } from '../services/user.service';
import { faTimes, faCartShopping, faFlag, } from '@fortawesome/free-solid-svg-icons';

interface Meal {
  id: string;
  name: string;
  foods: Food[];
}

interface Food {
  id: any;
  name: any;
  servingSize: any;
  servingDescription: any;
  caloriesPerServing: any;
  trackingId: any;
  isRecipe: boolean;
}

@Component({
  selector: 'app-food-diary',
  templateUrl: './food-diary.page.html',
  styleUrls: ['./food-diary.page.scss'],
})
export class FoodDiaryPage implements OnInit {
  faTimes = faTimes;
  faCartShopping = faCartShopping;
  faFlag = faFlag;

  chosenDate!: string;
  caloriesGoal: any;
  todayFood!: any[];
  netCarbsMode!: boolean;
  userDietName = '';
  nutritionTitle!: string;
  dashboardData: any = [];
  caloriesConsumed!: number;
  remainingCaloriesPercentage!: number;
  recommendedCalories: any;
  remainingCalories!: number;
  loading = true;
  widthClass!: string;
  currentWeightRadius = 60;

  meals: Meal[] = [
    { id: 'breakfast', name: 'Breakfast', foods: [] },
    { id: 'morning_snack', name: 'Morning Snack', foods: [] },
    { id: 'lunch', name: 'Lunch', foods: [] },
    { id: 'afternoon_snack', name: 'Afternoon Snack', foods: [] },
    { id: 'dinner', name: 'Dinner', foods: [] },
  ];

  constructor(
    private menuCtrl: MenuController,
    private appService: AppService,
    private storage: Storage,
    private api: ApiService,
    private ui: UiService,
    private userService: UserService,
  ) { }

  ngOnInit() {
    this.widthClass = this.appService.widthClass;
    switch (this.widthClass) {
      case 'large':
      case 'larger':
        this.currentWeightRadius = 50;
        break;
    }
  }

  ionViewDidEnter() {
    this.appService.date = moment().format('YYYY-MM-DD');
    this.loadData();
  }

  loadData() {
    try {
      const defaultFoodDiaryDate = moment().format('YYYY-MM-DD');
      this.chosenDate = this.appService.date ? moment(this.appService.date).format('YYYY-MM-DD') : defaultFoodDiaryDate;
      this.userService.getDashboardNutrients(this.chosenDate).then((data: any) => {
        this.storage.get('user').then((user) => {
          this.caloriesGoal = user.recommended_intake.calories;
          const userDietName = user.meta_data.diet_name || 'standard';
          this.userDietName = userDietName === 'Menopause' ? 'Metabolic' : userDietName?.toLowerCase();


          if (userDietName?.toLowerCase() === 'keto' || userDietName?.toLowerCase() === 'menopause') {
            this.nutritionTitle = `${userDietName === 'Menopause' ? 'Metabolic' : userDietName} Diary`;
            this.netCarbsMode = true;
          } else {
            this.nutritionTitle = "Food Diary";
            this.netCarbsMode = false;
          }

          this.dashboardData.user = user;
          this.dashboardData.nutrient_totals = data.data[0];
          this.caloriesConsumed = data.data[0].calories;
          this.remainingCalories = user.recommended_intake.calories - this.caloriesConsumed;
          this.remainingCaloriesPercentage = this.caloriesConsumed / user.recommended_intake.calories;
          this.dashboardData.consumedCaloriesPercentage = (this.remainingCaloriesPercentage) * 100;
          this.recommendedCalories = user.recommended_intake.calories;
        });

        this.loading = false;
      });

      this.api.getFoodforDate(this.chosenDate).subscribe((res) => {
        this.todayFood = res.data;

        this.meals.forEach(e => {
          e.foods = [] as Food[]; // Specify the type as 'Food[]' for the 'foods' property
        });

        interface Food {
          id: any;
          name: any;
          servingSize: any;
          servingDescription: any;
          caloriesPerServing: any;
          trackingId: any;
          isRecipe: boolean;
          isPlate: boolean;
        }

        this.todayFood.forEach((food) => {
          const meal = this.meals.find((e) => e.id === food.meal_name);
          if (meal) {
            const { recipe, ingredient, servings, ingredient_measurement, nutrients, id, plate } = food;
            let name = ingredient?.html_name;
            if (recipe) name = recipe.name;
            if (plate) name = plate.name;

            const newFood: Food = {
              id: recipe ? recipe.id : ingredient.id,
              name,
              servingSize: servings,
              servingDescription: JSON.parse(ingredient_measurement).measurement_name,
              caloriesPerServing: nutrients.calories.toFixed(0),
              trackingId: id,
              isRecipe: !!recipe,
              isPlate: !!plate,
            };
            meal.foods.push(newFood);
          }
        });
      });
      this.loading = false;
    } catch (error) {
      debugger;
      console.error('Error loading data:', error);
      this.ui.hideLoading();
      this.ui.showToast('Error loading data', 'danger', [], 2000);
      this.loading = false;
    }
  }

  toggleNavigation() {
    this.menuCtrl.toggle();
  }

  dateChanged() {
    this.appService.date = this.chosenDate;
    this.loadData();
  }

  addFoodToCart(ingredientId: any, name: any, quantity: any, unit: any) {
    this.userService.checkMembership('Shopping features are only available for premium users').then((isMember) => {
      if (isMember) {
        this.api.addFoodToShoppingList({
          ingredient_id: ingredientId,
          quantity,
          unit,
        }).then((res: any) => {
          if (res.success) {
            this.api.recordActivity('added-diary-food-item-to-cart');
            this.ui.hideLoading();
            this.ui.showToast(`${name} added to shopping list`, 'success', [], 2000);
            this.appService.loadShoppingListToStore();
          }
        });
      }
    });
  }

  addDayToShoppingList() {
    this.userService.checkMembership('Shopping features are only available for premium users').then((isMember) => {
      if (isMember) {
        this.ui.showLoading('Adding day items to shopping list');
        this.api.addDayToShoppingList(this.chosenDate).then(() => {
          this.ui.hideLoading();
          this.api.recordActivity('added-all-diary-food-items-to-cart');
          this.ui.showToast('Items added to shopping list', 'success', [], 2000);
          this.appService.loadShoppingListToStore();
        });
      }
    });
  }

  removeFood(id: any, name: any, meal: string) {
    this.api.deleteFoodTracking(id).then((res) => {
      const foods = this.meals?.find(e => e.id === meal)?.foods;
      const foodIndex = foods?.findIndex(e => e.trackingId === id);
      if (foods && foodIndex) {
        foods.splice(foodIndex, 1);
      }

      this.todayFood.splice(this.todayFood.findIndex((e: { id: any; }) => e.id === id), 1);

      this.ui.hideLoading();
      this.ui.showToast(`${name} removed`, 'success', [], 2000);

      this.loadData();
    });
  }

  get consumedCalories() {
    let calories = 0;

    this.todayFood?.forEach((food: { nutrients: { calories: number; }; }) => {
      calories = calories + food.nutrients.calories;
    });

    return parseInt(calories.toFixed(0));
  }

  switchToStandard() {
    this.ui.showLoading('Switching to Basic');
    this.api.clearDiary(moment(this.chosenDate).format('YYYY-MM-DD')).then(() => {
      this.api.updateProfileDetails({ profile: { recommended_intake_calculation: 'standard' } }).subscribe(data => {
        this.api.getLoggedInUserInfo().then((user: { data: any; }) => {
          this.appService.foodChanged = true;
          this.storage.set('user', user.data).then(() => {
            this.ui.hideLoading();
            this.ui.showToast('Profile updated', 'success', [], 2000);
            this.api.recordActivity('switched-to-standard-diet');
            this.loadData();
          });
        });
      });
    });
  }

  get nutritionColor() {
    return this.userDietName === 'keto' ? 'FDCE8E' : 'A5C3FF';
  }
}
