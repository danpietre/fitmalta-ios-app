import { Component, OnInit, ViewChild } from '@angular/core';
import { Storage } from '@ionic/storage';
import * as moment from 'moment';
import { UiService } from '../services/ui.service';
import { AlertController, IonModal, ModalController } from '@ionic/angular';
import { ApiService } from '../services/api.service';
import { AppService } from '../services/app.service';
import { AuthenticationService } from '../services/authentication.service';
import { faTimes } from '@fortawesome/free-solid-svg-icons';
import { Router } from '@angular/router';
import { UserService } from '../services/user.service';
@Component({
  selector: 'app-my-profile',
  templateUrl: './my-profile.page.html',
  styleUrls: ['./my-profile.page.scss'],
})
export class MyProfilePage implements OnInit {
  faTimes = faTimes;
  @ViewChild(IonModal) modal: IonModal | undefined;
  tabs = [
    'profile',
    'exercise',
    'daily',
    'body',
  ];
  presentingElement: Element | null | undefined;
  selectedTab = this.tabs[0];

  dateOfBirth: any;
  name: any;
  height!: number;
  weight!: number;
  goal!: number;
  user!: { meta_data: { height: number; goal_weight: number; }; weight: number; };

  goalSelectionOpen = false;
  genderSelectionOpen = false;
  dailyActivityModalOpen = false;
  bodyTypeSelectionOpen = false;

  selectedDailyActivityExplanationOption = null;
  selectedDailyActivityExplanationText = null;
  selectedDailyActivityExplanationDescription = null;
  showCancelSubscription = false;
  heightUnit = 'cm';
  weightUnit = 'kg';

  conversions = {
    cmToInches: 0.393701,
    kgToLbs: 2.20462,
  };

  sex = { value: '', text: 'Sex' };
  isPregnant = false;
  isLactating = false;
  dietGoal = { value: '', text: 'Diet Goal' };
  preferredUnits = { value: '', text: 'Preferred Units' };
  bodyType = { value: '', text: 'Choose Body Type' };

  maxDate = moment().add(-18, 'years').format('YYYY-MM-DD');

  physicalActivityOptions = [
    { text: 'Light to None', value: 1.2 },
    { text: 'Light 1/3 times', value: 1.375 },
    { text: 'Moderate 3/5 times', value: 1.55 },
    { text: 'Hard 6/7 times', value: 1.725 },
    { text: 'Intense', value: 1.9 },
  ];

  bodyTypeSelections = [
    { value: 'bodytype-slim', text: 'Slim' },
    { value: 'bodytype-normal', text: 'Normal' },
    { value: 'bodytype-stocky', text: 'Stocky' },
  ];

  unitSelections = [
    { value: 'metric', text: 'Metric' },
    { value: 'imperial', text: 'Imperial' },
  ];

  genderSelections = [
    { value: 'male', text: 'Male' },
    { value: 'female', text: 'Female' },
  ];

  dietGoalSelections = [
    { value: 'weightloss', text: 'Weight Loss' },
    { value: 'eatbalanced', text: 'Eat Balanced' },
    { value: 'gainmuscle', text: 'Gain Muscle' },
  ];

  selectedPhysicalActivityOption = { text: 'Light to None', value: 1.2 };

  dailyActivityOptions = [{
    text: 'Sitting',
    value: 1,
    description: 'I don’t move around as much as I’d like. I’m at my desk most of the day with maybe some walking around.'
  }, {
    text: 'On my feet',
    value: 2,
    description: 'I spend much of the day on my feet working, doing things like heavy cleaning or waiting tables.'
  }, {
    text: 'On the move',
    value: 3,
    description: 'I have a physically active job and am active most of the time.'
  },
  ];

  selectedDailyActivityOption = {
    text: 'Sitting',
    value: 1,
    description: 'I don’t move around as much as I’d like. I’m at my desk most of the day with maybe some walking around.'
  };

  preSelectedDailyActivityOption = {
    text: 'Sitting',
    value: 1,
    description: 'I don’t move around as much as I’d like. I’m at my desk most of the day with maybe some walking around.'
  };

  selectedFatStorage = 1;

  constructor(
    private ui: UiService,
    private storage: Storage,
    private modalCtrl: ModalController,
    private api: ApiService,
    private appService: AppService,
    private authenticationService: AuthenticationService,
    private router: Router,
    private alertController: AlertController,
    private userService: UserService,
  ) { }

  ngOnInit() {
    this.presentingElement = document.querySelector('.ion-page');
    this.getUserInfo();
  }

