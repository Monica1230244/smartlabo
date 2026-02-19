import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, NavigationEnd } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatBadgeModule } from '@angular/material/badge';
import { MatMenuModule } from '@angular/material/menu';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { Subject } from 'rxjs';
import { takeUntil, filter } from 'rxjs/operators';

interface NavItem {
  title: string;
  icon: string;
  route: string;
  badge?: number;
  color?: string;
}

@Component({
  selector: 'app-navigation',
  templateUrl: './navigation.component.html',
  styleUrls: ['./navigation.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    IonicModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatBadgeModule,
    MatMenuModule,
    MatSidenavModule,
    MatListModule,
    MatBottomSheetModule
  ]
})
export class NavigationComponent implements OnInit, OnDestroy {
  currentRoute = '';
  isMobile = false;
  isMenuOpen = false;
  private destroy$ = new Subject<void>();

  // Navigation items
  navItems: NavItem[] = [
    { title: 'Tableau de bord', icon: 'dashboard', route: '/dashboard', color: 'primary' },
    { title: 'Demandes', icon: 'assignment', route: '/test-request', badge: 3, color: 'accent' },
    { title: 'Échantillons', icon: 'science', route: '/sample-management', badge: 5, color: 'success' },
    { title: 'Résultats', icon: 'assessment', route: '/test-results', color: 'warning' },
    { title: 'Rapports', icon: 'description', route: '/final-report', color: 'primary' },
    { title: 'Qualité', icon: 'verified', route: '/quality-tracking', color: 'success' },
    { title: 'Admin', icon: 'admin_panel_settings', route: '/admin', color: 'warn' }
  ];

  userMenuItems = [
    { title: 'Profil', icon: 'person', action: 'profile' },
    { title: 'Paramètres', icon: 'settings', action: 'settings' },
    { title: 'Déconnexion', icon: 'logout', action: 'logout' }
  ];

  constructor(private router: Router) {}

  ngOnInit() {
    // Suivre la route actuelle
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd),
        takeUntil(this.destroy$)
      )
      .subscribe((event: NavigationEnd) => {
        this.currentRoute = event.urlAfterRedirects;
      });

    // Détection mobile
    this.checkScreenSize();
    window.addEventListener('resize', () => this.checkScreenSize());
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private checkScreenSize() {
    this.isMobile = window.innerWidth < 768;
  }

  navigateTo(route: string) {
    this.router.navigate([route]);
  }

  onUserMenuAction(action: string) {
    switch (action) {
      case 'profile':
        this.router.navigate(['/profile']);
        break;
      case 'settings':
        this.router.navigate(['/settings']);
        break;
      case 'logout':
        this.logout();
        break;
    }
  }

  private logout() {
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }

  getActiveItem(): NavItem | undefined {
    return this.navItems.find(item => this.currentRoute.includes(item.route));
  }
}