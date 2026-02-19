import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { MatStepperModule } from '@angular/material/stepper';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';


import { FormsModule, ReactiveFormsModule } from '@angular/forms';

// IMPORTS ANGULAR MATERIAL
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatMenuModule } from '@angular/material/menu'

interface TestType {
  value: string;
  label: string;
  price: number;
}

@Component({
  selector: 'app-test-request',
  templateUrl: './test-request.page.html',
  styleUrls: ['./test-request.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonicModule,
    MatStepperModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatIconModule,
    MatCardModule,
    MatCheckboxModule,
    MatRadioModule,
    FormsModule,
    ReactiveFormsModule,
    // ANGULAR MATERIAL
    MatTableModule,
    MatChipsModule,
    MatProgressBarModule,
    MatMenuModule
  ]
})
export class TestRequestPage {
   minDate = new Date();
  firstFormGroup: FormGroup;
  secondFormGroup: FormGroup;
  thirdFormGroup: FormGroup;
  isLinear = true;

  testTypes: TestType[] = [
    { value: 'chemical', label: 'Analyse Chimique', price: 150 },
    { value: 'microbiological', label: 'Analyse Microbiologique', price: 200 },
    { value: 'physical', label: 'Test Physique', price: 120 },
    { value: 'mechanical', label: 'Test Mécanique', price: 180 },
    { value: 'thermal', label: 'Analyse Thermique', price: 220 }
  ];

  priorities = [
    { value: 'low', label: 'Faible (5-7 jours)' },
    { value: 'medium', label: 'Moyenne (3-4 jours)' },
    { value: 'high', label: 'Haute (1-2 jours)' },
    { value: 'urgent', label: 'Urgente (24h)' }
  ];

  constructor(private _formBuilder: FormBuilder) {
    this.firstFormGroup = this._formBuilder.group({
      clientName: ['', Validators.required],
      clientEmail: ['', [Validators.required, Validators.email]],
      clientPhone: ['', Validators.required],
      company: ['', Validators.required],
      address: ['', Validators.required],
      city: ['', Validators.required],
      postalCode: ['', Validators.required]
    });

    this.secondFormGroup = this._formBuilder.group({
      testType: ['', Validators.required],
      sampleName: ['', Validators.required],
      sampleDescription: ['', Validators.required],
      quantity: [1, [Validators.required, Validators.min(1)]],
      priority: ['medium', Validators.required],
      desiredDate: ['', Validators.required],
      specialInstructions: ['']
    });

    this.thirdFormGroup = this._formBuilder.group({
      paymentMethod: ['invoice', Validators.required],
      acceptConditions: [false, Validators.requiredTrue],
      acceptConfidentiality: [false, Validators.requiredTrue]
    });
  }

  getTestTypeLabel(value: string): string {
    const test = this.testTypes.find(t => t.value === value);
    return test ? test.label : '';
  }

  getTestTypePrice(value: string): number {
    const test = this.testTypes.find(t => t.value === value);
    return test ? test.price : 0;
  }

  getPriorityMultiplier(priority: string): number {
    const multipliers = {
      Bas: 1.0,
      Moyen: 1.2,
      Eleve: 1.5,
      Urgent: 2.0
    };
    return multipliers[priority as keyof typeof multipliers] || 1.0;
  }

  calculateEstimatedPrice(): number {
    const testType = this.secondFormGroup.get('testType')?.value;
    const quantity = this.secondFormGroup.get('quantity')?.value || 1;
    const priority = this.secondFormGroup.get('priority')?.value;
    
    const basePrice = this.getTestTypePrice(testType);
    const priorityMultiplier = this.getPriorityMultiplier(priority);
    
    return Math.round(basePrice * quantity * priorityMultiplier);
  }

  onSubmit() {
    if (this.firstFormGroup.valid && this.secondFormGroup.valid && this.thirdFormGroup.valid) {
      const formData = {
        ...this.firstFormGroup.value,
        ...this.secondFormGroup.value,
        ...this.thirdFormGroup.value,
        estimatedPrice: this.calculateEstimatedPrice(),
        requestDate: new Date().toISOString()
      };
      
      console.log('Demande soumise:', formData);
      // Ici vous enverriez les données à votre service backend
      alert('Demande envoyée avec succès! Nous vous contacterons sous peu.');
    }
  }
}