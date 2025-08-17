import { Component, OnInit } from '@angular/core';
import { ModalController, Platform } from '@ionic/angular';
import { ApiService } from '../services/api.service';
import { Router } from '@angular/router';
import { UserService } from '../services/user.service';
import { UiService } from '../services/ui.service';
import { Storage } from '@ionic/storage';
import { faTimes, faCheck } from '@fortawesome/free-solid-svg-icons';
import { Device } from '@capacitor/device';
import { Glassfy, GlassfyOffering, GlassfySku, GlassfyTransaction } from 'capacitor-plugin-glassfy';
import {
  Purchases,
  PurchasesOfferings, // Types for TypeScript
  PURCHASES_ERROR_CODE,
  LOG_LEVEL,
} from '@revenuecat/purchases-capacitor';
import { FacebookConversionsService } from '../facebook-conversion.service';

@Component({
  selector: 'app-upgrade',
  templateUrl: './upgrade.page.html',
  styleUrls: ['./upgrade.page.scss'],
})
export class UpgradePage implements OnInit {
  offerings: GlassfyOffering[] = [];
  faTimes = faTimes;
  faCheck = faCheck;

  features = [
    { title: 'Log Food', free: true, },
    { title: 'Barcode Food Scan', description: 'Includes ability to scan most Maltese Products.', free: false, premium: true, terms: '3 scans per day' },
    { title: 'Track Water', free: true, },
    { title: 'Track Weight', free: true, },
    { title: 'Track Measurements', free: true, },
    { title: 'Picture Progress', free: true, },
    { title: 'Log Exercises', free: true, },
    { title: 'Food Search', free: true, },
    { title: 'Shopping List', free: true, },
    { title: 'Advanced Food Search', free: false, },
    { title: 'Detox Diet', free: false, },
    { title: 'Low-Carb Diet', free: false, },
    { title: 'Healthy-Heart Diet', free: false, },
    { title: 'Gluten-Free Diet', free: false, },
    { title: 'Vegetarian Diet', free: false, },
    { title: 'Paleo Diet', free: false, },
    { title: 'Muscle-Gain Diet', free: false, },
    { title: 'Keto Calculator', free: false, },
    { title: 'Metabolic Calculator', free: false, },
    { title: 'Track Gym Exercises', free: false, },
    { title: 'Six Personal Training Programs', free: false, },
    { title: 'GPS Training', free: false, },
  ];

  expandSelector = false;

  isMember = false;
  user: any;

  WEEKLYPACKAGE: any;
  QUARTERLYPACKAGE: any;
  YEARLYPACKAGE: any;
  MONTHLYPACKAGE: any;

  months = {
    'com.fitmalta.app.premium1month': 1,
    'com.fitmalta.app.premium12months': 12,
    'com.fitmalta.app.lifetime': 9999,
    'com.fitmalta.app.premium1week': 0.25,
    'com.fitmalta.app.premium.3months': 3,
  };

