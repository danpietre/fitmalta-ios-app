import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { Storage } from '@ionic/storage';
import { ApiService } from '../services/api.service';
import { AppService } from '../services/app.service';
import * as moment from 'moment';
import { UiService } from '../services/ui.service';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-mealplan-details',
  templateUrl: './mealplan-details.page.html',
  styleUrls: ['./mealplan-details.page.scss'],
})
export class MealplanDetailsPage implements OnInit {
  mealplan = { } as any;
  chosenDate: any;
  widthClass!: string;

  constructor(
    private route: ActivatedRoute,
    private storage: Storage,
    private appService: AppService,
    private uiService: UiService,
    private apiService: ApiService,
    private router: Router,
    private userService: UserService,
  ) { }

  ngOnInit() {
    this.chosenDate = this.appService.date;
    this.widthClass = this.appService.widthClass;

    this.route.params.subscribe((params: Params) => {
      this.storage.get('mealplans').then(res => {
        this.mealplan = res.find((e: { id: number; }) => e.id === parseInt(params['id']));
      });
    });
  }

  dateChanged(event: any) {
    this.appService.date = moment(event.detail.value).format('YYYY-MM-DD');
    this.chosenDate = this.appService.date;
  }

  startMealplan() {
    this.userService.checkMembership('Meal plan tracking is available for premium users.').then((isMember) => {
      if (isMember) {
        this.apiService.clearDiary(moment(this.chosenDate).format('YYYY-MM-DD')).then(() => {
          this.uiService.showLoading('Starting Mealplan');
          this.apiService.trackMealPlan({
            meal_plan_id: this.mealplan.id,
            starting_date: moment(this.chosenDate).format('YYYY-MM-DD'),
          }).then(() => {
            this.apiService.getLoggedInUserInfo().then((res: { data: any; }) => {
              this.storage.set('user', res.data);
              this.uiService.hideLoading();
              this.router.navigate(['food-diary']);
              this.apiService.recordActivity('started-mealplan');
            });
          });
        });
      }
    });
  }
}
