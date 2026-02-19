// src/app/profile/profile.page.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

// Material Imports
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDividerModule } from '@angular/material/divider';
import { MatListModule } from '@angular/material/list';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';

interface UserProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: string;
  department: string;
  avatar: string;
  joinDate: Date;
  lastLogin: Date;
  bio: string;
  address: string;
  city: string;
  country: string;
  timezone: string;
  language: string;
  notifications: {
    email: boolean;
    push: boolean;
    sms: boolean;
  };
}

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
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
    MatDividerModule,
    MatListModule,
    MatSlideToggleModule,
    MatSnackBarModule
  ]
})
export class ProfilePage implements OnInit {
  
  profileForm!: FormGroup;
  passwordForm!: FormGroup;
  activeTab: string = 'info';
  isEditing: boolean = false;
  selectedFile: File | null = null;
  
  user: UserProfile = {
    id: 'USR-001',
    firstName: 'Jean',
    lastName: 'Dupont',
    email: 'jean.dupont@smartlab.com',
    phone: '+33 6 12 34 56 78',
    role: 'Administrateur',
    department: 'Laboratoire',
    avatar: 'assets/avatar-default.png',
    joinDate: new Date('2023-01-15'),
    lastLogin: new Date(),
    bio: 'Responsable du laboratoire SMARTLAB avec 10 ans d\'expérience.',
    address: '123 Avenue des Sciences',
    city: 'Paris',
    country: 'France',
    timezone: 'Europe/Paris',
    language: 'fr',
    notifications: {
      email: true,
      push: true,
      sms: false
    }
  };

  recentActivities = [
    { date: new Date(), action: 'Connexion', details: 'Connexion réussie' },
    { date: new Date(Date.now() - 86400000), action: 'Modification', details: 'Profil mis à jour' },
    { date: new Date(Date.now() - 172800000), action: 'Test', details: 'Test #1234 créé' },
    { date: new Date(Date.now() - 259200000), action: 'Rapport', details: 'Rapport exporté' }
  ];

  constructor(
    private fb: FormBuilder,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.initForms();
  }

  initForms(): void {
    this.profileForm = this.fb.group({
      firstName: [this.user.firstName, Validators.required],
      lastName: [this.user.lastName, Validators.required],
      email: [this.user.email, [Validators.required, Validators.email]],
      phone: [this.user.phone],
      bio: [this.user.bio],
      address: [this.user.address],
      city: [this.user.city],
      country: [this.user.country],
      timezone: [this.user.timezone],
      language: [this.user.language]
    });

    this.passwordForm = this.fb.group({
      currentPassword: ['', Validators.required],
      newPassword: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', Validators.required]
    }, { validator: this.passwordMatchValidator });
  }

  passwordMatchValidator(g: FormGroup): { [key: string]: boolean } | null {
    return g.get('newPassword')?.value === g.get('confirmPassword')?.value 
      ? null 
      : { 'mismatch': true };
  }

  onTabChange(tab: string): void {
    this.activeTab = tab;
  }

  toggleEdit(): void {
    this.isEditing = !this.isEditing;
    if (!this.isEditing) {
      this.initForms();
    }
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.user.avatar = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  saveProfile(): void {
    if (this.profileForm.valid) {
      this.user = { ...this.user, ...this.profileForm.value };
      this.isEditing = false;
      this.showNotification('Profil mis à jour avec succès');
    }
  }

  changePassword(): void {
    if (this.passwordForm.valid) {
      this.showNotification('Mot de passe modifié avec succès');
      this.passwordForm.reset();
    }
  }

  updateNotifications(type: string, event: any): void {
    this.user.notifications[type as keyof typeof this.user.notifications] = event.checked;
    this.showNotification('Préférences de notification mises à jour');
  }

  getActivityIcon(action: string): string {
    const icons: { [key: string]: string } = {
      'Connexion': 'login',
      'Modification': 'edit',
      'Test': 'science',
      'Rapport': 'description'
    };
    return icons[action] || 'info';
  }

  navigateTo(route: string): void {
    // Navigation
  }

  logout(): void {
    // Logout
  }

  private showNotification(message: string): void {
    this.snackBar.open(message, 'Fermer', {
      duration: 3000,
      horizontalPosition: 'end',
      verticalPosition: 'top'
    });
  }

  getInitials(): string {
    return `${this.user.firstName.charAt(0)}${this.user.lastName.charAt(0)}`.toUpperCase();
  }

  getFullName(): string {
    return `${this.user.firstName} ${this.user.lastName}`;
  }

  getAvatarColor(name: string): string {
    const colors = ['#1976d2', '#388e3c', '#f57c00', '#7b1fa2', '#c62828', '#00695c'];
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length];
  }
}