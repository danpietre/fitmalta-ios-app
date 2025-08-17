import { Injectable } from '@angular/core';
import { Camera, CameraDirection, CameraResultType, CameraSource, Photo } from '@capacitor/camera';
import { ApiService } from './api.service';


@Injectable({
  providedIn: 'root'
})
export class PhotoService {

  constructor(
    private apiService: ApiService,
  ) { }

  public async takePhoto(maxSizeKB: number = 1024, direction: CameraDirection = CameraDirection.Front) {

    const capturedPhoto = await Camera.getPhoto({
      resultType: CameraResultType.Base64,
      source: CameraSource.Camera,
      quality: 25,
      width: 1500,
      direction: direction,
    });

    const base64String = capturedPhoto.base64String;
    // const fileSizeKB = this.calculateFileSize(base64String);

    // if (fileSizeKB > maxSizeKB) {
    //   throw new Error('Photo is too big. Max allowed size: ' + maxSizeKB + 'KB');
    // }


    return 'data:image/jpeg;base64,' + capturedPhoto.base64String;
  }

  private calculateFileSize(base64String: string): number {
    // Calculate the size of the base64 string in bytes
    const padding = '='.repeat((4 - base64String.length % 4) % 4);
    const base64 = (base64String + padding)
      .replace(/-/g, '+')
      .replace(/_/g, '/');

    const binaryData = atob(base64);
    const fileSizeBytes = binaryData.length;

    // Convert bytes to kilobytes
    const fileSizeKB = fileSizeBytes / 1024;

    return fileSizeKB;
  }

}
