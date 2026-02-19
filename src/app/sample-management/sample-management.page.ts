// src/app/sample-management/sample-management.page.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatChipsModule } from '@angular/material/chips';
import { MatBadgeModule } from '@angular/material/badge';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatMenuModule } from '@angular/material/menu';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatDividerModule } from '@angular/material/divider';

interface Sample {
  id: string;
  name: string;
  type: string;
  status: 'received' | 'in-progress' | 'completed' | 'rejected';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  tests: string[];
  receptionDate: Date;
  description?: string;
  client?: string;
}

@Component({
  selector: 'app-sample-management',
  templateUrl: './sample-management.page.html',
  styleUrls: ['./sample-management.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatChipsModule,
    MatBadgeModule,
    MatTooltipModule,
    MatMenuModule,
    MatSnackBarModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatDividerModule
  ]
})
export class SampleManagementPage implements OnInit {
  
  sampleForm!: FormGroup;
  searchForm!: FormGroup;
  isEditing: boolean = false;
  samples: Sample[] = [];
  filteredSamples: Sample[] = [];
  displayedColumns: string[] = ['id', 'name', 'type', 'status', 'priority', 'tests', 'receptionDate', 'actions'];
  
  sampleTypes = [
    { value: 'liquid', label: 'Liquide', icon: 'water' },
    { value: 'solid', label: 'Solide', icon: 'grain' },
    { value: 'gas', label: 'Gaz', icon: 'cloud' },
    { value: 'biological', label: 'Biologique', icon: 'biotech' }
  ];

  priorities = [
    { value: 'low', label: 'Basse', color: '#4caf50' },
    { value: 'medium', label: 'Moyenne', color: '#ff9800' },
    { value: 'high', label: 'Haute', color: '#f44336' },
    { value: 'urgent', label: 'Urgente', color: '#9c27b0' }
  ];

  availableTests = [
    'Analyse chimique',
    'Test pH',
    'Analyse thermique',
    'Spectroscopie',
    'Chromatographie',
    'Test de pureté',
    'Analyse microbiologique'
  ];

  isFormExpanded = false;
  selectedTests: string[] = [];

  // Propriétés pour les filtres (solution alternative aux getters)
  searchTermValue: string = '';
  statusFilterValue: string = 'all';
  typeFilterValue: string = 'all';

  constructor(
    private fb: FormBuilder,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.initForms();
    this.loadSamples();
  }

