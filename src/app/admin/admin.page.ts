import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Clipboard } from '@capacitor/clipboard';
import { ApiService } from '../services/api.service';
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
import { MatMenuModule } from '@angular/material/menu';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatTabsModule } from '@angular/material/tabs';
import { MatDialogModule } from '@angular/material/dialog';
import { MatOption } from '@angular/material/core';
import { MatLabel } from '@angular/material/form-field';
import { MatError } from '@angular/material/form-field';
import { MatChip } from '@angular/material/chips';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { MatMenuTrigger } from '@angular/material/menu';
import { MatMenu } from '@angular/material/menu';
import { MatTable } from '@angular/material/table';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MenuComponent } from '../components/menu/menu.component';
import { Router } from '@angular/router';
import { MenuButtonComponent } from '../components/menu-button/menu-button.component';
import { MatHeaderCellDef, MatCellDef, MatHeaderRowDef, MatRowDef, MatHeaderRow, MatRow, MatHeaderCell, MatCell } from '@angular/material/table';
import { LogoutButtonComponent } from '../components/logout-button/logout-button.component';

// 🔥 AJOUT DES IMPORTS MANQUANTS 🔥
import { MatTooltipModule } from '@angular/material/tooltip';

// Interfaces
interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'technician' | 'client';
  status: 'active' | 'inactive';
  lastLogin: Date;
  permissions: string[];
}

interface SystemSettings {
  labName: string;
  labAddress: string;
  phone: string;
  email: string;
  website: string;
  accreditation: string;
  defaultLanguage: string;
  timezone: string;
  dateFormat: string;
}

@Component({
  selector: 'app-admin',
  templateUrl: './admin.page.html',
  styleUrls: ['./admin.page.scss'],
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
    MatCheckboxModule,
    MatMenuModule,
    MatSlideToggleModule,
    MatTabsModule,
    MatDialogModule,
    MatOption,
    MatLabel,
    MatError,
    MatChip,
    MatSlideToggle,
    MatMenuTrigger,
    MatMenu,
    MatTable,
    MatHeaderCellDef,
    MatCellDef,
    MatHeaderRowDef,
    MatRowDef,
    MatHeaderRow,
    MatRow,
    MatHeaderCell,
    MatCell,
    MatToolbarModule,
    MatBottomSheetModule,
    MenuComponent,
    MatTooltipModule, // 🔥 AJOUTÉ ICI 🔥
    LogoutButtonComponent,
    MenuButtonComponent
  ]
})
export class AdminPage implements OnInit {
  activeTab = 'users';

  // Users
  generatedPassword = '';
  showPwd = false;
  users: User[] = [];

  // System Settings
  systemSettings: SystemSettings = {
    labName: 'SMARTLAB ISO 17025',
    labAddress: '123 Rue de la Science, 75000 Paris, France',
    phone: '+33 1 23 45 67 89',
    email: 'contact@smartlab.fr',
    website: 'https://smartlab.fr',
    accreditation: 'ISO 17025:2017',
    defaultLanguage: 'fr',
    timezone: 'Europe/Paris',
    dateFormat: 'dd/MM/yyyy'
  };

  // Statistics
  stats = {
    totalUsers: 0,
    activeUsers: 0,
    totalTests: 1250,
    thisMonthTests: 156,
    systemUptime: 99.9,
    lastBackup: new Date('2024-01-15')
  };

  displayedColumns: string[] = ['id', 'name', 'email', 'role', 'status', 'lastLogin', 'actions'];

 // FORMULAIRES – initialisation directe
  userForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    role: ['technician', Validators.required],
    permissions: [[]]
  });

  settingsForm = this.fb.group({
    labName: ['', Validators.required],
    labAddress: ['', Validators.required],
    phone: [''],
    email: ['', Validators.email],
    website: [''],
    accreditation: [''],
    defaultLanguage: ['fr'],
    timezone: ['Europe/Paris'],
    dateFormat: ['dd/MM/yyyy']
  });

  constructor(private fb: FormBuilder, private api: ApiService, private router: Router) {}

  onScroll(event: any) {
    console.log('Scroll event:', event);
  }

  ionViewDidEnter() {
    console.log('Admin page entered');
  }

 ngOnInit() {

    // TEST API - Voir la réponse brute
  this.api.getUsers().subscribe({
    next: (data) => {
      console.log('🔍 RÉPONSE API BRUTE:', data);
      console.log('🔍 Type:', typeof data);
      console.log('🔍 Est un tableau?', Array.isArray(data));
      if (data && typeof data === 'object') {
        console.log('🔍 Clés de l\'objet:', Object.keys(data));
      }
    },
    error: (err) => console.error('❌ Erreur API:', err)
  });
  
  // 1. D'abord charger les utilisateurs
  this.loadUsers();
  
  // 2. Ensuite patcher le formulaire (après un petit délai pour laisser le temps)
  setTimeout(() => {
    this.settingsForm.patchValue(this.systemSettings);
  }, 0);
  
  this.watchForm();

  // Forcer le scroll
  setTimeout(() => {
    const content = document.querySelector('ion-content');
    if (content) {
      (content as any).scrollY = true;
    }
  }, 100);
}

  // CORRECTION DES METHODES 
  navigateTo(page: string) {
    this.router.navigate([`/${page}`]);
  }

  openMenu() {
    const menu = document.querySelector('ion-menu');
    if (menu) {
      (menu as any).open();
    }
  }

  ngAfterViewInit() {
    console.log('Admin page loaded');
    console.log('Menu button:', document.querySelector('.menu-button'));
    console.log('Icon:', document.querySelector('.menu-button ion-icon'));
    
    // Force le scroll après le chargement
    const content = document.querySelector('ion-content');
    if (content) {
      (content as any).scrollY = true;
      (content as HTMLElement).style.overflowY = 'auto';
    }
  }

  logout() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    
    if (currentUser?.id) {
      this.updateUserStatus(currentUser.id, 'inactive').subscribe({
        next: () => {
          console.log('Statut utilisateur mis à jour: inactive');
        },
        error: (err) => {
          console.error('Erreur mise à jour statut:', err);
        }
      });
    }
    
    localStorage.removeItem('currentUser');
    localStorage.removeItem('user');
    
    const menu = document.querySelector('ion-menu');
    if (menu) {
      (menu as any).close();
    }
    
    this.router.navigate(['/login'], { replaceUrl: true });
  }

  private updateUserStatus(userId: string, status: string) {
    return this.api.updateUserStatus(userId, status);
  }

  /* =========================================================
     FORMULAIRES
  ========================================================= */
  watchForm() {
    this.userForm.valueChanges.subscribe(() => {
      if (this.userForm.valid) {
        this.generatedPassword = this.generatePassword();
      } else {
        this.generatedPassword = '';
      }
    });
  }

  generatePassword(): string {
    return Math.random().toString(36).slice(-8);
  }

  /* =========================================================
     USERS – CRÉATION & GESTION
  ========================================================= */
