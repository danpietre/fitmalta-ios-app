import { Platform } from '@ionic/angular';
import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage';
import { BehaviorSubject } from 'rxjs';
import { ApiService } from '../services/api.service';

const TOKEN_KEY = 'Authorization';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {

  authenticationState = new BehaviorSubject(false);

  constructor(private storage: Storage, private plt: Platform, private api: ApiService) {
    this.plt.ready().then(() => {
      this.checkToken();
    });
  }

  checkToken() {
    this.storage.get(TOKEN_KEY).then(res => {
      if (res) {
        this.api.init().then(() => {
          this.api.getLoggedInUserInfo().then((response: any) => {
            this.storage.set('user', response.data);
          });
          this.authenticationState.next(true);
        });
      } else {
        this.authenticationState.next(false);
      }
    });
  }

  login(token :any) {
    return this.storage.set(TOKEN_KEY, `Bearer ${token}`).then(() => {
      this.api.init().then(() => {
        this.api.getLoggedInUserInfo().then((res :any) => {
          this.storage.set('user', res.data).then(() => {
            this.authenticationState.next(true);
          });
        });
      });
    });
  }

  logout() {
    // this.storage.clear();
    return this.storage.remove(TOKEN_KEY).then(() => {
      this.authenticationState.next(false);
    });
  }

  isAuthenticated() {
    return this.authenticationState.value;
  }

}
