import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms'; // ✅ Ajouté ReactiveFormsModule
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
import { FormsModule} from '@angular/forms';
// IMPORTS ANGULAR MATERIAL
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatMenuModule } from '@angular/material/menu';

interface QualityControl {
  id: string;
  testId: string;
  controlType: 'duplicate' | 'blank' | 'standard' | 'spike';
  result: number;
  expected: number;
  deviation: number;
  status: 'pass' | 'fail' | 'warning';
  date: Date;
  analyst: string;
  method: string;
}

interface QualityMetric {
  name: string;
  value: number;
  target: number;
  unit: string;
  trend: 'up' | 'down' | 'stable';
}

@Component({
  selector: 'app-quality-tracking',
  templateUrl: './quality-tracking.page.html',
  styleUrls: ['./quality-tracking.page.scss'],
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
export class QualityTrackingPage implements OnInit {
  filterForm: FormGroup;
  
  qualityMetrics: QualityMetric[] = [
    { name: 'Taux de Réussite', value: 98.5, target: 95, unit: '%', trend: 'up' },
    { name: 'Précision Moyenne', value: 2.3, target: 3.0, unit: '%', trend: 'stable' },
    { name: 'Reproductibilité', value: 1.8, target: 2.5, unit: '%', trend: 'down' },
    { name: 'Temps de Réponse', value: 24, target: 48, unit: 'h', trend: 'up' }
  ];

  qualityControls: QualityControl[] = [
    {
      id: 'QC-001',
      testId: 'TEST-001',
      controlType: 'duplicate',
      result: 7.2,
      expected: 7.0,
      deviation: 2.8,
      status: 'pass',
      date: new Date('2024-01-15'),
      analyst: 'Dr. Marie Curie',
      method: 'pH-métrie'
    },
    {
      id: 'QC-002',
      testId: 'TEST-002',
      controlType: 'standard',
      result: 85.2,
      expected: 85.0,
      deviation: 0.2,
      status: 'pass',
      date: new Date('2024-01-16'),
      analyst: 'Ing. Pierre Dubois',
      method: 'Spectrométrie'
    }
  ];

  displayedColumns: string[] = ['id', 'testId', 'controlType', 'result', 'expected', 'deviation', 'status', 'analyst', 'date', 'actions'];
  filteredControls: QualityControl[] = [];

  controlTypes = [
    { value: 'duplicate', label: 'Duplicata' },
    { value: 'blank', label: 'Blanc' },
    { value: 'standard', label: 'Étalon' },
    { value: 'spike', label: 'Ajout standard' }
  ];

  constructor(private fb: FormBuilder) {
    this.filterForm = this.fb.group({
      controlType: [''],
      status: [''],
      analyst: [''],
      dateFrom: [''],
      dateTo: ['']
    });
  }

  ngOnInit() {
    this.filteredControls = [...this.qualityControls];
    this.filterForm.valueChanges.subscribe(() => this.filterControls());
  }

  

  getStatusColor(status: string): string {
    const colors = {
      'pass': 'success',
      'fail': 'warn',
      'warning': 'accent'
    };
    return colors[status as keyof typeof colors] || 'default';
  }

  getDeviationColor(deviation: number): string {
    if (deviation <= 2) return 'success';
    if (deviation <= 5) return 'warning';
    return 'danger';
  }

  filterControls() {
    const filters = this.filterForm.value;
    this.filteredControls = this.qualityControls.filter(control => {
      const matchesType = !filters.controlType || control.controlType === filters.controlType;
      const matchesStatus = !filters.status || control.status === filters.status;
      const matchesAnalyst = !filters.analyst || control.analyst.toLowerCase().includes(filters.analyst.toLowerCase());
      
      return matchesType && matchesStatus && matchesAnalyst;
    });
  }

  exportControls() {
    console.log('Export des contrôles qualité...');
  }

  generateQualityReport() {
    console.log('Génération du rapport qualité...');
  }
}