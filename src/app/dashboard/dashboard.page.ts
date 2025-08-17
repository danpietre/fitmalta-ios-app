import { ChangeDetectorRef, Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { IonicSlides, MenuController, ModalController, Platform } from '@ionic/angular';
import { UserService } from '../services/user.service';
import { ApiService } from '../services/api.service';
import { AppService } from '../services/app.service';
import { Router } from '@angular/router';
import { UiService } from '../services/ui.service';
import { Storage } from '@ionic/storage';
import * as moment from 'moment';
import { faCrown, faAngleUp, faAngleDown, faTimes, faCircle, faCamera } from '@fortawesome/free-solid-svg-icons';
import { Swiper } from 'swiper';
import { AuthenticationService } from '../services/authentication.service';
import { CameraDirection } from '@capacitor/camera';
import { PhotoService } from '../services/photo.service';
import {
  CapacitorHealthkit,
  OtherData,
  SampleNames,
} from '@perfood/capacitor-healthkit';
import {
  Purchases,
  LOG_LEVEL,
} from '@revenuecat/purchases-capacitor';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
})
export class DashboardPage implements OnInit {
  @ViewChild('swiper')
  swiperRef: ElementRef | undefined;
  swiper?: Swiper;

  swiperModules = [IonicSlides];
  conversions = {
    cmToInches: 0.393701,
    kgToLbs: 2.20462,
    mlToCups: 0.00422675,
  };

  faCrown = faCrown;
  faAngleUp = faAngleUp;
  faAngleDown = faAngleDown;
  faTimes = faTimes;
  faCircle = faCircle;
  faCamera = faCamera;

  weightUnit = 'kg';
  waterUnits = 'ml';
  gender = '';
  preferredUnits = 'metric';
  showUpgradeButton = false;
  userBmi = null;

  bodyComposition: any;

  chosenDate: any;
  todayDate: any;
  trackings: any;
  chartOptions: any;

  // weight widget data
  startingWeight = 0;
  currentWeight = 0;
  goalWeight = 0;
  bmiCategoryIndex = 0;
  bmiCategory = '';
  goalProgressPercentage = 0;
  loading = false;

  // nutrition metabolic data
  nutritionTitle = '';
  netCarbsMode = false;
  dashboardData: any = [];
  caloriesConsumed = 0;
  remainingCalories: any;
  remainingCaloriesPercentage: any;
  recommendedCalories: any;
  dietName: any;
  activeRecipeIndex = 0;

  widthClass: any;

  currentWeightRadius = 70;
  newWaterValue = 0;
  isWaterModalOpen = false;
  dashboardWeightData;
  current = 10;
  max = 20;

  // water
  water = {
    intake: 0,
    goal: 0,
    percentage: 0,
  };

  // exercise
  caloriesBurnt = 0;
  healthKitCaloriesBurnt = 0;

  // step count
  stepCount = 0;
  healthKitStepCount = 0;

  slideOpts = {
    initialSlide: 0,
    speed: 400,
    spaceBetween: 0,
  };

  // recipes
  recipes: any[] | undefined;
  currentSlide = 0;
  user: any;
  revenueCatAPIKey = 'appl_ZBoaJTKxoPqnRfPkobCVySFfcjB';

