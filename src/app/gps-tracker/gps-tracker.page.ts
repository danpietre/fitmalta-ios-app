import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { BackgroundGeolocation, BackgroundGeolocationConfig, BackgroundGeolocationResponse, BackgroundGeolocationEvents } from '@ionic-native/background-geolocation/ngx';
import { MenuController } from '@ionic/angular';
import { AppService } from '../services/app.service';
import { faTimes, faPlayCircle, faPauseCircle, faStopCircle, faChevronDown } from '@fortawesome/free-solid-svg-icons';
import { Storage } from '@ionic/storage';
import { UiService } from '../services/ui.service';
import { ApiService } from '../services/api.service';
import {
  FileSharer
} from '@byteowls/capacitor-filesharer';

declare var google: any;

@Component({
  selector: 'gps-tracker',
  templateUrl: 'gps-tracker.page.html',
  styleUrls: ['gps-tracker.page.scss'],
})
export class GpsTrackerPage implements OnInit {
  @ViewChild('map', { static: true }) private mapElement: ElementRef;
  map: any;
  exerciseTypeSelectionIsOpen = false;
  faTimes = faTimes;
  faPlayCircle = faPlayCircle;
  faPauseCircle = faPauseCircle;
  faStopCircle = faStopCircle;
  faChevronDown = faChevronDown;
  private watch: any;
  private positions: any[] = [];
  public isTracking = false;
  public totalDistance = 0;
  public averagePace = 0;
  public elapsedTime = 0;
  geofenceCursor: any;
  stationaryRadiusCircle: any;
  polyline: any;
  latitude: any;
  longitude: any;
  locationMarkers: any[];
  currentLocationMarker: any;
  locationAccuracyCircle: any;
  chosenDate: any;
  caloriesBurned: number;
  kilometerPerHour: number;
  selectedExerciseType = { value: 'walking', text: 'Walking' };
  kg: number;
  height: number;
  finished = false;
  timeFrom: Date;
  timeTo: Date;
  submitted: boolean;
  summaryImage: any;
  showPlayButton = true;
  showPauseButton = false;
  showStopButton = false;
  timer: any;
  paceInterval: any;
  trackingPermissions = true;

  exerciseTypeSelections = [
    { value: 'walking', text: 'Walking' },
    { value: 'running', text: 'Running' },
    { value: 'cycling', text: 'Cycling' },
  ];


  constructor(
    private backgroundGeolocation: BackgroundGeolocation,
    private menuCtrl: MenuController,
    private appService: AppService,
    private storage: Storage,
    private ui: UiService,
    private api: ApiService,
  ) { }

  async ionviewDidEnter() {
    
  }

  ngOnInit() {
    this.backgroundGeolocation.checkStatus().then((status) => {
      if (status.authorization === 0) {
        this.trackingPermissions = false;
      }
  
    });

    this.backgroundGeolocation.getCurrentLocation().then((location) => {
      console.log(location);
    }).catch(error => {
      console.log("oh no!", error);
    });
    // prepare map
    const mapOptions = {
      center: 0,
      zoom: 16,
      mapTypeId: google.maps.MapTypeId.ROADMAP,
      zoomControl: false,          // Hide zoom control
      mapTypeControl: false,       // Hide map type control
      panControl: false,           // Hide pan control
      rotateControl: false,        // Hide rotate control
      scaleControl: false,         // Hide scale control
      streetViewControl: false,    // Hide street view control
      fullscreenControl: false,    // Hide fullscreen control
      disableDefaultUI: true       // Disable default UI (hides all controls)
    };
    this.map = new google.maps.Map(this.mapElement.nativeElement, mapOptions);
    
    this.configureMap();
    this.loadData();

    this.storage.get('user').then((user) => {
      this.kg = parseFloat(user.weight);
      this.height = parseFloat(user.meta_data.height);
    });
  }

  dateChanged(event) {
    this.appService.date = Date();
    this.chosenDate = this.appService.date;
  }

  loadData() {
    this.chosenDate = this.appService.date;
  }

  startTracking() {
    this.isTracking = true;
    this.positions = [];
    this.totalDistance = 0;
    this.averagePace = 0;
    this.elapsedTime = 0;
    this.timeFrom = new Date();
    this.showPauseButton = true;
    this.showStopButton = true;
    this.showPlayButton = false;

    const config: BackgroundGeolocationConfig = {
      desiredAccuracy: 10,
      stationaryRadius: 20,
      distanceFilter: 30,
      debug: false,
      stopOnTerminate: false,
    };

    this.backgroundGeolocation.configure(config).then(() => {
      this.backgroundGeolocation.on(BackgroundGeolocationEvents.authorization).subscribe(data => {
        console.log(data);
      })
      this.backgroundGeolocation.on(BackgroundGeolocationEvents.location).subscribe(
        (location: BackgroundGeolocationResponse) => {
          const latLng = new google.maps.LatLng(location.latitude, location.longitude);
          this.positions.push(latLng);

          if (this.positions.length > 1) {
            const prevLatLng = this.positions[this.positions.length - 2];
            this.totalDistance += this.getDistanceFromLatLonInKm(
              prevLatLng.lat(),
              prevLatLng.lng(),
              latLng.lat(),
              latLng.lng()
            );
            this.averagePace = (this.elapsedTime / (this.totalDistance * 1000)) / 60; // Convert milliseconds to minutes
            this.kilometerPerHour = location.speed;
          }

          this.showPath();
        }
      );
    });

    this.backgroundGeolocation.start();

    this.timer = setInterval(() => {
      // this.elapsedTime += 1000;
      this.elapsedTime = new Date().getTime() - this.timeFrom.getTime();
    }, 1000);

    this.paceInterval = setInterval(() => {
      this.calculcateCaloriesBurned();
    }, 1500);
  }

