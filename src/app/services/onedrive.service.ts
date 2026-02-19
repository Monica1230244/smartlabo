import { Injectable } from '@angular/core';
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';

@Injectable({
  providedIn: 'root'
})
export class OneDriveService {
  private basePath = '/Documents/SMARTLAB';

  constructor() {}

  // ✅ SOLUTION DÉFINITIVE : Gestion complète des erreurs
  async saveReport(report: any): Promise<boolean> {
    try {
      const fileName = `report-${report.id}-${Date.now()}.json`;
      const content = JSON.stringify(report, null, 2);
      
      await Filesystem.writeFile({
        path: fileName,
        data: content,
        directory: Directory.Documents,
        encoding: Encoding.UTF8
      });
      
      console.log('✅ Rapport sauvegardé:', fileName);
      return true;
    } catch (error) {
      console.error('❌ Erreur sauvegarde:', error);
      return false;
    }
  }

  // ✅ SOLUTION DÉFINITIVE : Gestion robuste des erreurs JSON
  async getAllReports(): Promise<any[]> {
    try {
      const result = await Filesystem.readdir({
        path: '',
        directory: Directory.Documents
      });
      
      const reports = [];
      
      for (const file of result.files) {
        if (file.name.startsWith('report-') && file.name.endsWith('.json')) {
          try {
            const fileContent = await Filesystem.readFile({
              path: file.name,
              directory: Directory.Documents,
              encoding: Encoding.UTF8
            });
            
            // ✅ VÉRIFICATIONS MULTIPLES
            if (fileContent.data && typeof fileContent.data === 'string') {
              try {
                const parsedData = JSON.parse(fileContent.data);
                if (parsedData && typeof parsedData === 'object') {
                  reports.push(parsedData);
                } else {
                  console.warn('⚠️ Données invalides dans le fichier:', file.name);
                }
              } catch (parseError) {
                console.error('❌ Erreur JSON.parse dans le fichier:', file.name, parseError);
                // Continue avec le fichier suivant
                continue;
              }
            } else {
              console.warn('⚠️ Données vides ou invalides dans le fichier:', file.name);
            }
          } catch (readError) {
            console.error('❌ Erreur lecture fichier:', file.name, readError);
            // Continue avec le fichier suivant
            continue;
          }
        }
      }
      
      return reports;
    } catch (error) {
      console.error('❌ Erreur récupération des rapports:', error);
      return [];
    }
  }

  // ✅ SOLUTION DÉFINITIVE : Gestion sécurisée
  async saveLocalData(key: string, data: any): Promise<void> {
    try {
      const content = JSON.stringify(data);
      await Filesystem.writeFile({
        path: `${key}.json`,
        data: content,
        directory: Directory.Data,
        encoding: Encoding.UTF8
      });
    } catch (error) {
      console.error('❌ Erreur sauvegarde locale:', error);
    }
  }

  // ✅ SOLUTION DÉFINITIVE : Gestion ultra-sécurisée
  async getLocalData(key: string): Promise<any> {
    try {
      const result = await Filesystem.readFile({
        path: `${key}.json`,
        directory: Directory.Data,
        encoding: Encoding.UTF8
      });
      
      // ✅ VÉRIFICATIONS ULTRA-COMPLETES
      if (result && result.data && typeof result.data === 'string' && result.data.trim() !== '') {
        try {
          const parsed = JSON.parse(result.data);
          return parsed !== null && parsed !== undefined ? parsed : null;
        } catch (parseError) {
          console.error('❌ Erreur JSON.parse dans getLocalData:', parseError);
          return null;
        }
      } else {
        console.log('📄 Données vides ou invalides dans getLocalData:', key);
        return null;
      }
    } catch (error) {
      console.log('📄 Fichier non trouvé dans getLocalData:', key);
      return null;
    }
  }
}