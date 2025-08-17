import { Injectable } from '@angular/core';
import { LoadingController, ToastController, AlertController, ModalController } from '@ionic/angular';
import { SelectComponent } from '../components/modals/select/select.component';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class UiService {

  loadingModal: HTMLIonLoadingElement | undefined;

  constructor(
    private loadingCtrl: LoadingController,
    private toastCtrl: ToastController,
    private alertCtrl: AlertController,
    private router: Router,
    private modalCtrl: ModalController,
  ) { }

  async showLoading(message: string) {
    this.loadingModal = await this.loadingCtrl.create({
      message
    });
    await this.loadingModal.present();
  }

  hideLoading() {
    if (this.loadingModal) {
      this.loadingModal.dismiss();
    }
  }

  async showToast(message: string, color = 'danger', buttons = [], duration = 0) {
    const toast = await this.toastCtrl.create({
      message,
      duration,
      color,
      position: 'bottom',
      buttons
    });
    toast.present();
  }

  async showConfirm(header: string, message: any, buttons: { text: string; cssClass: string; handler: () => void; }[]) {
    const alert = await this.alertCtrl.create({ header, cssClass: 'custom-alert', message, buttons });
    await alert.present();
  }

  async showPrompt(header: any, buttons: any, inputs: any) {
    const alert = await this.alertCtrl.create({ header, inputs, buttons });

    await alert.present();
  }

  async showSimpleSelect(options: any, allowSearching = true, searchPlaceholder = null) {
    const modal = await this.modalCtrl.create({
      component: SelectComponent,
      componentProps: {
        options,
        allowSearching,
        searchPlaceholder,
      }
    });

    modal.present();

    return modal.onDidDismiss().then((data) => data.data);
  }

  goToUpgrade() {
    this.router.navigate(['upgrade']);
  }
}
