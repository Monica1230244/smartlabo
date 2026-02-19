import { Injectable } from '@angular/core';
import { Camera, CameraResultType, CameraSource, Photo } from '@capacitor/camera';

@Injectable({
  providedIn: 'root'
})
export class CameraService {
  
  constructor() {}

  // Version 1 : Photo en base64 (Data URL)
  async takePhotoBase64(): Promise<string> {
    try {
      const photo = await Camera.getPhoto({
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera,
        quality: 90
      });
      
      // ✅ Vérifie que dataUrl existe
      if (!photo.dataUrl) {
        throw new Error('dataUrl is undefined');
      }
      return photo.dataUrl;
      
    } catch (error) {
      console.error('Erreur photo base64:', error);
      throw error;
    }
  }

  // Version 2 : Photo en URI Web (plus rapide)
  async takePhotoWebPath(): Promise<string> {
    try {
      const photo = await Camera.getPhoto({
        resultType: CameraResultType.Uri,
        source: CameraSource.Camera,
        quality: 90
      });
      
      // ✅ Vérifie que webPath existe
      if (!photo.webPath) {
        throw new Error('webPath is undefined');
      }
      return photo.webPath;
      
    } catch (error) {
      console.error('Erreur photo URI:', error);
      throw error;
    }
  }

  // Version 3 : Sélection depuis galerie
  async selectFromGallery(): Promise<string> {
    const photo = await Camera.getPhoto({
      resultType: CameraResultType.DataUrl,
      source: CameraSource.Photos,
      quality: 90
    });
    
    // ✅ Vérifie que dataUrl existe
    if (!photo.dataUrl) {
      throw new Error('dataUrl is undefined');
    }
    return photo.dataUrl;
  }
}