loadUsers() {
  console.log('🔄 Chargement des utilisateurs...');
  
  this.api.getUsers().subscribe({
    next: (list: any[]) => {
      console.log('📥 Données reçues:', list);
      
      // GUARD: Si list est null/undefined/vide
      if (!list || !Array.isArray(list)) {
        console.warn('⚠️ Aucune donnée reçue ou format invalide');
        this.users = [];
        this.stats.totalUsers = 0;
        this.stats.activeUsers = 0;
        return;
      }

      this.users = list.map((u: any) => ({
        id: u?.id || u?.ID || 'unknown',
        name: u?.name || u?.nom || u?.username || 'Sans nom',
        email: u?.email || u?.mail || '',
        role: u?.role || 'client',
        status: u?.status || 'active',
        lastLogin: u?.lastLogin ? new Date(u.lastLogin) : new Date(),
        permissions: u?.permissions || []
      }));

      this.stats.totalUsers = this.users.length;
      this.stats.activeUsers = this.users.filter(u => u.status === 'active').length;
      
      console.log('✅ Utilisateurs chargés:', this.users.length);
    },
    error: (err) => {
      console.error('❌ Erreur API getUsers:', err);
      this.users = []; // Vide en cas d'erreur
      this.stats.totalUsers = 0;
      this.stats.activeUsers = 0;
      // Optionnel: alert('Erreur chargement utilisateurs');
    }
  });
}

  createUser() {
    if (!this.userForm.valid || !this.generatedPassword) return;

    const payload = {
      name: this.userForm.value.name,
      email: this.userForm.value.email,
      password: this.generatedPassword,
      role: this.userForm.value.role
    };

    this.api.createUser(payload).subscribe({
      next: () => {
        alert(`Utilisateur créé avec le mot de passe : ${this.generatedPassword}`);
        this.loadUsers();
        this.userForm.reset();
        this.generatedPassword = '';
      },
      error: err => alert('Erreur : ' + err.message)
    });
  }

  onUserSubmit() {
    this.createUser();
  }

  async copyPassword() {
    await Clipboard.write({ string: this.generatedPassword });
    alert('Mot de passe copié !');
  }

  /* =========================================================
     GESTION RAPIDE UTILISATEURS
  ========================================================= */
  toggleUserStatus(user: User) {
    user.status = user.status === 'active' ? 'inactive' : 'active';
  }

  resetUserPassword(user: User) {
    console.log('Réinitialisation du mot de passe pour:', user.email);
  }

  deleteUser(user: User) {
    const index = this.users.indexOf(user);
    if (index > -1) this.users.splice(index, 1);
  }

  /* =========================================================
     PARAMÈTRES SYSTÈME
  ========================================================= */
  onSettingsSubmit() {
    if (this.settingsForm.valid) {
      this.systemSettings = this.settingsForm.value as SystemSettings;
      console.log('Paramètres sauvegardés:', this.systemSettings);
    }
  }

 onTabChange(tab: string) {
  this.activeTab = tab;
  console.log('📑 Onglet changé:', tab);
  
  // Recharge les utilisateurs quand on revient sur l'onglet users
  if (tab === 'users') {
    setTimeout(() => {
      this.loadUsers();
    }, 100);
  }
}

ionViewWillEnter() {
  console.log('👁️ Vue admin va apparaître');
  this.loadUsers(); // Recharge à chaque fois que la page s'affiche
}

  /* =========================================================
     OUTILS ADMIN
  ========================================================= */
  backupDatabase() {
    console.log('Sauvegarde de la base de données...');
  }

  exportData() {
    console.log('Export des données...');
  }

  systemMaintenance() {
    console.log('Maintenance système...');
  }
}