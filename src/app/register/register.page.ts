import { Component, OnInit } from '@angular/core';
import { MenuController } from '@ionic/angular';
import { AuthLoginEmailPasswordPayload, AuthRegisterAccountPayload } from '../models/payloads';
import { ApiService } from '../services/api.service';
import { AuthenticationService } from '../services/authentication.service';
import { UiService } from '../services/ui.service';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
})
export class RegisterPage implements OnInit {

  registerEmail: string;
  registerPassword: string;
  registerName: string;

  constructor(
    private menuCtrl: MenuController,
    private uiService: UiService,
    private apiService: ApiService,
    private userService: UserService,
    private authService: AuthenticationService,
  ) { }

  ngOnInit() {
  }

  ionViewWillEnter() {
    this.menuCtrl.enable(false);
  }

  register() {
    this.uiService.showLoading('Registering new user');

    this.apiService.registerAccount({
      email: this.registerEmail,
      password: this.registerPassword,
      name: this.registerName
    } as AuthRegisterAccountPayload).then(response => {
      this.uiService.hideLoading();
      if (response.success) {
        this.login();
      } else {
        this.uiService.showToast('Unable to register user', 'danger', [], 2000);
      }
    }).catch((error) => {
      this.uiService.showToast('Incorrect username or password', 'danger', [], 2000);
    });
  }

  login() {
    this.uiService.showLoading('Logging in');

    this.apiService.loginEmailPassword({
      email: this.registerEmail,
      password: this.registerPassword
    } as AuthLoginEmailPasswordPayload).then(response => {
      this.uiService.hideLoading();
      if (response.success) {
        this.userService.init(response.data.user);
        this.authService.login(response.data.token);
        // redirect to dashboard
      } else {
        this.uiService.showToast('Incorrect username or password', 'danger', [], 2000);
      }
    });
  }
}


