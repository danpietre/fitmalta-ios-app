import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { IonContent, IonicSlides, ModalController } from '@ionic/angular';

import { UiService } from '../services/ui.service';
import * as moment from 'moment';
import { ApiService } from '../services/api.service';
import { Storage } from '@ionic/storage';
import { Router } from '@angular/router';
import { faTimes, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { FacebookConversionsService } from '../facebook-conversion.service';
import { AppService } from '../services/app.service';

@Component({
  selector: 'app-onboarding',
  templateUrl: './onboarding.page.html',
  styleUrls: ['./onboarding.page.scss'],
})
export class OnboardingPage implements OnInit {
  faTimes = faTimes;
  faArrowRight = faArrowRight;
  @ViewChild(IonContent, { static: true }) content: IonContent;
  goalSelectionOpen = false;
  genderSelectionOpen = false;
  dailyActivityModalOpen = false;
  bodyTypeSelectionOpen = false;
  showTermsAndConditions = false;

  selectedDailyActivityExplanationOption = null;
  selectedDailyActivityExplanationText = null;
  selectedDailyActivityExplanationDescription = null;
  showingStep = 1;

  slideOpts = {
    initialSlide: 0,
    speed: 400
  };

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
  maxDate = moment().add(-18, 'years').format('YYYY-MM-DD');

  preferredUnitsText = 'Preferred Units';
  currentSlide = 0;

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

  preSelectedDailyActivityOption = {
    text: 'Sitting',
    value: 1,
    description: 'I don’t move around as much as I’d like. I’m at my desk most of the day with maybe some walking around.'
  };

  // Slide 1 info
  dateOfBirth;
  name;
  height;
  weight;
  goal;
  sex = { value: null, text: 'Sex' };
  isPregnant = false;
  isLactating = false;
  dietGoal = { value: null, text: 'Diet Goal' };
  preferredUnits = { value: null, text: 'Preferred Units' };

  // Slide 2 info
  selectedPhysicalActivityOption = null;

  // Slide 3 info
  selectedDailyActivityOption = null;

  // Slide 4 info
  selectedFatStorage = null;
  bodyType = { value: null, text: 'Choose Body Type' };
  agreeWithTermsAndConditions = false;
  subscribeToNewsletter = false;

  constructor(
    private modalCtrl: ModalController,
    private ui: UiService,
    private api: ApiService,
    private storage: Storage,
    private router: Router,
    private fbService: FacebookConversionsService,
    private appService: AppService,
  ) { }

  ngOnInit() {
    this.api.getLoggedInUserInfo().then(user => {
      this.storage.set('user', user.data);
    });
  }


  ionViewDidEnter() {
  }


  // Methods

  async openDietGoalsSelection() {
    await this.ui.showSimpleSelect([
      { value: 'weightloss', text: 'Weight Loss' },
      { value: 'eatbalanced', text: 'Eat Balanced' },
      { value: 'gainmuscle', text: 'Gain Muscle' },
    ]).then(res => this.dietGoal = res || this.dietGoal);
  }

  async openSexSelection() {
    await this.ui.showSimpleSelect([
      { value: 'male', text: 'Male' },
      { value: 'female', text: 'Female' },
    ]).then(res => this.sex = res || this.sex);
  }

  async openPreferredUnitsSelection() {
    await this.ui.showSimpleSelect([
      { value: 'metric', text: 'Metric' },
      { value: 'imperial', text: 'Imperial' },
    ]).then(res => this.preferredUnits = res || this.preferredUnits);
  }

  async openBodyTypeSelection() {
    await this.ui.showSimpleSelect([
      { value: 'bodytype-slim', text: 'Slim' },
      { value: 'bodytype-normal', text: 'Normal' },
      { value: 'bodytype-stocky', text: 'Stocky' },
    ]).then(res => this.bodyType = res || this.bodyType);
  }



  finishOnboarding() {
    if (!this.slideFourIsValid) return;
    const payload = {
      activity_level: this.selectedDailyActivityOption.value,
      agreed_to_terms_and_conditions: true,
      body_fat_distribution: this.selectedFatStorage,
      body_type: this.bodyType.value,
      date_of_birth: this.dateOfBirth,
      diet_goal: this.dietGoal.value,
      exercise_level: this.selectedPhysicalActivityOption.value,
      gender: this.sex.value,
      goal_weight: this.goal,
      height: this.height,
      initial_weight: this.weight,
      is_lactating: this.isLactating,
      is_pregnant: this.isPregnant,
      name: this.name,
      preferred_units: this.preferredUnits.value,
      subscribed_to_newsletter: this.subscribeToNewsletter,
    };

    this.ui.showLoading('Updating profile');

    const getUserInfoAndRedirect = () => {
      this.api.getLoggedInUserInfo().then((user: { data: any; }) => {
        this.appService.foodChanged = true;
        this.storage.set('user', user.data).then(() => {
          this.router.navigate(['dashboard']);
        });
      });
    };

    this.api.updateProfileDetails({
      profile: payload,
    }).subscribe(() => {
      this.api.getLoggedInUserInfo().then(user => {
        this.storage.set('user', user.data);
        this.ui.hideLoading();
        // try {
        //   this.fbService.sendEvent('CompleteRegistration', user.data);
        // } catch (error) {
        //   alert(`Error sending Facebook event: ${error}`);
        // }

        // if (payload.subscribed_to_newsletter) {
        //   try {
        //     this.fbService.sendEvent('Subscribe', user.data);
        //   } catch (error) {
        //     alert(`Error sending Facebook event: ${error}`);
        //   }
        // }

        this.api.calculateBodyComposition().then(() => {
          this.ui.showLoading('Calculating Body Profile');
          this.ui.hideLoading();
          getUserInfoAndRedirect();
        }).catch((err) => {
          this.ui.hideLoading();
          this.ui.showToast('An error occurred while calculating your Body Profile', 'danger', null, 2000);
        });
      });
    });
  }

  goToDashboard() {
    this.router.navigate(['dashboard']);
  }

  confirmDailyActivity() {
    this.selectedDailyActivityOption = this.preSelectedDailyActivityOption;
    this.dailyActivityModalOpen = false;
  }

  showDailyActivityExplanation(option: any) {
    this.selectedDailyActivityExplanationText = option.text;
    this.selectedDailyActivityExplanationDescription = option.description;
    this.preSelectedDailyActivityOption = option;
    this.dailyActivityModalOpen = true;
  }

  // Computed Properties

  get overallProgress() {
    return 0.25 * this.showingStep;
  }

  get slideOneIsValid() {
    return this.dateOfBirthIsValid &&
      this.heightIsValid &&
      this.weightIsValid &&
      this.goalIsValid &&
      this.dietGoalIsValid &&
      this.sexIsValid &&
      this.preferredUnitsIsValid;
  }

  get slideTwoIsValid() {
    return !!this.selectedPhysicalActivityOption;
  }

  get slideThreeIsValid() {
    return !!this.selectedDailyActivityOption;
  }

  get slideFourIsValid() {
    return this.selectedFatStorage > 0 && !!this.bodyType.value && this.agreeWithTermsAndConditions;
  }

  get dateOfBirthIsValid() {
    return !!this.dateOfBirth;
  }

  get heightIsValid() {
    return !!this.height && parseFloat(this.height) > 54 && parseFloat(this.height) < 273;
  }

  get weightIsValid() {
    return !!this.weight && parseFloat(this.weight) > 30;
  }

  get goalIsValid() {
    return !!this.goal;
  }

  get dietGoalIsValid() {
    return !!this.dietGoal.value;
  }

  get sexIsValid() {
    return !!this.sex.value;
  }

  get preferredUnitsIsValid() {
    // return !!this.preferredUnits.value;
    return true;
  }
}
