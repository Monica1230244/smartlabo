import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
// ❌ SUPPRIMÉ : import { QRCodeModule } from 'angularx-qrcode';

interface FinalReport {
  id: string;
  testId: string;
  client: string;
  sample: string;
  testType: string;
  results: any[];
  conclusion: string;
  status: 'draft' | 'reviewed' | 'approved' | 'delivered';
  createdBy: string;
  reviewedBy?: string;
  approvedBy?: string;
  createdDate: Date;
  deliveryDate?: Date;
  qrCode?: string;
}

@Component({
  selector: 'app-final-report',
  templateUrl: './final-report.page.html',
  styleUrls: ['./final-report.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    IonicModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatChipsModule,
    MatProgressBarModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatCheckboxModule
    // ❌ SUPPRIMÉ : QRCodeModule
  ]
})
export class FinalReportPage implements OnInit {
  searchForm: FormGroup;
  selectedReport: FinalReport | null = null;
  showQRCode = false;
  qrCodeUrl: string = ''; // ✅ AJOUTÉ

  reports: FinalReport[] = [
    {
      id: 'RPT-2024-001',
      testId: 'TEST-001',
      client: 'Laboratoire Alpha',
      sample: 'Échantillon A123',
      testType: 'Analyse Chimique',
      results: [
        { parameter: 'pH', value: 7.2, unit: '', conformity: 'conform' },
        { parameter: 'Conductivité', value: 1250, unit: 'µS/cm', conformity: 'conform' }
      ],
      conclusion: "L'échantillon respecte les critères de conformité définis.",
      status: 'approved',
      createdBy: 'Dr. Marie Curie',
      reviewedBy: 'Ing. Pierre Dubois',
      approvedBy: 'Prof. Jean Martin',
      createdDate: new Date('2024-01-15'),
      deliveryDate: new Date('2024-01-16'),
      qrCode: 'RPT-2024-001-VALID'
    },
    {
      id: 'RPT-2024-002',
      testId: 'TEST-002',
      client: 'Industrie Beta',
      sample: 'Échantillon B456',
      testType: 'Test Mécanique',
      results: [
        { parameter: 'Dureté', value: 85.5, unit: 'Shore A', conformity: 'conform' },
        { parameter: 'Résistance', value: 12.3, unit: 'MPa', conformity: 'conform' }
      ],
      conclusion: "Les résultats sont conformes aux spécifications.",
      status: 'delivered',
      createdBy: 'Ing. Sophie Bernard',
      createdDate: new Date('2024-01-16'),
      qrCode: 'RPT-2024-002-VALID'
    }
  ];

  filteredReports: FinalReport[] = [];
  displayedColumns: string[] = ['id', 'client', 'sample', 'testType', 'status', 'createdDate', 'actions'];

  statusColors: {[key: string]: string} = {
    draft: 'default',
    reviewed: 'accent',
    approved: 'success',
    delivered: 'primary'
  };

  constructor(private fb: FormBuilder) {
    this.searchForm = this.fb.group({
      searchTerm: [''],
      status: [''],
      client: [''],
      dateFrom: [''],
      dateTo: ['']
    });
  }

  ngOnInit() {
    this.filteredReports = [...this.reports];
    this.searchForm.valueChanges.subscribe(() => this.filterReports());
  }

  filterReports() {
    const filters = this.searchForm.value;
    this.filteredReports = this.reports.filter(report => {
      const matchesSearch = !filters.searchTerm || 
        report.id.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        report.client.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        report.sample.toLowerCase().includes(filters.searchTerm.toLowerCase());
      
      const matchesStatus = !filters.status || report.status === filters.status;
      const matchesClient = !filters.client || report.client.toLowerCase().includes(filters.client.toLowerCase());
      
      return matchesSearch && matchesStatus && matchesClient;
    });
  }

  selectReport(report: FinalReport) {
    this.selectedReport = report;
  }

  downloadReport(report: FinalReport) {
    console.log('Téléchargement du rapport:', report.id);
  }

  shareReport(report: FinalReport) {
    console.log('Partage du rapport:', report.id);
  }

  validateReport(report: FinalReport) {
    console.log('Validation du rapport:', report.id);
  }

  generatePDF(report: FinalReport) {
    console.log('Génération PDF du rapport:', report.id);
  }

  // ✅ NOUVELLE MÉTHODE QR CODE
  toggleQRCode() {
    this.showQRCode = !this.showQRCode;
    if (this.showQRCode && this.selectedReport) {
      // Utiliser l'API QR Code externe
      this.qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(this.selectedReport.id)}`;
    }
  }
}