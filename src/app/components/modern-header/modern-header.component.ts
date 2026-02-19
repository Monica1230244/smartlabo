import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatBadgeModule } from '@angular/material/badge';

export interface NavItem {
  label: string;
  route: string;
  icon: string;
  badge?: number;
  children?: NavItem[];
}

export interface UserProfile {
  name: string;
  email: string;
  avatar?: string;
  role: string;
}

@Component({
  selector: 'app-modern-header',
  templateUrl: './modern-header.component.html',
  styleUrls: ['./modern-header.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatBadgeModule
  ]
})
export class ModernHeaderComponent {
  @Input() title: string = 'SMARTLAB';
  @Input() navItems: NavItem[] = [
    { label: 'Accueil', route: '/home', icon: 'home' },
    { label: 'Tableau de Bord', route: '/dashboard', icon: 'dashboard' },
    { label: 'Demandes', route: '/test-request', icon: 'assignment', badge: 3 },
    { label: 'Échantillons', route: '/sample-management', icon: 'biotech' },
    { label: 'Résultats', route: '/test-results', icon: 'analytics' },
    { label: 'Qualité', route: '/quality-tracking', icon: 'verified' }
  ];
  
  @Input() userProfile: UserProfile = {
    name: 'Dr. Laborantin',
    email: 'dr.laborantin@smartlab.fr',
    role: 'Chef de Laboratoire'
  };

  @Input() notifications: number = 5;
  @Input() showNotifications: boolean = true;
  @Input() showUserMenu: boolean = true;
  @Input() showSearch: boolean = true;

  @Output() menuToggle = new EventEmitter<void>();
  @Output() searchClick = new EventEmitter<string>();
  @Output() notificationClick = new EventEmitter<void>();
  @Output() profileClick = new EventEmitter<void>();

  searchQuery: string = '';
  isMobileMenuOpen: boolean = false;

  constructor(private router: Router) {}

  onMenuToggle() {
    this.menuToggle.emit();
  }

  onSearch() {
  if (this.searchQuery.trim()) {
    this.searchClick.emit(this.searchQuery);
  }
}

  onNotificationClick() {
    this.notificationClick.emit();
  }

  onProfileClick() {
    this.profileClick.emit();
  }

  navigateTo(route: string) {
    this.router.navigate([route]);
  }

  logout() {
    // Implémenter la déconnexion
    console.log('Déconnexion...');
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }
}