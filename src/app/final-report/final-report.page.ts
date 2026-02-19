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
import { FormsModule } from '@angular/forms';
import { MatMenuModule } from '@angular/material/menu';

// ✅ AJOUT : Service OneDrive
import { DatabaseService } from '../services/database.service';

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
  progress?: number; // AJOUTÉ
  favorite?: boolean; // AJOUTÉ
}

@Component({
  selector: 'app-final-report',
  templateUrl: './final-report.page.html',
  styleUrls: ['./final-report.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    // ANGULAR MATERIAL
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
    MatCheckboxModule,
    MatMenuModule
  ]
})

export class FinalReportPage implements OnInit {
  searchForm: FormGroup;
  selectedReport: FinalReport | null = null;
  showQRCode = false;
  qrCodeUrl: string = '';
  searchTerm = '';
  sidebarOpen = true;
  isMobile = false;

  showSearch = false;
  showFilters = true;
  mobileView: 'list' | 'details' = 'list';
  sortBy = 'date-desc';
  currentPage = 1;
  totalPages = 1;
  showResults = true;
  notificationCount = 0;

  statusList = [
    { value: '', label: 'Tous', color: '#64748b' },
    { value: 'draft', label: 'Brouillon', color: '#94a3b8' },
    { value: 'reviewed', label: 'Révisé', color: '#3b82f6' },
    { value: 'approved', label: 'Approuvé', color: '#22c55e' },
    { value: 'delivered', label: 'Délivré', color: '#6366f1' }
  ];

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
      qrCode: 'RPT-2024-001-VALID',
      progress: 75, // AJOUTÉ
      favorite: false // AJOUTÉ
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
      deliveryDate: new Date('2024-01-17'),
      qrCode: 'RPT-2024-002-VALID',
      progress: 100, // AJOUTÉ
      favorite: false // AJOUTÉ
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

  constructor(
    private fb: FormBuilder,
    private databaseService: DatabaseService // ✅ AJOUTÉ : Service OneDrive
  ) {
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
    
    // ✅ Chargement initial depuis OneDrive
    this.loadReports();
  }

  // SUPPRIMÉ : Code erroné hors de toute méthode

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
    this.showQRCode = false;
    this.qrCodeUrl = '';
  }

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
    console.log('Sidebar toggled:', this.sidebarOpen);
  }

  toggleSearch() {
    this.showSearch = !this.showSearch;
    if (!this.showSearch) {
      this.clearSearch();
    }
  }

  clearSearch() {
    this.searchTerm = '';
    this.filterReports();
  }

  toggleFilters() {
    this.showFilters = !this.showFilters;
  }

  setStatus(status: string) {
    this.searchForm.patchValue({ status });
    this.filterReports();
  }

  toggleResults() {
    this.showResults = !this.showResults;
  }

  sortReports() {
    console.log('Tri par:', this.sortBy);
  }

  changePage(page: number) {
    this.currentPage = page;
  }

  closeDetails() {
    this.selectedReport = null;
  }

  createNewReport() {
    console.log('Créer nouveau rapport');
  }

  printReport() {
    window.print();
  }

  deliverReport(report: any) {
    console.log('Livrer rapport:', report.id);
  }

  toggleFavorite(report: any, event: Event) {
    event.stopPropagation();
    report.favorite = !report.favorite;
  }

  getStatusColor(status: string): string {
    const colors: { [key: string]: string } = {
      'draft': '#94a3b8',
      'reviewed': '#3b82f6',
      'approved': '#22c55e',
      'delivered': '#6366f1'
    };
    return colors[status] || '#94a3b8';
  }

  getStatusLabel(status: string): string {
    const labels: { [key: string]: string } = {
      'draft': 'Brouillon',
      'reviewed': 'Révisé',
      'approved': 'Approuvé',
      'delivered': 'Délivré'
    };
    return labels[status] || status;
  }

  refreshData() {
    console.log('Rafraîchissement...');
  }

  // ✅ FONCTIONS OneDrive AJOUTÉES
  async saveReport() {
    if (!this.selectedReport) {
      alert('❌ Aucun rapport sélectionné');
      return;
    }

    const report = {
      id: this.selectedReport.id,
      client: this.selectedReport.client,
      sample: this.selectedReport.sample,
      testType: this.selectedReport.testType,
      results: this.selectedReport.results,
      conclusion: this.selectedReport.conclusion,
      status: this.selectedReport.status,
      createdBy: this.selectedReport.createdBy,
      createdDate: this.selectedReport.createdDate,
      deliveryDate: this.selectedReport.deliveryDate,
      qrCode: this.selectedReport.qrCode,
      savedAt: new Date().toISOString()
    };

    const success = await this.databaseService.saveFinalReport(report);
    
    if (success) {
      alert('✅ Rapport sauvegardé avec succès !');
    } else {
      alert('❌ Erreur lors de la sauvegarde');
    }
  }

  async loadReports() {
    try {
      this.reports = await this.databaseService.getAllReports();
      this.filteredReports = [...this.reports];
      alert(`✅ ${this.reports.length} rapports chargés`);
    } catch (error) {
      console.error('Erreur chargement:', error);
      alert('❌ Erreur lors du chargement');
    }
  }

  downloadReport(report: FinalReport, event?: Event) {
    if (event) event.stopPropagation();
    console.log('Téléchargement du rapport:', report.id);
  }

  shareReport(report: FinalReport, event?: Event) {
    if (event) event.stopPropagation();
    console.log('Partage du rapport:', report.id);
  }

  validateReport(report: FinalReport) {
    console.log('Validation du rapport:', report.id);
  }

  generatePDF(report: FinalReport) {
    console.log('Génération PDF du rapport:', report.id);
  }

  toggleQRCode() {
    this.showQRCode = !this.showQRCode;
    if (this.showQRCode && this.selectedReport) {
      const qrData = this.selectedReport.qrCode || this.selectedReport.id;
      this.qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrData)}`;
    }
  }
}