  getUserInfo() {
    this.storage.get('user').then((user) => {
      if (!!user && !! user.meta_data) {
        this.user = user;
        this.name = user.name;
        this.dateOfBirth = user.meta_data.date_of_birth;
  
        this.dietGoal = this.dietGoalSelections.find(e => e.value === user.meta_data.diet_goal) || { value: 'weightloss', text: 'Weight Loss' };
        this.sex = this.genderSelections.find(e => e.value === user.meta_data.gender) || { value: 'sex', text: 'Sex' };
        this.preferredUnits = this.unitSelections.find(e => e.value === user.meta_data.preferred_units) || { value: 'metric', text: 'Metric' };
        this.bodyType = this.bodyTypeSelections.find(e => e.value === user.meta_data.body_type) || { value: 'bodytype-normal', text: 'Normal' };
  
        this.selectedPhysicalActivityOption = this.physicalActivityOptions.find(e => e.value === user.meta_data.exercise_level) || { text: 'Light to None', value: 1.2 };
        this.selectedDailyActivityOption = this.dailyActivityOptions.find(e => e.value === user.meta_data.activity_level) || {
          text: 'Sitting',
          value: 1,
          description: 'I don’t move around as much as I’d like. I’m at my desk most of the day with maybe some walking around.'
        };
        this.selectedFatStorage = user.meta_data.body_fat_distribution;
  
        this.isLactating = user.meta_data.isLactating;
        this.isPregnant = user.meta_data.isPregnant;
  
        this.setWeightsAndHeight();
  
        this.userService.checkMembership('GPS tracking is only available for premium users').then((isMember) => {
          if (isMember) {
            this.showCancelSubscription = true;
          }
        });
      }
    });
  }

  setWeightsAndHeight() {
    this.height = this.preferredUnits.value === 'metric' ? Math.round(this.user.meta_data.height) : Math.round(this.user.meta_data.height * this.conversions.cmToInches);
    this.weight = this.preferredUnits.value === 'metric' ? Math.round(this.user.weight) : Math.round(this.user.weight * this.conversions.kgToLbs);
    this.goal = this.preferredUnits.value === 'metric' ? Math.round(this.user.meta_data.goal_weight) : Math.round(this.user.meta_data.goal_weight * this.conversions.kgToLbs);

    if (this.preferredUnits.value !== 'metric') {
      this.heightUnit = 'in';
      this.weightUnit = 'lbs';
    } else {
      this.heightUnit = 'cm';
      this.weightUnit = 'kg';
    }
  }

  update() {
    const user = {
      profile: {
        activity_level: this.selectedDailyActivityOption.value,
        body_fat_distribution: this.selectedFatStorage,
        body_type: this.bodyType.value,
        date_of_birth: this.dateOfBirth,
        diet_goal: this.dietGoal.value,
        exercise_level: this.selectedPhysicalActivityOption.value,
        gender: this.sex.value,
        goal_weight: this.preferredUnits.value === 'metric' ? Math.round(this.goal) : Math.round(this.goal / this.conversions.kgToLbs),
        height: this.preferredUnits.value === 'metric' ? Math.round(this.height) : Math.round(this.height / this.conversions.cmToInches),
        is_lactating: this.isLactating,
        is_pregnant: this.isPregnant,
        name: this.name,
        preferred_units: this.preferredUnits.value,
      }
    };

    this.ui.showLoading('Updating Profile');
    this.api.updateProfileDetails(user).subscribe((data) => {
      this.api.getLoggedInUserInfo().then((u: { data: any; }) => {
        this.storage.set('user', u.data);
        this.router.navigate(['dashboard']);
      });
      this.ui.hideLoading();
      this.ui.showToast('Profile details updated', 'success', [], 2000);
      this.appService.weightChanged = true;
    });
  }

  deleteAccount() {
    this.ui.showConfirm(
      'Delete your profile',
      'All data relating to your account will be lost. Are you sure you want to delete your profile?',
      [
        {
          text: 'Yes',
          cssClass: 'secondary',
          handler: () => {
            this.api.deleteAccount().then(() => {
              this.ui.showToast('Your account has been deleted.', 'success', [], 2000);
              this.authenticationService.logout();
            });
          },
        },
        {
          text: 'No',
          cssClass: 'primary',
          handler: () => {},
        },
      ]);
  }

  async cancelSubscription() {
    switch (this.user.meta_data['membership_handler']) {
      case "stripe":
        this.ui.showConfirm(
          'Cancel Subscription',
          'Are you sure you want to delete your subscription?',
          [
            {
              text: 'Yes',
              cssClass: 'primary',
              handler: () => {
                this.api.cancelStripeMembership().then(() => {
                  this.ui.showToast('Your membership has been cancelled.', 'success', [], 2000);
                  this.authenticationService.logout();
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
        return;

      case "ios":
        const alert = await this.alertController.create({
          header: 'Cancel Subscription',
          message: 'Your subscription can be cancelled using the Apple App Store.',
          buttons: ['OK'],
        });
        await alert.present();
        return;
      case "android":
        const alertAndroid = await this.alertController.create({
          header: 'Cancel Subscription',
          message: 'Your subscription can be cancelled using the Android Play Store.',
          buttons: ['OK'],
        });
        await alertAndroid.present();
        return;
    }
  }

  closeModal() {
    this.modal?.dismiss(null, 'cancel');
  }

  showDailyActivityExplanation(option: any) {
    this.selectedDailyActivityExplanationText = option.text;
    this.selectedDailyActivityExplanationDescription = option.description;
    this.preSelectedDailyActivityOption = option;
    this.dailyActivityModalOpen = true;
  }

  confirmDailyActivity() {
    this.selectedDailyActivityOption = this.preSelectedDailyActivityOption;
    this.dailyActivityModalOpen = false;
  }
}
