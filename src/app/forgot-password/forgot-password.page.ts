import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../services/api.service';
import { UiService } from '../services/ui.service';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.page.html',
  styleUrls: ['./forgot-password.page.scss'],
})
export class ForgotPasswordPage implements OnInit {

  loginEmail;

  constructor(
    private apiService: ApiService,
    private ui: UiService,
  ) { }

  ngOnInit() {
  }

  reset(){
    this.apiService.forgotPassword(this.loginEmail).then(() => {
      this.ui.showToast('Password reset email has been sent', 'success', null, 5000);
    });
  }

}