  stopTracking() {
    this.isTracking = false;
    this.backgroundGeolocation.stop();
    this.finished = true;
    this.showStopButton = false;
    this.showPlayButton = true;
    this.showPauseButton = false;
    this.timeTo = new Date();
    clearInterval(this.timer);
    clearInterval(this.paceInterval);
  }

  pauseTimer() {
    this.backgroundGeolocation.stop();
    this.showPlayButton = true;
    this.showPauseButton = false;
    this.showStopButton = true;
    this.isTracking = false;
    clearInterval(this.timer);
    clearInterval(this.paceInterval);
  }

  showPath() {
    const mapOptions = {
      zoom: 15,
      center: this.positions[this.positions.length - 1],
      mapTypeId: google.maps.MapTypeId.ROADMAP,
      zoomControl: false,
      mapTypeControl: false,
      panControl: false,           // Hide pan control
      rotateControl: false,        // Hide rotate control
      scaleControl: false,         // Hide scale control
      streetViewControl: false,    // Hide street view control
      fullscreenControl: false,    // Hide fullscreen control
      disableDefaultUI: true       // Disable default UI (hides all controls)
    };

    const map = new google.maps.Map(document.getElementById('map'), mapOptions);

    const path = new google.maps.Polyline({
      path: this.positions,
      geodesic: true,
      strokeColor: '#3366cc',
      strokeOpacity: 1.0,
      strokeWeight: 2,
    });

    const currentLocationMarker = new google.maps.Marker({
      zIndex: 10,
      title: 'Current Location',
      icon: {
        path: google.maps.SymbolPath.CIRCLE,
        scale: 8,
        fillColor: '#1C3756',
        fillOpacity: 1,
        strokeColor: '#3366cc',
        strokeOpacity: 1,
        strokeWeight: 3
      }
    });

    path.setMap(map);
    currentLocationMarker.setMap(map);
  }

  getDistanceFromLatLonInKm(lat1, lon1, lat2, lon2) {
    const R = 6371; // Radius of the earth in km
    const dLat = this.deg2rad(lat2 - lat1);
    const dLon = this.deg2rad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.deg2rad(lat1)) *
      Math.cos(this.deg2rad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c; // Distance in km
    return distance;
  }

  deg2rad(deg) {
    return deg * (Math.PI / 180);
  }

  /**
 * Configure Google Maps
 */
  configureMap() {
    this.backgroundGeolocation.getCurrentLocation().then((resp) => {

      this.latitude = resp.latitude;
      this.longitude = resp.longitude;

      // Handle case where app booted without network accesss (google maps lib fails to load)
      if (typeof (google) !== 'object') {
        console.warn('- map not loaded');
        return;
      }
      this.locationMarkers = [];

      const latLng = new google.maps.LatLng(this.latitude, this.longitude);

      const mapOptions = {
        center: latLng,
        zoom: 16,
        mapTypeId: google.maps.MapTypeId.ROADMAP,
        zoomControl: false,          // Hide zoom control
        mapTypeControl: false,       // Hide map type control
        panControl: false,           // Hide pan control
        rotateControl: false,        // Hide rotate control
        scaleControl: false,         // Hide scale control
        streetViewControl: false,    // Hide street view control
        fullscreenControl: false,    // Hide fullscreen control
        disableDefaultUI: true       // Disable default UI (hides all controls)
      };
      this.map = new google.maps.Map(this.mapElement.nativeElement, mapOptions);

      // Blue current location marker
      this.currentLocationMarker = new google.maps.Marker({
        zIndex: 10,
        map: this.map,
        title: 'Current Location',
        icon: {
          path: google.maps.SymbolPath.CIRCLE,
          scale: 8,
          fillColor: '#1C3756',
          fillOpacity: 1,
          strokeColor: '#3366cc',
          strokeOpacity: 1,
          strokeWeight: 3
        }
      });
      // Light blue location accuracy circle
      this.locationAccuracyCircle = new google.maps.Circle({
        map: this.map,
        zIndex: 9,
        fillColor: '#3366cc',
        fillOpacity: 0.4,
        strokeOpacity: 0
      });
      // Stationary Geofence
      this.stationaryRadiusCircle = new google.maps.Circle({
        zIndex: 0,
        fillColor: '#FE381E',
        strokeColor: '#FE381E',
        strokeWeight: 0,
        fillOpacity: 0.3,
        strokeOpacity: 0.7,
        map: this.map
      });
      // Route polyline
      const seq = {
        repeat: '30px',
        icon: {
          path: google.maps.SymbolPath.FORWARD_OPEN_ARROW,
          scale: 1,
          fillOpacity: 0,
          strokeColor: '#FFFFFF',
          strokeWeight: 1,
          strokeOpacity: 1
        }
      };
      this.polyline = new google.maps.Polyline({
        map: this.map,
        zIndex: 1,
        geodesic: true,
        strokeColor: '#7CE0DD',
        strokeOpacity: 0.7,
        strokeWeight: 7,
        icons: [seq]
      });
      // Popup geofence cursor for adding geofences via LongPress
      this.geofenceCursor = new google.maps.Marker({
        clickable: false,
        zIndex: 100,
        icon: {
          path: google.maps.SymbolPath.CIRCLE,
          scale: 100,
          fillColor: '#16BE42',
          fillOpacity: 0.2,
          strokeColor: '#16BE42',
          strokeWeight: 1,
          strokeOpacity: 0.7
        }
      });
    });
  }

