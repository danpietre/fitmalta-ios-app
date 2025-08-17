import { Component, OnInit, ViewChild } from '@angular/core';
import { MenuController } from '@ionic/angular';
import { UiService } from '../services/ui.service';
import * as moment from 'moment';

import { ApiService } from '../services/api.service';
import { Router } from '@angular/router';
import { Storage } from '@ionic/storage';
import { faChevronDown, faTimes } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-my-progress',
  templateUrl: './my-progress.page.html',
  styleUrls: ['./my-progress.page.scss'],
})
export class MyProgressPage implements OnInit {
  @ViewChild('chart', { static: false })
  faTimes = faTimes;
  faChevronDown = faChevronDown;

  bodyParts = [
    'neck',
    'chest',
    'upperarm',
    'bicep',
    'waist',
    'hips',
    'thigh',
    'calf'
  ];

  chosenBodyPart = 'neck';

  chartOptions = {
    chart: {
      height: '180',
      type: 'area',
      toolbar: {
        show: false,
      }
    },
    theme: {
      monochrome: {
        enabled: true,
        color: '#84E2E1',
        shadeTo: 'light',
        shadeIntensity: 0.9
      },
    },
    dataLabels: {
      enabled: false
    },
    series: [],
    fill: {
      type: 'gradient',
      gradient: {
        opacityFrom: 1,
        opacityTo: 0.1,
        stops: [0, 9000],
        shade: 'dark',
        gradientToColors: ['rgba(0,0,0,0)']
      }
    },
    grid: {
      borderColor: '#3D5F88',
      xaxis: {
        lines: {
          show: true,
        }
      },
      yaxis: {
        lines: {
          show: false,
        }
      },
    },
    xaxis: {
      labels: {
        style: {
          colors: [
            '#3D5F88',
            '#3D5F88',
            '#3D5F88',
            '#3D5F88',
            '#3D5F88',
            '#3D5F88',
            '#3D5F88',
            '#3D5F88',
            '#3D5F88',
            '#3D5F88',
            '#3D5F88',
            '#3D5F88',
            '#3D5F88',
            '#3D5F88',
            '#3D5F88',
            '#3D5F88',
          ],
          fontSize: '10px',
        }
      },
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
    },
    stroke: {
      show: true,
      curve: 'smooth',
      width: 1,
    }
  } as any;

  trackings: any[] = [];

  selectedProgressType = {
    text: 'Weight',
    value: 'weight'
  };

  selectedTimeSpan = {
    text: '3 Months',
    value: '3'
  };

  userBmi = null;

  constructor(
    private menuCtrl: MenuController,
    private ui: UiService,
    private api: ApiService,
    private router: Router,
    private storage: Storage,
  ) { }

  ngOnInit() {
    this.loadProgress();

    this.storage.get('user').then(res => {
      this.userBmi = res.bmi_category;
    });
  }

  toggleNavigation() {
    this.menuCtrl.toggle();
  }

  isProgressTypeSelectionOpen: boolean = false;
  progressTypeOptions = [
    { value: 'weight', text: 'Weight' },
    { value: 'body-measurements', text: 'Body Measurements' },
  ];

  isTimeSpanSelectionOpen: boolean = false;
  timeSpanOptions = [
    { value: '3', text: '3 Months' },
    { value: '6', text: '6 Months' },
    { value: '12', text: '1 Year' },
    { value: '99', text: 'All Time' },
  ];

  async setMeasureTypeSelection(option: any) {
    this.selectedProgressType = option;
    this.isProgressTypeSelectionOpen = false;
    this.loadProgress();
  }

  async setTimeSpanSelection(option: any) {
    this.selectedTimeSpan = option;
    this.isTimeSpanSelectionOpen = false;
    this.updateChartValues();
  }

  setBodyPart(part: string) {
    this.chosenBodyPart = part;
    this.loadProgress();
  }

  ionViewDidEnter() {
    this.loadProgress();
  }

  loadProgress() {
    this.api.getProgress(this.selectedProgressType.value === 'weight' ? 'weight' : this.chosenBodyPart).then(res => {
      if (res?.success) {
        this.trackings = res?.data.map((e: { id: any; date: any; value: any; photo: any; }) => ({
          id: e.id,
          date: e.date,
          value: e.value,
          photo: e.photo,
        })).sort((a: { date: string | number | Date; }, b: { date: string | number | Date; }) => (new Date(a.date).getTime() - new Date(b.date).getTime()));

        this.updateChartValues();
      }
    });
  }

  updateChartValues() {
    this.chartOptions.series = [{
      name: 'My Weight Progress',
      data: this.filteredTrackings,
    }];
  }

  openTracker() {
    this.router.navigate(this.selectedProgressType.value === 'weight' ? ['track-weight'] : ['track-body-measurements']);
  }

  get filteredTrackings() {
    const momentFrom = moment().subtract(this.selectedTimeSpan.value, 'months');

    return this.trackings?.filter(e => moment(e.date).isSameOrAfter(momentFrom)).map(e => ({
      x: moment(e.date).format('D MMM YY'),
      y: e.value,
      photo: e.photo,
    }));
  }

  get filteredTrackingsString() {
    const momentFrom = moment().subtract(this.selectedTimeSpan.value, 'months');

    return JSON.stringify(this.trackings?.filter(e => moment(e.date).isSameOrAfter(momentFrom)).map(e => ({
      x: moment(e.date).format('D MMM YY'),
      y: e.value
    })));
  }
}
