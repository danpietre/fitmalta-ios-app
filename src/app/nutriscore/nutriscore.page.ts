import { Component, OnInit } from '@angular/core';
import { PhotoService } from '../services/photo.service';
import { UiService } from '../services/ui.service';
import { ApiService } from '../services/api.service';
import { CameraDirection } from '@capacitor/camera';
import { Router } from '@angular/router';
import { faCamera } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-nutriscore',
  templateUrl: './nutriscore.page.html',
  styleUrls: ['./nutriscore.page.scss'],
})
export class NutriscorePage implements OnInit {

  faCamera = faCamera;

  constructor(
    private photoService: PhotoService,
    private ui: UiService,
    private apiService: ApiService,
    private router: Router,
  ) { }

  ngOnInit() {
  }

  photo: string | null = null;
  loading = false;
  nutriResult: { score: string; reasons: string[] } | null = null;

  async takePhoto() {
    this.photoService.takePhoto(1024, CameraDirection.Rear).then(photo => {
      this.ui.hideLoading();
      this.ui.showLoading('- Analyzing Product - Please wait, this may take a while...');
      this.apiService.scanNutriscore({
        photo: this.splitStringIntoChunks(photo, 300),
      }).then(nutriRes => {
        if (!nutriRes.success) {
          switch (nutriRes.message) {
            default:
              this.ui.showToast("Error: " + nutriRes.message, 'danger', null, 5000);
              break;
          }
        } else {
          this.ui.hideLoading();
          this.loading = false;
          console.log(nutriRes);
          const result = JSON.parse(nutriRes.data.response);
          console.log(result);
          this.nutriResult = {
            score: result.nutriscore,
            reasons: result.reasons || []
          };
          this.apiService.recordActivity('scanned-nutriscore');
        }
      }).catch(error => {
        this.ui.showToast("Error: " + error.message, 'danger', null, 5000);
        this.ui.hideLoading();
      });
    }).catch(error => {
      this.ui.hideLoading();
      this.ui.showToast("Error: " + error.message, 'danger', null, 5000);
    });
  }

  reset() {
    this.photo = null;
    this.loading = false;
    this.nutriResult = null;
  }

  splitStringIntoChunks(str, n) {
    // Initialize an array to hold the substrings
    let chunks = [];

    // Loop through the string, incrementing by `n` each time
    for (let i = 0; i < str.length; i += n) {
      // Slice the string from the current position to the current position + n
      chunks.push(str.slice(i, i + n));
    }

    // Return the array of substrings
    return chunks;
  }

}

