import { Component } from '@angular/core';
import { AlertController, MenuController, ModalController, Platform } from '@ionic/angular';
import { AuthenticationService } from './services/authentication.service';
import { Router } from '@angular/router';
import { UserService } from './services/user.service';
import { ApiService } from './services/api.service';
import { AppService } from './services/app.service';
import { UiService } from './services/ui.service';
import { Network } from '@capacitor/network';
import { Storage } from '@ionic/storage';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { register } from 'swiper/element/bundle';
import { Barcode, BarcodeScanner } from '@capacitor-mlkit/barcode-scanning';
import { BackgroundGeolocation, BackgroundGeolocationConfig, BackgroundGeolocationEvents, BackgroundGeolocationResponse } from '@awesome-cordova-plugins/background-geolocation/ngx';
import { OneSignal } from '@awesome-cordova-plugins/onesignal/ngx';
// import * as Sentry from "@sentry/browser";

register();

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {
  barcodeSupported = false;

  constructor(
    private storage: Storage,
    private platform: Platform,
    private authenticationService: AuthenticationService,
    private router: Router,
    private userService: UserService,
    private menuCtrl: MenuController,
    private api: ApiService,
    private appService: AppService,
    private alertController: AlertController,
    private ui: UiService,
    private modalCtrl: ModalController,
    private backgroundGeolocation: BackgroundGeolocation,
    private oneSignal: OneSignal,
  ) {
    this.initializeApp();
  }

  // component vars
  widthClass = "small";
  connectedToNetwork = true;
  forceLoad = false;

  // icons
  faArrowLeft = faArrowLeft;

  async ngOnInit() {
    await this.storage.create();
    this.widthClass = "small";

    this.listenToNetwork();
    BarcodeScanner.isSupported().then((result) => {
      this.barcodeSupported = result.supported;
    });
  }

  setupPush() {
    setTimeout(() => {
      // I recommend to put these into your environment.ts
      this.oneSignal.startInit('be60ccdd-52be-425b-8ee2-9ac8710fe408', '288283417321');
      this.oneSignal.inFocusDisplaying(this.oneSignal.OSInFocusDisplayOption.InAppAlert);

      // Notifcation was received in general
      this.oneSignal.handleNotificationReceived().subscribe(data => {
        const msg = data.payload.body;
        const title = data.payload.title;
        const additionalData = data.payload.additionalData;
        this.showAlert(title, msg, additionalData.task);
      });

      // Notification was really clicked/opened
      this.oneSignal.handleNotificationOpened().subscribe(async data => {
        // Just a note that the data is a different place here!
        const additionalData = data.notification.payload.additionalData;
        const title = data.notification.payload.title;
        const msg = data.notification.payload.body;

        const alert = await this.alertController.create({
          header: title || 'Notification',
          subHeader: msg || '',
          message: additionalData?.message || '',
          buttons: [
            {
              text: 'Close',
              role: 'cancel'
            }
          ]
        });

        await alert.present();


        this.showAlert('Notification opened', 'You already read this before', additionalData.task);
      });

      this.oneSignal.endInit();

      this.oneSignal.getIds().then(identity => {
        const user = this.userService.user;
        if (user.email) {
          const onesignal_id = user.onesignalId ? user.onesignalId.split(',') : [];

          if (!onesignal_id.some(e => e === identity.userId)) {
            onesignal_id.push(identity.userId);

            this.userService.user.onesignalId = onesignal_id.toString();
            this.api.updateOneSignal(onesignal_id.toString()).then(res => {
            }).catch(error => {
            });
            this.alertController.create({
              message: 'Done'
            });
          }
        }
      }).catch(error => {
      });
    }, 5000);
  }

  async showAlert(title, msg, task) {
    const alert = await this.alertController.create({
      header: title,
      subHeader: msg,
      buttons: [
        {
          text: `Action: ${task}`,
          handler: () => {
            // E.g: Navigate to a specific screen
          }
        }
      ]
    });
    alert.present();
  }

  /**
   * This function listens to changes in network status and updates a boolean variable accordingly.
   */
  listenToNetwork() {
    Network.addListener('networkStatusChange', status => {
      this.connectedToNetwork = status.connected;
    });
  }

  initializeApp() {
    this.platform.ready().then(() => {
      // Set Mobile Accessibility
      this.authenticationService.authenticationState.subscribe(state => {
        if (state) {
          this.storage.get('user').then((user) => {
            if (user) {
              try {
                this.userService.init(user).then(() => {

                  if (this.platform.is('cordova')) {
                    this.setupPush();
                  }

                  const route = user.meta_data.first_time_user === true ? ['onboarding'] : ['dashboard'];
                  this.api.recordActivity('app-opened');
                  this.router.navigate(route);

                  // Sentry.setContext("user", user);
                });
                this.appService.loadShoppingListToStore();
                this.loadLatestCacheVersion().then(() => {
                  // this.loadIngredientsToStore();
                  this.loadRecipesToStore();
                  this.loadExercisesToStore();
                  this.loadExercisePlansToStore();
                });

                this.api.checkMembership().then(res => {
                  if (res) {
                    const isMember = res.data;
                    if (!isMember) {
                      this.api.updateProfileDetails({ profile: { recommended_intake_calculation: 'standard' } }).subscribe(data => {
                        this.api.getLoggedInUserInfo().then((usr: { data: any; }) => {
                          if (usr) {
                            this.appService.foodChanged = true;
                            this.storage.set('user', usr.data);
                          }
                        });
                      });
                    }
                    else {
                      if (!user.meta_data?.first_time_user) {
                        if (!user.meta_data.body_json_composition || !user.meta_data.body_json_composition.length) {
                          this.api.getLoggedInUserInfo().then((usr: { data: any; }) => {
                            if (usr && usr.data && usr.data.meta_data && !usr.data.meta_data.body_json_composition) {
                              this.ui.showLoading('Calculating Body Profile');
                              this.api.calculateBodyComposition().then(() => {
                                this.ui.hideLoading();
                              }).catch((err) => {
                                this.ui.hideLoading();
                                this.ui.showToast('An error occurred while calculating your Body Profile', 'danger', null, 2000);
                              });
                            }
                          });
                        }
                      }
                    }
                  }
                });
              } catch (error) {
                this.router.navigate(['login']);
              }

            }
          });
        } else {
          this.router.navigate(['login']);
        }
      });
    });
  }

  // setMobileAccessibility() {
  //   this.mobileAccessibility.getTextZoom().then((res) => {
  //     switch (this.platform.width()) {
  //       case 463:
  //         this.appService.widthClass = 'small';
  //         break;
  //       case 393:
  //         this.appService.widthClass = 'default';
  //         break;
  //       case 353:
  //         this.appService.widthClass = 'large';
  //         break;
  //       case 320:
  //         this.appService.widthClass = 'larger';
  //         break;
  //     };
  //   });
  //   this.mobileAccessibility.usePreferredTextZoom(false);
  // }



  closeMenu() {
    this.menuCtrl.close();
  }

  loadLatestCacheVersion() {
    return new Promise((resolve) => {
      this.storage.get('cache_version').then((res) => {
        this.api.getSetting('cache_version').then((cv) => {
          if (cv && res !== cv.data) {
            this.forceLoad = true;
            this.storage.set('cache_version', cv.data);
          }
          resolve(true);
        });
      });
    });
  }

  loadRecipesToStore() {
    this.storage.get('recipes').then((res) => {
      if (!res || this.forceLoad) {
        this.api.getAllRecipes().then((response) => {
          if (response) {
            this.storage.set('recipes', response.data);
          }
        });


        this.api.getRecipeCategories().then((response) => {
          if (response) {
            this.storage.set('recipe_categories', response.data);
          }
        });

        this.api.getRecipesCategoriesIndex().then((response) => {
          if (response) {
            this.storage.set('recipe_categories_index', response.data);
          }
        });
      }
    });
  }

  loadExercisesToStore() {
    this.storage.get('exercise_sections').then((res) => {
      if (!res || this.forceLoad) {
        this.api.getGymExercisesSections().then((response) => {
          if (response) {
            this.storage.set('exercise_sections', response.data);
          }
        });

        this.api.getGymExercises().then((response) => {
          if (response) {
            this.storage.set('all_exercises', response.data);
          }
        });
      }
    });
  }

  loadExercisePlansToStore() {
    this.storage.get('exercise_plans').then((plans) => {
      if (!plans || this.forceLoad) {
        this.api.getExercisePlans().then((response) => {
          if (response) {
            this.storage.set('exercise_plans', response.data);
          }
        });
      }
    });
  }

  logout() {
    this.authenticationService.logout();
    this.closeMenu();
  }

  navigateToShopping() {
    this.userService.checkMembership('Shopping features are only available for premium users').then((isMember) => {
      if (isMember) {
        this.router.navigate(['shopping-list']);
      }
      this.closeMenu();
    });
  }

  navigateToNutriscore() {
    this.userService.checkMembership('Nutriscore is only available for premium users').then((isMember) => {
      if (isMember) {
        this.router.navigate(['nutriscore']);
      }
      this.closeMenu();
    });
  }

  navigateToBodyComposition() {
    this.userService.checkMembership('Body Profile is only available for premium users').then((isMember) => {
      if (isMember) {
        this.router.navigate(['body-composition']);
      }
      this.closeMenu();
    });
  }

  openBarcodeScanner() {
    this.userService.checkMembership('Barcode scanning is only available for premium users').then((isMember) => {
      if (isMember) {
        this.scanBarcode();
      }
    });
  }

  async scanBarcode(): Promise<void> {
    this.closeMenu();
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


  handleIngredient(ingredient, create: boolean) {
    this.closeMenu();
    if (!create) {
      this.router.navigate(['/track-ingredient', 'none', ingredient.id]);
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
                  meal: 'none',
                }
              });
            },
          },
          {
            text: 'No',
            cssClass: 'secondary',
            handler: () => { },
          },
        ]);
    }
  }
}
