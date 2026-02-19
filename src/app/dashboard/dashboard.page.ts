import { Component, OnInit, ViewChild, HostListener, AfterViewInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    DatePipe,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatDividerModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatTooltipModule
  ]
})
export class DashboardPage implements OnInit, AfterViewInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  sidebarOpen = true;
  isMobile = false;
  currentDate = new Date();
  currentYear = new Date().getFullYear();
  notificationCount = 3;
  
  currentUser = {
    name: 'Admin',
    email: 'admin@smartlab.com'
  };

  statCards = [
    { 
      title: 'Tests en cours', 
      value: 24, 
      trend: 12, 
      progress: 75,
      icon: 'science',
      color: '#6366f1',
      gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)'
    },
    { 
      title: 'Tests complétés', 
      value: 156, 
      trend: 8, 
      progress: 92,
      icon: 'check_circle',
      color: '#10b981',
      gradient: 'linear-gradient(135deg, #10b981, #34d399)'
    },
    { 
      title: 'Échantillons', 
      value: 89, 
      trend: -3, 
      progress: 60,
      icon: 'biotech',
      color: '#f59e0b',
      gradient: 'linear-gradient(135deg, #f59e0b, #fbbf24)'
    },
    { 
      title: 'Rapports générés', 
      value: 134, 
      trend: 15, 
      progress: 88,
      icon: 'description',
      color: '#ec4899',
      gradient: 'linear-gradient(135deg, #ec4899, #f472b6)'
    }
  ];

  testTypeDistribution = [
    { label: 'Chimique', value: 35, color: '#6366f1' },
    { label: 'Biologique', value: 25, color: '#10b981' },
    { label: 'Physique', value: 20, color: '#f59e0b' },
    { label: 'Microbiologie', value: 20, color: '#ec4899' }
  ];

  monthlyData = [
    { label: 'Jan', value: 65, color: '#6366f1' },
    { label: 'Fév', value: 45, color: '#6366f1' },
    { label: 'Mar', value: 80, color: '#6366f1' },
    { label: 'Avr', value: 55, color: '#6366f1' },
    { label: 'Mai', value: 90, color: '#6366f1' },
    { label: 'Juin', value: 70, color: '#6366f1' }
  ];

  displayedColumns: string[] = ['id', 'client', 'type', 'status', 'progress', 'date', 'actions'];
  
  dataSource = new MatTableDataSource<any>([
    { id: '001', client: 'Client A', clientEmail: 'clienta@email.com', type: 'Chimique', status: 'En cours', progress: 75, date: new Date() },
    { id: '002', client: 'Client B', clientEmail: 'clientb@email.com', type: 'Biologique', status: 'Terminé', progress: 100, date: new Date() },
    { id: '003', client: 'Client C', clientEmail: 'clientc@email.com', type: 'Physique', status: 'En attente', progress: 30, date: new Date() },
    { id: '004', client: 'Client D', clientEmail: 'clientd@email.com', type: 'Microbiologie', status: 'En cours', progress: 60, date: new Date() },
    { id: '005', client: 'Client E', clientEmail: 'cliente@email.com', type: 'Chimique', status: 'Terminé', progress: 100, date: new Date() },
    { id: '006', client: 'Client F', clientEmail: 'clientf@email.com', type: 'Biologique', status: 'En cours', progress: 45, date: new Date() },
  ]);

  notifications = [
    { title: 'Nouveau test assigné', time: 'Il y a 5 min', icon: 'assignment', color: '#6366f1' },
    { title: 'Rapport validé', time: 'Il y a 1 heure', icon: 'check_circle', color: '#10b981' },
    { title: 'Échantillon reçu', time: 'Il y a 2 heures', icon: 'inventory', color: '#f59e0b' }
  ];

  constructor(private router: Router) {}

  ngOnInit() {
    this.checkScreenSize();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  @HostListener('window:resize', ['$event'])
  onResize() {
    this.checkScreenSize();
  }

  checkScreenSize() {
    this.isMobile = window.innerWidth < 1024;
    this.sidebarOpen = !this.isMobile;
  }

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }

  navigateTo(route: string) {
    this.router.navigateByUrl(route);
    if (this.isMobile) {
      this.sidebarOpen = false;
    }
  }

  abs(value: number): number {
    return Math.abs(value);
  }

  getStrokeDashArray(value: number): string {
    const circumference = 2 * Math.PI * 40;
    return `${(value / 100) * circumference} ${circumference}`;
  }

  getStrokeDashOffset(index: number): number {
    let offset = 0;
    for (let i = 0; i < index; i++) {
      offset -= (this.testTypeDistribution[i].value / 100) * (2 * Math.PI * 40);
    }
    return offset;
  }

  getTotalTests(): number {
    return this.statCards[0].value + this.statCards[1].value;
  }

  getAvatarColor(name: string): string {
    const colors = ['#6366f1', '#10b981', '#f59e0b', '#ec4899', '#3b82f6', '#8b5cf6'];
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length];
  }

  getTypeColor(type: string): string {
    const colors: { [key: string]: string } = {
      'Chimique': '#6366f1',
      'Biologique': '#10b981',
      'Physique': '#f59e0b',
      'Microbiologie': '#ec4899'
    };
    return colors[type] || '#6366f1';
  }

  getStatusClass(status: string): string {
    const classes: { [key: string]: string } = {
      'En cours': 'en-cours',
      'Terminé': 'termine',
      'En attente': 'attente'
    };
    return classes[status] || 'en-cours';
  }

  getUserInitials(): string {
    return this.currentUser.name.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  isActive(route: string): boolean {
    return window.location.pathname.includes(route);
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  onSearch(event: Event) {
    // Implémenter la recherche globale
  }

  onRowClick(row: any) {
    console.log('Row clicked:', row);
  }

  logout() {
    console.log('Logout');
  }
}