  constructor(
    private menuCtrl: MenuController,
    private ref: ChangeDetectorRef,
    private userService: UserService,
    public platform: Platform,
    private storage: Storage,
    private apiService: ApiService,
    private modalCtrl: ModalController,
    private appService: AppService,
    private router: Router,
    private ui: UiService,
    private authenticationService: AuthenticationService,
    private photoService: PhotoService,
  ) {
    platform.ready().then(async () => {
      this.apiService.checkMembership().then(async res => {
        if (res) {
          const isMember = res.data;
          if (!isMember) {
            try {
              this.user = this.userService.get();

              if (!this.user || !this.user.id) {
                console.error("User ID is missing. Cannot configure RevenueCat.");
                return;
              }

              await Purchases.setLogLevel({ level: LOG_LEVEL.DEBUG });

              await Purchases.configure({
                apiKey: this.revenueCatAPIKey,
                appUserID: this.user.id, // Ensure user ID is set
              });

              // Retrieve current customer info
              try {
                const customerInfo: any = await Purchases.getCustomerInfo();
                console.log("Current RevenueCat Customer Info:", customerInfo.customerInfo);

                // Check if user was previously anonymous
                if (customerInfo.customerInfo.originalAppUserId.startsWith("$RCAnonymousID")) {
                  console.log("User was previously anonymous, now logging in with real ID.");
                }

                const productIdentifier = customerInfo.customerInfo.entitlements.active['premium.fitmalta']?.productIdentifier;

                switch (productIdentifier) {
                  case 'com.fitmalta.app.premium.weekly':
                    this.user.membershipType = 'weekly';
                    break;
                  case 'com.fitmalta.app.premium1month':
                    this.user.membershipType = 'monthly';
                    break;
                  case 'com.fitmalta.app.premium3months':
                    this.user.membershipType = 'quarterly';
                    break;
                  case 'com.fitmalta.app.premium12months':
                    this.user.membershipType = 'yearly';
                    break;
                }

                this.user.revenuecatId = customerInfo.customerInfo.originalAppUserId;
                this.user.membershipExpires = customerInfo.customerInfo.latestExpirationDate;
                this.userService.set(this.user);
                this.userService.update(true);
                setTimeout(() => {
                  this.showHideUpgradeToPremium();
                }, 5000);
              } catch (error) {
                console.error("Error fetching customer info:", error?.message || JSON.stringify(error, null, 2));
              }

              // Set additional attributes (email, name, etc.)
              try {
                await Purchases.setAttributes({
                  email: this.user.email || "",
                  name: this.user.name || "",
                });
              } catch (error) {
                console.error("Error setting user attributes in RevenueCat:", error?.message || JSON.stringify(error, null, 2));
              }

              console.log("User attributes set successfully in RevenueCat.");
            } catch (error) {
              console.error("Error configuring RevenueCat:", error?.message || JSON.stringify(error, null, 2));
            }
          }
        }
      });
    });
  }

  ngOnInit() {
    this.chosenDate = moment().format('YYYY-MM-DD');
    this.loadDashboardData(this.chosenDate);
    this.getLatestRecipes();

    this.widthClass = this.appService.widthClass;

    switch (this.widthClass) {
      case 'large':
      case 'larger':
        this.currentWeightRadius = 50;
        break;
    }

    this.storage.get('user').then((res) => {
      this.gender = res.meta_data.gender;
    });

    this.loadProgress();
  }

  swiperSlideChanged(ev: any) {
    this.currentSlide = ev.target.swiper.activeIndex;
  }

  async ionViewWillEnter() {
    this.chosenDate = moment(this.appService.date).format('YYYY-MM-DD');
    this.menuCtrl.enable(true);
    this.loadProgress();
    this.storage.get('user').then((res) => {
      this.gender = res.meta_data.gender;
    });
    this.loadDashboardData(this.chosenDate, true);

    await this.getPermissions();
    setInterval(() => {
      this.getCaloriesBurnt();
      this.getStepCount();
    }, 10000);

    setTimeout(() => {
      this.showHideUpgradeToPremium();
    }, 5000);
  }

  dateChanged(event: any) {
    this.appService.date = moment(event.detail.value).format('YYYY-MM-DD');
    this.chosenDate = this.appService.date;
    this.loadDashboardData(this.appService.date, true);
  }

  openRecipeDetails(recipeId: any) {
    // Only for members
    this.userService.checkMembership('This feature is only available for premium users.').then((isMember) => {
      if (isMember) {
        this.router.navigate(['recipe-details', recipeId]);
      }
    });
  }

  handleRefresh(event) {
    this.loadDashboardData(this.chosenDate, false, true);
    event.target.complete();
  }

