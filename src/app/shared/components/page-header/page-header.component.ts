import { Component, Input, OnInit } from '@angular/core';
import { MenuController, NavController } from '@ionic/angular';
import { AppService } from 'src/app/services/app.service';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-page-header',
  templateUrl: './page-header.component.html',
  styleUrls: ['./page-header.component.scss'],
})
export class PageHeaderComponent  implements OnInit {
  faArrowLeft = faArrowLeft;
  @Input() title: any;
  @Input() backRoute: any;
  @Input() backgroundColor: any;
  @Input() backgroundImage: any;
  widthClass: string | undefined;

  constructor(private menuCtrl: MenuController, private navController: NavController, private appService: AppService) { }

  ngOnInit() {}

  toggleNavigation() {
    this.menuCtrl.toggle();
  }

  goBack() {
    this.navController.back();
    this.widthClass = this.appService.widthClass;
  }
}
