// qr-code.ts
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class QrCodeService {

  async generateQRCode(data: string, options: any = {}): Promise<string> {
    return new Promise((resolve) => {
      // Attendre que le DOM soit prêt
      if (typeof document !== 'undefined') {
        resolve(this.generateFallbackQR(data));
      } else {
        resolve(this.generateTextQR(data));
      }
    });
  }

  private generateFallbackQR(data: string): string {
    try {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      if (!ctx) {
        return this.generateTextQR(data);
      }

      canvas.width = 200;
      canvas.height = 200;

      // Fond blanc
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, 200, 200);

      // Bordure noire
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 2;
      ctx.strokeRect(10, 10, 180, 180);

      // Pattern simple QR-like
      ctx.fillStyle = '#000000';
      const moduleSize = 10;
      const modules = 18;
      
      // Pattern en damier simple
      for (let row = 0; row < modules; row++) {
        for (let col = 0; col < modules; col++) {
          if ((row + col) % 2 === 0) {
            ctx.fillRect(
              20 + col * moduleSize, 
              20 + row * moduleSize, 
              moduleSize, 
              moduleSize
            );
          }
        }
      }

      // Coins de repère
      this.drawFinderPattern(ctx, 20, 20, 30);
      this.drawFinderPattern(ctx, 150, 20, 30);
      this.drawFinderPattern(ctx, 20, 150, 30);

      // Texte centré (limité à 15 caractères)
      ctx.fillStyle = '#000000';
      ctx.font = '10px Arial';
      ctx.textAlign = 'center';
      const displayText = data.length > 15 ? data.substring(0, 15) + '...' : data;
      ctx.fillText(displayText, 100, 100);

      return canvas.toDataURL('image/png');
    } catch (error) {
      console.warn('Erreur génération QR, fallback texte:', error);
      return this.generateTextQR(data);
    }
  }

  private generateTextQR(data: string): string {
    // Fallback minimal - retourne une image base64 avec juste le texte
    const svg = `
      <svg width="200" height="200" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="200" fill="white"/>
        <rect x="10" y="10" width="180" height="180" fill="none" stroke="black" stroke-width="2"/>
        <text x="100" y="100" text-anchor="middle" font-size="12" font-family="Arial" fill="black">
          ${data.substring(0, 20)}${data.length > 20 ? '...' : ''}
        </text>
      </svg>
    `;
    
    return 'data:image/svg+xml;base64,' + btoa(svg);
  }

  private drawFinderPattern(ctx: CanvasRenderingContext2D, x: number, y: number, size: number): void {
    try {
      // Carré noir extérieur
      ctx.fillStyle = '#000000';
      ctx.fillRect(x, y, size, size);
      
      // Carré blanc intérieur
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(x + 5, y + 5, size - 10, size - 10);
      
      // Carré noir central
      ctx.fillStyle = '#000000';
      ctx.fillRect(x + 10, y + 10, size - 20, size - 20);
    } catch (error) {
      console.error('Erreur dessin pattern:', error);
    }
  }

  generateTestQRCode(testId: string): Promise<string> {
  return this.generateQRCode(`TEST-${testId}-VALID`);
}

generateReportQRCode(reportId: string): Promise<string> {
  return this.generateQRCode(`RPT-${reportId}-VALID`);
}

generateEquipmentQRCode(equipmentId: string): Promise<string> {
  return this.generateQRCode(`EQP-${equipmentId}`);
}

validateQRCode(data: string): boolean {
  if (!data) return false;
  return data.length > 0 && data.length <= 50;
}
}