  loadDashboardData(date: string, force = false, hideLoading = false) {
    console.log(`Loading dashboard data for date: ${date}, force: ${force}, hideLoading: ${hideLoading}`);
    if (!hideLoading) {
      this.loading = true;
    }

    const getWeightData = new Promise((resolve) => {
      // if (this.appService.weightChanged || force) {
      this.userService.getDashboardWeight(date).then((data: any) => {
        this.userBmi = data.data.bmi_category;
        this.startingWeight = parseFloat(data.data.initial_weight);
        this.currentWeight = parseFloat(data.data.current_weight);
        this.goalWeight = parseFloat(data.data.goal_weight);
        this.bmiCategoryIndex = parseFloat(data.data.bmi_index);
        this.bmiCategory = data.data.bmi_category;
        this.goalProgressPercentage = parseFloat(data.data.progress_percentage) * 100;

        this.dashboardWeightData = {
          startingWeight: this.startingWeight,
          currentWeight: this.currentWeight,
          goalWeight: this.goalWeight,
          bmiCategoryIndex: this.bmiCategoryIndex,
          bmiCategory: this.bmiCategory,
          goalProgressPercentage: this.goalProgressPercentage,
        };

        this.appService.weightChanged = false;
        resolve(true);
      }).catch((error: any) => {
        this.authenticationService.logout();
      });
      // } else {
      //   this.startingWeight = this.appService.dashboardWeightData.startingWeight;
      //   this.currentWeight = this.appService.dashboardWeightData.currentWeight;
      //   this.goalWeight = this.appService.dashboardWeightData.goalWeight;
      //   this.bmiCategoryIndex = this.appService.dashboardWeightData.bmiCategoryIndex;
      //   this.bmiCategory = this.appService.dashboardWeightData.bmiCategory;
      //   this.goalProgressPercentage = this.appService.dashboardWeightData.goalProgressPercentage;
      // }
    });

    const getBodyCompositionData = new Promise((resolve) => {
      this.userService.reloadUserDetails().then(() => {
        this.storage.get('user').then((user) => {
          this.bodyComposition = JSON.parse(user.meta_data.body_json_composition);
          resolve(true);
        });
      });
    });

    const getFoodData = new Promise((resolve) => {
      this.userService.getDashboardNutrients(date).then((data: any) => {
        this.storage.get('user').then((user) => {
          const userDietName = user.meta_data.diet_name;
          this.dietName = userDietName?.toLowerCase();

          if (userDietName?.toLowerCase() === 'keto' || userDietName?.toLowerCase() === 'menopause') {
            this.nutritionTitle = `${userDietName === 'Menopause' ? 'Metabolic' : userDietName} Diet`;
            this.netCarbsMode = true;
          } else {
            this.netCarbsMode = false;
          }

          this.dashboardData.user = user;
          this.dashboardData.nutrient_totals = data.data[0];
          this.caloriesConsumed = data.data[0].calories;
          this.remainingCalories = user.recommended_intake.calories - this.caloriesConsumed;
          this.remainingCaloriesPercentage = this.caloriesConsumed / user.recommended_intake.calories;
          this.dashboardData.consumedCaloriesPercentage = (this.remainingCaloriesPercentage) * 100;
          this.recommendedCalories = user.recommended_intake.calories;

          resolve(true);
        });
      }).catch((error: any) => {
        this.authenticationService.logout();
      });
    });

    const getWaterData = this.getWaterData(date);

    let totalCaloriesBurnt = 0;

    const getExerciseData = new Promise((resolve) => {
      this.userService.getTodaysBurnedCalories(date).then((res: any) => {
        this.caloriesBurnt = res.data;
        resolve(true);
      }).catch((error: any) => {
        this.authenticationService.logout();
      });
    });

    Promise.all([
      getWeightData,
      getFoodData,
      getWaterData,
      getExerciseData,
      getBodyCompositionData,
    ]).then(() => {
      this.loading = false;
    });
  }

