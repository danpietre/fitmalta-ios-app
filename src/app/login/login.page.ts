import { Component, OnInit } from '@angular/core';
import { MenuController } from '@ionic/angular';
import { AuthLoginEmailPasswordPayload } from '../models/payloads';
import { ApiService } from '../services/api.service';
import { AuthenticationService } from '../services/authentication.service';
import { UiService } from '../services/ui.service';
import { UserService } from '../services/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {

  loginEmail: string | undefined;
  loginPassword: string | undefined;

  constructor(
    private menuCtrl: MenuController,
    private uiService: UiService,
    private apiService: ApiService,
    private userService: UserService,
    private authService: AuthenticationService,
    private router: Router,
  ) { }

  ngOnInit() {
  }

  login() {
    this.uiService.showLoading('Logging in');

    this.apiService.loginEmailPassword({
      email: this.loginEmail,
      password: this.loginPassword
    } as AuthLoginEmailPasswordPayload).then(response => {
      this.uiService.hideLoading();
      if (response && response.success) {
        this.userService.init(response.data.user);
        this.authService.login(response.data.token);
        // redirect to dashboard
      } else {
        if (response) {
          this.uiService.showToast(response.message, 'danger', [], 2000);
        }
      }
    });
  }

  ionViewWillEnter() {
    this.menuCtrl.enable(false);
  }

  goToRegister() {
    this.router.navigate(['register']);
  }
}