  constructor(
    private modalCtrl: ModalController,
    public platform: Platform,
    private apiService: ApiService,
    private storage: Storage,
    private router: Router,
    private userService: UserService,
    private uiService: UiService,
    private fbService: FacebookConversionsService,
  ) {
    platform.ready().then(async () => {
      try {
        this.user = this.userService.get();

        if (!this.user || !this.user.id) {
          console.error("User ID is missing. Cannot configure RevenueCat.");
          return;
        }

        await Purchases.setLogLevel({ level: LOG_LEVEL.DEBUG });

        await Purchases.configure({
          apiKey: "appl_ZBoaJTKxoPqnRfPkobCVySFfcjB",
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

        // Fetch available offerings
        try {
          const offerings = await Purchases.getOfferings();
          console.log("RevenueCat Offerings:", offerings);

          if (offerings.current !== null && offerings.current.availablePackages.length !== 0) {
            this.WEEKLYPACKAGE = offerings.current.availablePackages.find(e => e.identifier === '$rc_weekly');
            this.QUARTERLYPACKAGE = offerings.current.availablePackages.find(e => e.identifier === '$rc_three_month');
            this.YEARLYPACKAGE = offerings.current.availablePackages.find(e => e.identifier === '$rc_annual');
            this.MONTHLYPACKAGE = offerings.current.availablePackages.find(e => e.identifier === '$rc_monthly');
          }
        } catch (error) {
          console.error("Error fetching offerings:", error?.message || JSON.stringify(error, null, 2));
        }
      } catch (error) {
        console.error("Error configuring RevenueCat:", error?.message || JSON.stringify(error, null, 2));
      }
    });
  }

  /**
   * The function is called when the component is initialized. It adds an event listener to the main
   * container of the page. When the user scrolls down to a certain point, the event listener is
   * triggered and the expandSelector variable is set to true
   */
  ngOnInit() {
    // this.initGlassfy();
  }

  // async initGlassfy() {
  //   try {
  //     await Glassfy.initialize({
  //       apiKey: 'aef06abd2d684487a416b14aefcc8332',
  //       watcherMode: false,
  //     });

  //     const offerings = await Glassfy.offerings();
  //     this.offerings = offerings.all;
  //   } catch (e) {
  //     alert(e)
  //   }
  // }

  // async purchase(sku: GlassfySku) {
  //   this.uiService.showLoading('Upgrading your account...');

  //   const transaction = await Glassfy.purchaseSku({ sku });
  //   this.uiService.hideLoading();

  //   if (((transaction).receiptValidated)) {
  //     this.handleSuccessfulPurchase(transaction, sku);
  //   } else {
  //     this.uiService.showToast('An error occurred while upgrading your account', 'danger', null, 2000);
  //   }
  // }

  async handleSuccessfulPurchase(packageToBuy) {
    switch (packageToBuy.identifier) {
      case '$rc_weekly':
        this.upgradeUser(packageToBuy.product.identifier, 7)
        break;
      case '$rc_yearly':
        this.upgradeUser(packageToBuy.product.identifier, 365)
        break;
      case '$rc_three_month':
        this.upgradeUser(packageToBuy.product.identifier, 90)
        break;
    }
  }


  async upgradeUser(productId, days) {
    const info = await Device.getInfo();
    this.uiService.hideLoading();
    this.uiService.showLoading('Upgrading FitMalta Membership...');
    this.apiService.upgradeMembership({ days, platform: info.platform, productId }).then((res) => {
      // try {
      //   this.storage.get('user').then((userData: any) => {
      //     this.fbService.sendEvent('Purchase', userData);
      //   });
      // } catch (error) {
      //   alert(`Error sending Facebook event: ${error}`);
      // }

      this.uiService.showLoading('Calculating Body Profile...');
      this.apiService.calculateBodyComposition().then(() => {
        this.uiService.hideLoading();
        this.apiService.getLoggedInUserInfo().then(user => {
          this.storage.set('user', user.data).then(() => {
            this.uiService.hideLoading();
            this.router.navigate(['dashboard']);
          });
        });
      }).catch((err) => {
        this.uiService.hideLoading();
        this.uiService.showToast('An error occurred while calculating your Body Profile', 'danger', null, 2000);
      });
    }).catch((err) => {
      this.uiService.showToast('An error occurred while upgrading your account', 'danger', null, 2000);
      alert(JSON.stringify(err));
    });
  }

  async purchasePackage(packageToBuy) {
    try {
      const purchaseResult = await Purchases.purchasePackage({ aPackage: packageToBuy });
      if (typeof purchaseResult.customerInfo.entitlements.active['premium.fitmalta'] !== "undefined") {
        this.handleSuccessfulPurchase(packageToBuy);
      }
    } catch (error: any) {
      if (error.code === PURCHASES_ERROR_CODE.PURCHASE_CANCELLED_ERROR) {
        alert("Purchase cancelled");
      } else {
        // Error making purchase
        // alert("Error making purchase");
      }
    }
  }

  async restore() {
    const permissions = await Glassfy.restorePurchases();
  }

  returnValue(value) {
    this.modalCtrl.dismiss(value);
  }

  closeSelector() {
    this.router.navigate(['dashboard']);
  }

  private saveProductToUser(productId) {
    this.uiService.hideLoading();
    this.uiService.showToast('Your account was upgraded successfully', 'success', null, 2000);
    this.user = this.userService.get();
    this.user.membershipProduct = productId;
    this.userService.set(this.user);
    this.userService.update();
    this.router.navigate(['dashboard']);
    this.closeSelector();
  }

  // get skus() {
  //   if (this.offerings.length > 0) {
  //     return this.offerings[0].skus;
  //   }

  //   return [];
  // }
}
