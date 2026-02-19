import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss'],
  standalone: true,
  imports: [IonicModule]
})
export class MenuComponent {
  navItems = [
    { title: 'Tableau de bord', icon: 'grid-outline', route: '/dashboard' },
    { title: 'Demandes', icon: 'document-text-outline', route: '/test-request' },
    { title: 'Échantillons', icon: 'flask-outline', route: '/sample-management' },
    { title: 'Résultats', icon: 'analytics-outline', route: '/test-results' },
    { title: 'Rapports', icon: 'document-outline', route: '/final-report' },
    { title: 'Admin', icon: 'settings-outline', route: '/admin' },
    { title: 'Déconnexion', icon: 'log-out-outline', route: '/logout', color: 'danger' }
  ];

  constructor(private router: Router) {}

  navigateTo(route: string) {
    this.router.navigate([route]);
  }
  openMenu() {
  // Navigation directe vers une page
  this.router.navigate(['/menu-page']);
}
}