import { Injectable } from '@angular/core';
import { OneDriveService } from './onedrive.service';

@Injectable({
  providedIn: 'root'
})
export class DatabaseService {
  constructor(private oneDrive: OneDriveService) {}

  // Sauvegarder un rapport final
  async saveFinalReport(report: any): Promise<boolean> {
    try {
      // Sauvegarder localement (rapide)
      await this.oneDrive.saveLocalData(`report-${report.id}`, report);
      
      // Sauvegarder sur "OneDrive" (simulation)
      return await this.oneDrive.saveReport(report);
    } catch (error) {
      console.error('❌ Erreur database:', error);
      return false;
    }
  }

  // Récupérer tous les rapports
  async getAllReports(): Promise<any[]> {
    try {
      // 1. Essayer OneDrive d'abord
      const oneDriveReports = await this.oneDrive.getAllReports();
      
      if (oneDriveReports.length > 0) {
        return oneDriveReports;
      }
      
      // 2. Sinon, récupérer localement
      const localReports = await this.oneDrive.getAllReports();
      return localReports;
    } catch (error) {
      console.error('❌ Erreur récupération des rapports:', error);
      return [];
    }
  }

  // Sauvegarder échantillon
  async saveSample(sample: any): Promise<boolean> {
    await this.oneDrive.saveLocalData(`sample-${sample.id}`, sample);
    return true;
  }

  // Sauvegarder configuration
  async saveSettings(settings: any): Promise<void> {
    await this.oneDrive.saveLocalData('settings', settings);
  }

  // Obtenir configuration
  async getSettings(): Promise<any> {
    return await this.oneDrive.getLocalData('settings');
  }
}