  setWeights() {
    const preferredUnits = 'metric';
    this.startingWeight = preferredUnits === 'metric' ? Math.round(this.dashboardData.user.meta_data.initial_weight) : Math.round(this.dashboardData.user.meta_data.initial_weight) * Math.round(this.conversions.kgToLbs);
    this.currentWeight = preferredUnits === 'metric' ? Math.round(this.dashboardData.user.weight) : Math.round(this.dashboardData.user.weight) * Math.round(this.conversions.kgToLbs);
    this.goalWeight = preferredUnits === 'metric' ? Math.round(this.dashboardData.user.meta_data.goal_weight) : Math.round(this.dashboardData.user.meta_data.goal_weight) * Math.round(this.conversions.kgToLbs);

    if (preferredUnits !== 'metric') {
      this.weightUnit = 'lbs';
    };
  }

  toggleNavigation() {
    this.menuCtrl.toggle();
  }

  async showWaterIntakeModal() {
    this.isWaterModalOpen = true;
  }

  submitWaterIntake() {
    this.appService.waterIntakeChanged = true;
    this.water.intake = this.newWaterValue + this.water.intake;
    this.water.percentage = this.water.intake / this.water.goal;
    this.ui.showLoading('Adding Water...');
    this.apiService.trackWater({
      date: this.appService.date,
      number_of_milliliters: this.preferredUnits === 'metric' ? this.newWaterValue : Math.round(this.newWaterValue / this.conversions.mlToCups),
    }).toPromise().then(() => {
      this.apiService.recordActivity('tracked-water');
      this.getWaterData(this.appService.date);
      this.isWaterModalOpen = false;
      this.newWaterValue = 0;
      this.ui.hideLoading();
    });
  }

  openGPS() {
    this.userService.checkMembership('GPS tracking is only available for premium users').then((isMember) => {
      if (isMember) {
        this.router.navigate(['gps-tracker']);
      }
    });
  }

  getWaterData(date: string) {
    return new Promise((resolve) => {
      // if (this.appService.waterIntakeChanged) {
      this.userService.getDashboardWater(date).then((data: any) => {
        this.storage.get('user').then((user) => {
          this.preferredUnits = 'metric';
          this.water.intake = this.preferredUnits === 'metric' ? (data.data.water_intake || 0) : Math.round(data.data.water_intake * this.conversions.mlToCups);
          this.water.goal = this.preferredUnits === 'metric' ? user.recommended_water_intake * 1000 : Math.round(user.recommended_water_intake * 1000 * this.conversions.mlToCups);
          this.water.percentage = this.water.intake / this.water.goal;

          if (this.preferredUnits !== 'metric') {
            this.waterUnits = 'cups';
          }

          this.appService.waterIntakeChanged = false;
          this.appService.dashboardWaterData = {
            goal: this.water.goal,
            intake: this.water.intake,
            percentage: this.water.percentage,
          };
        });
        resolve(true);
      });
    });
  };

  getLatestRecipes() {
    this.apiService.getLatestRecipes().then((res) => {
      if (!res) return;
      this.recipes = res.data.map(e => ({
        id: e.id,
        imageUrl: e.photo_url,
        name: e.name,
        caloriesPerServing: e.nutrients_per_serving[0].per_serving.toFixed(0),
      }));
    });
  }

  showHideUpgradeToPremium() {
    this.apiService.checkMembership().then(res => {
      if (!res) return;
      const isMember = res.data;
      this.showUpgradeButton = !isMember;
    });
  }

  openWeightTracking() {
    this.router.navigate(['track-weight']);
  }

  navigateToBodyComposition() {
    this.userService.checkMembership('Body Profile is only available for premium users').then((isMember) => {
      if (isMember) {
        this.router.navigate(['body-composition']);
      }
    });
  }

  // healthkit
  async getPermissions() {
    const readPermissions = ['calories', 'steps'];
    await CapacitorHealthkit.requestAuthorization({
      all: [],
      read: readPermissions,
      write: [],
    });
  }

