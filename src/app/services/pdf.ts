import { Injectable } from '@angular/core';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

@Injectable({
  providedIn: 'root'
})
export class PdfService {

  generateTestReport(data: any): void {
    const doc = new jsPDF();
    
    // En-tête
    doc.setFontSize(20);
    doc.text('Rapport d\'Essai', 20, 30);
    
    // Informations du rapport
    doc.setFontSize(12);
    doc.text(`ID: ${data.id}`, 20, 50);
    doc.text(`Client: ${data.client}`, 20, 60);
    doc.text(`Échantillon: ${data.sample}`, 20, 70);
    doc.text(`Type de test: ${data.testType}`, 20, 80);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 90);

    // Table des résultats
    if (data.results && data.results.length > 0) {
      doc.text('Résultats:', 20, 110);
      
      const headers = [['Paramètre', 'Valeur', 'Unité', 'Conformité']];
      const rows = data.results.map((result: any) => [
        result.parameter,
        result.value,
        result.unit || '-',
        result.conformity
      ]);

      (doc as any).autoTable({
        head: headers,
        body: rows,
        startY: 120,
        theme: 'grid',
        styles: {
          fontSize: 10,
          cellPadding: 5
        },
        headStyles: {
          fillColor: [59, 130, 246],
          textColor: 255,
          fontStyle: 'bold'
        }
      });
    }

    // Conclusion
    const finalY = (doc as any).lastAutoTable?.finalY || 120;
    doc.text('Conclusion:', 20, finalY + 20);
    doc.text(data.conclusion || 'Aucune conclusion spécifique.', 20, finalY + 30);

    // Pied de page
    doc.setFontSize(10);
    doc.text('SMARTLAB ISO 17025', 20, 280);
    doc.text('Laboratoire accrédité', 20, 285);

    // Sauvegarder le PDF
    doc.save(`rapport-${data.id}.pdf`);
  }

  generateQualityReport(data: any): void {
    const doc = new jsPDF();
    
    doc.setFontSize(20);
    doc.text('Rapport Qualité', 20, 30);
    
    doc.setFontSize(12);
    doc.text(`Période: ${data.period}`, 20, 50);
    doc.text(`Total contrôles: ${data.totalControls}`, 20, 60);
    doc.text(`Taux de conformité: ${data.conformityRate}%`, 20, 70);

    if (data.controls && data.controls.length > 0) {
      const headers = [['ID', 'Type', 'Résultat', 'Statut']];
      const rows = data.controls.map((control: any) => [
        control.id,
        control.type,
        control.result,
        control.status
      ]);

      (doc as any).autoTable({
        head: headers,
        body: rows,
        startY: 90,
        theme: 'grid'
      });
    }

    doc.save(`rapport-qualite-${data.period}.pdf`);
  }

  generateCertificate(data: any): void {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    // En-tête du certificat
    doc.setFontSize(24);
    doc.setTextColor(59, 130, 246);
    doc.text('CERTIFICAT D\'ESSAI', 105, 40, { align: 'center' });

    // Logo ou texte du laboratoire
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text('SMARTLAB ISO 17025', 105, 55, { align: 'center' });
    
    // Informations du certificat
    doc.setFontSize(12);
    doc.text(`Certificat N°: ${data.certificateNumber}`, 20, 80);
    doc.text(`Date d'émission: ${new Date().toLocaleDateString()}`, 20, 90);
    doc.text(`Client: ${data.client}`, 20, 100);
    doc.text(`Échantillon: ${data.sample}`, 20, 110);
    doc.text(`Type de test: ${data.testType}`, 20, 120);

    // QR Code (placeholder)
    doc.text('Code de validation:', 20, 140);
    doc.setFontSize(10);
    doc.text(data.validationCode || 'VALID-12345', 20, 150);

    // Signature
    doc.text('Signature numérique:', 20, 170);
    doc.setFontSize(8);
    doc.text('Signé électroniquement selon la norme ISO 17025', 20, 180);

    doc.save(`certificat-${data.certificateNumber}.pdf`);
  }

  generateInvoice(data: any): void {
    const doc = new jsPDF();
    
    // En-tête
    doc.setFontSize(20);
    doc.text('FACTURE', 20, 30);
    
    // Informations
    doc.setFontSize(12);
    doc.text(`Facture N°: ${data.invoiceNumber}`, 20, 50);
    doc.text(`Date: ${data.date}`, 20, 60);
    doc.text(`Client: ${data.client}`, 20, 70);
    doc.text(`Total: ${data.total} €`, 20, 80);

    // Table des services
    if (data.items && data.items.length > 0) {
      const headers = [['Description', 'Quantité', 'Prix Unitaire', 'Total']];
      const rows = data.items.map((item: any) => [
        item.description,
        item.quantity,
        `${item.unitPrice} €`,
        `${item.total} €`
      ]);

      (doc as any).autoTable({
        head: headers,
        body: rows,
        startY: 100,
        theme: 'grid'
      });
    }

    doc.save(`facture-${data.invoiceNumber}.pdf`);
  }
}