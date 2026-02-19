import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatBadgeModule } from '@angular/material/badge';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

// IMPORTS ANGULAR MATERIAL
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatMenuModule } from '@angular/material/menu';

interface TestResult {
  id: string;
  sampleId: string;
  testType: string;
  result: string;
  unit: string;
  status: 'pending' | 'approved' | 'rejected' | 'validated';
  technician: string;
  date: Date;
  method: string;
  uncertainty?: number;
  conformity: 'conform' | 'non-conform' | 'pending';
}

@Component({
  selector: 'app-test-results',
  templateUrl: './test-results.page.html',
  styleUrls: ['./test-results.page.scss'],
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
    MatMenuModule,
    MatBadgeModule
  ]
})
export class TestResultsPage implements OnInit {
  searchForm: FormGroup;
  results: TestResult[] = [
    {
      id: 'RES-001',
      sampleId: 'SMP-001',
      testType: 'Analyse chimique',
      result: '7.2',
      unit: 'pH',
      status: 'validated',
      technician: 'Dr. Marie Curie',
      date: new Date('2024-01-15'),
      method: 'NF ISO 10523',
      uncertainty: 0.1,
      conformity: 'conform'
    },
    {
      id: 'RES-002',
      sampleId: 'SMP-002',
      testType: 'Test de dureté',
      result: '85.5',
      unit: 'Shore A',
      status: 'approved',
      technician: 'Ing. Pierre Dubois',
      date: new Date('2024-01-16'),
      method: 'ASTM D2240',
      conformity: 'conform'
    }
  ];

  displayedColumns: string[] = ['id', 'sampleId', 'testType', 'result', 'status', 'conformity', 'technician', 'date', 'actions'];
  filteredResults: TestResult[] = [];

  statusColors: {[key: string]: string} = {
  pending: 'default',
  approved: 'success',
  rejected: 'warn',
  validated: 'primary'
};

  conformityColors: {[key: string]: string} = {
  conform: 'success',
  'non-conform': 'warn',
  pending: 'accent'
};

  constructor(private fb: FormBuilder) {
    this.searchForm = this.fb.group({
      searchTerm: [''],
      status: [''],
      conformity: [''],
      dateFrom: [''],
      dateTo: ['']
    });
  }

  ngOnInit() {
    this.filteredResults = [...this.results];
    this.searchForm.valueChanges.subscribe(() => this.filterResults());
  }

  filterResults() {
    const filters = this.searchForm.value;
    this.filteredResults = this.results.filter(result => {
      const matchesSearch = !filters.searchTerm || 
        result.id.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        result.sampleId.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        result.testType.toLowerCase().includes(filters.searchTerm.toLowerCase());
      
      const matchesStatus = !filters.status || result.status === filters.status;
      const matchesConformity = !filters.conformity || result.conformity === filters.conformity;
      
      return matchesSearch && matchesStatus && matchesConformity;
    });
  }

  exportResults() {
    console.log('Export des résultats...');
  }

  generateReport() {
    console.log('Génération du rapport...');
  }
}