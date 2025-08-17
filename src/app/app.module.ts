import { APP_INITIALIZER, ErrorHandler, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';
import { IonicStorageModule } from '@ionic/storage-angular';
import { HttpClientModule } from '@angular/common/http';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { BackgroundGeolocation } from '@awesome-cordova-plugins/background-geolocation/ngx';

import { IonicModule, IonicRouteStrategy } from '@ionic/angular';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { NgCircleProgressModule } from 'ng-circle-progress';
import { customAnimation } from './animations/custom.animation';
import { OneSignal } from '@awesome-cordova-plugins/onesignal/ngx';
import { Router } from "@angular/router";
// import * as Sentry from "@sentry/angular-ivy";

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule, 
    IonicModule.forRoot({navAnimation: customAnimation}),
    AppRoutingModule, 
    IonicStorageModule.forRoot(),
    HttpClientModule,
    FontAwesomeModule,
    NgCircleProgressModule.forRoot({
      backgroundOpacity: 0,
      radius: 60,
      space: -4,
      outerStrokeWidth: 10,
      outerStrokeColor: '#ffffff',
      outerStrokeGradientStopColor: '#ae95ff',
      outerStrokeLinecap: 'square',
      innerStrokeColor: '#ccbdff',
      innerStrokeWidth: 10,
      animateTitle: true,
      animationDuration: 1000,
      showTitle: false,
      showUnits: false,
      showSubtitle: false,
      showBackground: false,
      clockwise: true,
      startFromZero: false,
      lazy: false
    }),
  ],
  providers: [{ provide: RouteReuseStrategy, useClass: IonicRouteStrategy }, BackgroundGeolocation, OneSignal, {
    provide: ErrorHandler,
    // useValue: Sentry.createErrorHandler({
    //   showDialog: false,
    // }),
  // }, {
    // provide: Sentry.TraceService,
    deps: [Router],
  },
  {
    provide: APP_INITIALIZER,
    useFactory: () => () => {},
    // deps: [Sentry.TraceService],
    multi: true,
  },],
  bootstrap: [AppComponent],
})
export class AppModule { }