  async getCaloriesBurnt() {
    const currentDate = new Date();
    const startDate = (new Date(currentDate.setHours(0, 0, 0, 0))).toISOString();
    const endDate = (new Date(currentDate.setHours(23, 59, 59, 999))).toISOString();

    const queryOptions = {
      sampleName: SampleNames.ACTIVE_ENERGY_BURNED,
      startDate,
      endDate,
      limit: 0,
    };

    const data = await CapacitorHealthkit.queryHKitSampleType<OtherData>(queryOptions);
    const value = data?.resultData.reduce((acc, curr) => acc + curr.value, 0) || 0;
    this.healthKitCaloriesBurnt = +value.toFixed();
  }

  async getStepCount() {
    const currentDate = new Date();
    const startDate = (new Date(currentDate.setHours(0, 0, 0, 0))).toISOString();
    const endDate = (new Date(currentDate.setHours(23, 59, 59, 999))).toISOString();

    const queryOptions = {
      sampleName: SampleNames.STEP_COUNT,
      startDate,
      endDate,
      limit: 0,
    };

    const data = await CapacitorHealthkit.queryHKitSampleType<OtherData>(queryOptions);
    const value = data?.resultData.reduce((acc, curr) => acc + curr.value, 0) || 0;
    this.healthKitStepCount = +value.toFixed();
  }

  loadProgress() {
    this.apiService.getProgress('weight').then(res => {
      if (!res) return;
      if (res.success) {
        this.trackings = res.data.map((e: { id: any; date: any; value: any; photo: any; }) => ({
          id: e.id,
          date: e.date,
          value: e.value,
          photo: e.photo,
        })).sort((a: { date: string | number | Date; }, b: { date: string | number | Date; }) => (new Date(a.date).getTime() - new Date(b.date).getTime()));
      }
    });
  }

  goToUpgrade() {
    this.ui.goToUpgrade();
  }


  stepUp() {
    this.newWaterValue = this.newWaterValue + this.step;
  }

  stepDown() {
    if (this.newWaterValue > 0) {
      this.newWaterValue = this.newWaterValue - this.step;
      if (this.newWaterValue < 0) {
        this.newWaterValue = 0;
      }
    }
  }

  swiperReady() {
    setTimeout(() => {
      this.swiper = this.swiperRef?.nativeElement.swiper;
      const elems = document.getElementsByClassName("swiper-button-next");
    }, 5000);
  }


  goNext() {
    this.swiper?.slideNext();
    let element: HTMLElement = document.getElementsByClassName('swiper-button-next')[0] as HTMLElement;
    element.click();
  }

  goPrev() {
    this.swiper?.slidePrev();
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
            cssClass: 'alert-button-cancel',
            handler: () => {
              this.ui.hideLoading();
            }
          },
          {
            text: 'Take Photo',
            cssClass: 'alert-button-confirm',
            handler: () => {
              this.ui.showLoading('- Taking Photo - Please wait...');
              this.photoService.takePhoto(1024, CameraDirection.Rear).then(photo => {
                this.ui.hideLoading();
                this.ui.showLoading('- Analyzing Plate - Please wait, this may take a while...');
                this.apiService.recordActivity('scanned-plate');
                this.apiService.newPlate({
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
            }
          }
        ]);
      }
    });
  }


  get currentRecipeId() {
    return this.recipes ? this.recipes[this.currentSlide].id : '';
  }

  get currentRecipeName() {
    return this.recipes ? this.recipes[this.currentSlide].name : '';
  }

  get nutritionColor() {
    return this.dietName === 'keto' ? 'FDCE8E' : 'A5C3FF';
  }

  get step() {
    return this.preferredUnits === 'metric' ? 100 : 1;
  }

  get newWaterValueUnits() {
    return this.preferredUnits === 'metric' ? 'ml' : 'cup(s)';
  }

  get glassMeasurement() {
    return this.preferredUnits === 'metric' ? '250 ml' : '1 cup';
  }

  get bottleMeasurement() {
    return this.preferredUnits === 'metric' ? '500 ml' : '2 cups';
  }

}
