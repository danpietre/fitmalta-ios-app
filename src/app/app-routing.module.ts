import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadChildren: () => import('./login/login.module').then(m => m.LoginPageModule)
  },
  {
    path: 'register',
    loadChildren: () => import('./register/register.module').then(m => m.RegisterPageModule)
  },
  {
    path: 'forgot-password',
    loadChildren: () => import('./forgot-password/forgot-password.module').then(m => m.ForgotPasswordPageModule)
  },
  {
    path: 'dashboard',
    loadChildren: () => import('./dashboard/dashboard.module').then( m => m.DashboardPageModule)
  },
  {
    path: 'recipe-details/:recipeId',
    loadChildren: () => import('./recipe-details/recipe-details.module').then( m => m.RecipeDetailsPageModule)
  },
  {
    path: 'track-weight',
    loadChildren: () => import('./track-weight/track-weight.module').then( m => m.TrackWeightPageModule)
  },
  {
    path: 'my-profile',
    loadChildren: () => import('./my-profile/my-profile.module').then( m => m.MyProfilePageModule)
  },
  {
    path: 'food-diary',
    loadChildren: () => import('./food-diary/food-diary.module').then( m => m.FoodDiaryPageModule)
  },
  {
    path: 'search-foods/:meal',
    loadChildren: () => import('./search-foods/search-foods.module').then( m => m.SearchFoodsPageModule)
  },
  {
    path: 'recipes',
    loadChildren: () => import('./recipes/recipes.module').then( m => m.RecipesPageModule)
  },
  {
    path: 'track-ingredient/:meal/:ingredientId',
    loadChildren: () => import('./track-ingredient/track-ingredient.module').then( m => m.TrackIngredientPageModule)
  },
  {
    path: 'track-recipe/:meal/:recipeId',
    loadChildren: () => import('./track-recipe/track-recipe.module').then( m => m.TrackRecipePageModule)
  },
  {
    path: 'start-mealplan',
    loadChildren: () => import('./start-mealplan/start-mealplan.module').then( m => m.StartMealplanPageModule)
  },
  {
    path: 'mealplan-details/:id',
    loadChildren: () => import('./mealplan-details/mealplan-details.module').then( m => m.MealplanDetailsPageModule)
  },
  {
    path: 'my-progress',
    loadChildren: () => import('./my-progress/my-progress.module').then( m => m.MyProgressPageModule)
  },
  {
    path: 'track-body-measurements',
    loadChildren: () => import('./track-body-measurements/track-body-measurements.module').then( m => m.TrackBodyMeasurementsPageModule)
  },
  {
    path: 'keto',
    loadChildren: () => import('./keto/keto.module').then( m => m.KetoPageModule)
  },
  {
    path: 'metabolic',
    loadChildren: () => import('./metabolic/metabolic.module').then( m => m.MetabolicPageModule)
  },
  {
    path: 'app-resources',
    loadChildren: () => import('./app-resources/app-resources.module').then( m => m.AppResourcesPageModule)
  },
  {
    path: 'shopping-list',
    loadChildren: () => import('./shopping-list/shopping-list.module').then( m => m.ShoppingListPageModule)
  },
  {
    path: 'exercise-diary',
    loadChildren: () => import('./exercise-diary/exercise-diary.module').then( m => m.ExerciseDiaryPageModule)
  },
  {
    path: 'track-exercise-activity',
    loadChildren: () => import('./track-exercise-activity/track-exercise-activity.module').then( m => m.TrackExerciseActivityPageModule)
  },
  {
    path: 'track-exercise-gym',
    loadChildren: () => import('./track-exercise-gym/track-exercise-gym.module').then( m => m.TrackExerciseGymPageModule)
  },
  {
    path: 'track-exercise-gym/:id',
    loadChildren: () => import('./track-exercise-gym-single/track-exercise-gym-single.module').then( m => m.TrackExerciseGymSinglePageModule)
  },
  {
    path: 'exercise-plans',
    loadChildren: () => import('./exercise-plans/exercise-plans.module').then( m => m.ExercisePlansPageModule)
  },
  {
    path: 'exercise-plans/:id',
    loadChildren: () => import('./exercise-plan/exercise-plan.module').then( m => m.ExercisePlanPageModule)
  },
  {
    path: 'gps-tracker',
    loadChildren: () => import('./gps-tracker/gps-tracker.module').then( m => m.GpsTrackerPageModule)
  },
  {
    path: 'upgrade',
    loadChildren: () => import('./upgrade/upgrade.module').then( m => m.UpgradePageModule)
  },
  {
    path: 'onboarding',
    loadChildren: () => import('./onboarding/onboarding.module').then( m => m.OnboardingPageModule)
  },
  {
    path: 'create-ingredient',
    loadChildren: () => import('./create-ingredient/create-ingredient.module').then( m => m.CreateIngredientPageModule)
  },
  {
    path: 'no-location-permission',
    loadChildren: () => import('./no-location-permission/no-location-permission.module').then( m => m.NoLocationPermissionPageModule)
  },
  {
    path: 'track-plate/:meal/:plateId',
    loadChildren: () => import('./track-plate/track-plate.module').then( m => m.TrackPlatePageModule)
  },
  {
    path: 'track-plate/:plateId',
    loadChildren: () => import('./track-plate/track-plate.module').then( m => m.TrackPlatePageModule)
  },
  {
    path: 'ai-coach-intro',
    loadChildren: () => import('./ai-coach-intro/ai-coach-intro.module').then( m => m.AiCoachIntroPageModule)
  },
  {
    path: 'choose-coach',
    loadChildren: () => import('./choose-coach/choose-coach.module').then( m => m.ChooseCoachPageModule)
  },
  {
    path: 'coach-home',
    loadChildren: () => import('./coach-home/coach-home.module').then( m => m.CoachHomePageModule)
  },
  {
    path: 'coach-workout-journey',
    loadChildren: () => import('./coach-workout-journey/coach-workout-journey.module').then( m => m.CoachWorkoutJourneyPageModule)
  },
  {
    path: 'body-composition',
    loadChildren: () => import('./body-composition/body-composition.module').then( m => m.BodyCompositionPageModule)
  },
  {
    path: 'nutriscore',
    loadChildren: () => import('./nutriscore/nutriscore.module').then( m => m.NutriscorePageModule)
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