  initForms(): void {
    this.sampleForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      type: ['', Validators.required],
      priority: ['medium', Validators.required],
      receptionDate: [new Date(), Validators.required],
      description: [''],
      client: ['']
    });

    // Initialiser les valeurs des filtres
    this.searchTermValue = '';
    this.statusFilterValue = 'all';
    this.typeFilterValue = 'all';
  }

  loadSamples(): void {
    this.samples = [
      {
        id: 'SMP-001',
        name: 'Échantillon A123',
        type: 'liquid',
        status: 'in-progress',
        priority: 'medium',
        tests: ['Analyse chimique', 'Test pH'],
        receptionDate: new Date('2024-01-15'),
        description: 'Échantillon de solution aqueuse',
        client: 'Client A'
      },
      {
        id: 'SMP-002',
        name: 'Échantillon B456',
        type: 'solid',
        status: 'received',
        priority: 'high',
        tests: ['Analyse thermique'],
        receptionDate: new Date('2024-01-16'),
        description: 'Poudre cristalline',
        client: 'Client B'
      },
      {
        id: 'SMP-003',
        name: 'Échantillon C789',
        type: 'biological',
        status: 'completed',
        priority: 'urgent',
        tests: ['Analyse microbiologique', 'Test de pureté'],
        receptionDate: new Date('2024-01-14'),
        description: 'Culture cellulaire',
        client: 'Client C'
      }
    ];
    this.filteredSamples = [...this.samples];
  }

  // Méthodes pour gérer les changements de filtres
  onSearchTermChange(value: string): void {
    this.searchTermValue = value;
    this.filterSamples();
  }

  onStatusFilterChange(value: string): void {
    this.statusFilterValue = value;
    this.filterSamples();
  }

  onTypeFilterChange(value: string): void {
    this.typeFilterValue = value;
    this.filterSamples();
  }

  filterSamples(): void {
    this.filteredSamples = this.samples.filter(sample => {
      const matchesSearch = !this.searchTermValue || 
        sample.name.toLowerCase().includes(this.searchTermValue.toLowerCase()) ||
        sample.id.toLowerCase().includes(this.searchTermValue.toLowerCase());
      
      const matchesStatus = this.statusFilterValue === 'all' || sample.status === this.statusFilterValue;
      const matchesType = this.typeFilterValue === 'all' || sample.type === this.typeFilterValue;
      
      return matchesSearch && matchesStatus && matchesType;
    });
  }

  toggleTest(test: string): void {
    const index = this.selectedTests.indexOf(test);
    if (index > -1) {
      this.selectedTests.splice(index, 1);
    } else {
      this.selectedTests.push(test);
    }
  }

  toggleEdit(): void {
    this.isEditing = !this.isEditing;
    if (!this.isEditing) {
      this.initForms();
    }
  }

  isTestSelected(test: string): boolean {
    return this.selectedTests.includes(test);
  }

  onSubmit(): void {
    if (this.sampleForm.valid && this.selectedTests.length > 0) {
      const newSample: Sample = {
        id: `SMP-${String(this.samples.length + 1).padStart(3, '0')}`,
        ...this.sampleForm.value,
        tests: [...this.selectedTests],
        status: 'received'
      };
      
      this.samples.unshift(newSample);
      this.filteredSamples = [...this.samples];
      this.resetForm();
      this.showNotification('Échantillon créé avec succès');
    }
  }

  resetForm(): void {
    this.sampleForm.reset({
      priority: 'medium',
      receptionDate: new Date()
    });
    this.selectedTests = [];
    this.isFormExpanded = false;
  }

  getStatusLabel(status: string): string {
    const labels: { [key: string]: string } = {
      'received': 'Reçu',
      'in-progress': 'En cours',
      'completed': 'Terminé',
      'rejected': 'Rejeté'
    };
    return labels[status] || status;
  }

  getStatusColor(status: string): string {
    const colors: { [key: string]: string } = {
      'received': '#2196f3',
      'in-progress': '#ff9800',
      'completed': '#4caf50',
      'rejected': '#f44336'
    };
    return colors[status] || '#999';
  }

  getPriorityColor(priority: string): string {
    const priorityObj = this.priorities.find(p => p.value === priority);
    return priorityObj?.color || '#999';
  }

  getTypeIcon(type: string): string {
    const typeObj = this.sampleTypes.find(t => t.value === type);
    return typeObj?.icon || 'science';
  }

  getTypeLabel(type: string): string {
    const typeObj = this.sampleTypes.find(t => t.value === type);
    return typeObj?.label || type;
  }

  updateStatus(sample: Sample, newStatus: Sample['status']): void {
    sample.status = newStatus;
    this.showNotification(`Statut mis à jour : ${this.getStatusLabel(newStatus)}`);
  }

  deleteSample(sample: Sample): void {
    const index = this.samples.indexOf(sample);
    if (index > -1) {
      this.samples.splice(index, 1);
      this.filteredSamples = [...this.samples];
      this.showNotification('Échantillon supprimé');
    }
  }

  duplicateSample(sample: Sample): void {
    const newSample: Sample = {
      ...sample,
      id: `SMP-${String(this.samples.length + 1).padStart(3, '0')}`,
      name: `${sample.name} (Copie)`,
      status: 'received',
      receptionDate: new Date()
    };
    this.samples.unshift(newSample);
    this.filteredSamples = [...this.samples];
    this.showNotification('Échantillon dupliqué');
  }

  private showNotification(message: string): void {
    this.snackBar.open(message, 'Fermer', {
      duration: 3000,
      horizontalPosition: 'end',
      verticalPosition: 'top'
    });
  }
}