  toggleNavigation() {
    this.menuCtrl.toggle();
  }


  calculateKilometersPerHour() {
    const hours = this.elapsedTime / 60 / 60;
    this.kilometerPerHour = this.totalDistance / hours;
  }

  calculcateCaloriesBurned() {
    let cb = 0;
    if (this.totalDistance === 0) {
      this.caloriesBurned = cb;
      return;
    }
    const mins = this.elapsedTime / 1000 / 60;

    switch (this.selectedExerciseType.value) {
      case 'running':
        cb = 0.0175 * 8 * this.kg * mins;
        break;
      case 'walking':
        cb = 0.0175 * 4.5 * this.kg * mins;
        break;
      case 'cycling':
        cb = 0.0175 * 7 * this.kg * mins;
    }

    this.caloriesBurned = cb;
  }

  submit() {
    const duration = this.elapsedTime / 1000;
    const mins = duration / 60;
    const coordinates = [];

    this.positions.forEach(e => {
      coordinates.push(`${e.lat()},${e.lng()}`);
    });

    // alert(this.positions);
    // alert(coordinates);

    const mapString = `
      https://maps.googleapis.com/maps/api/staticmap?size=500x500&key=AIzaSyDMjQiGOjOAF-HirJf_fY6tWRzLGRPVGkU&path=color:7AE0DD|weight:5|${coordinates.join('|')}&scale=2&markers=color:green|${coordinates[0]}&markers=color:red|${coordinates[coordinates.length - 1]}`;
    this.ui.showLoading('Saving Exercise...');
    try {
      this.api.trackGPSTrainingTracking({
        start_time: this.timeFrom,
        end_time: new Date(),
        exercise: this.selectedExerciseType.value.toLocaleLowerCase(),
        duration: mins,
        calories_burnt: this.caloriesBurned,
        gps_coordinates: coordinates.join('|'),
        average_pace: this.averagePace,
        total_distance: this.totalDistance,
        map_string: mapString,
        image__calories_burnt: `${this.caloriesBurned.toFixed(0)} Cal`,
        image__time: `${this.formattedElapsedTime}`,
        image__distance: `${this.totalDistance.toFixed(2)} Km`,
      }).then((response: any) => {
        this.summaryImage = response.data;
        this.submitted = true;
        this.ui.hideLoading();
        this.api.recordActivity('tracked-gps-exercise');
      }).catch(err => alert(JSON.parse(err))).finally(() => {
        this.ui.hideLoading();
      });
    } catch (e) {
      this.ui.hideLoading();
      alert(e);
    }
  }



  async showSharingOptions() {
    FileSharer.share({
      filename: 'my-workout.jpeg',
      base64Data: this.summaryImage,
      contentType: 'image/jpeg'
    }).then(() => {
      this.ui.showToast('Sharing Complete', 'success', null, 4000);
    });
  }

  get formattedElapsedTime(): string {
    const hours = Math.floor(this.elapsedTime / 3600000);
    const minutes = Math.floor((this.elapsedTime % 3600000) / 60000);
    const seconds = Math.floor((this.elapsedTime % 60000) / 1000);

    return `${this.padZero(hours)}:${this.padZero(minutes)}:${this.padZero(seconds)}`;
  }

  private padZero(value: number): string {
    return value < 10 ? `0${value}` : `${value}`;
  }

  get displayCaloriesBurned() {
    if (isNaN(this.caloriesBurned)) {
      return 0;
    }

    return this.caloriesBurned.toFixed(0);
  }

  get showSubmit() {
    return this.finished && !this.submitted;
  }
}
