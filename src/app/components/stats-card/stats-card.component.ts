import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

export interface StatData {
  title: string;
  value: string | number;
  icon: string;
  color: 'primary' | 'success' | 'warning' | 'danger' | 'info';
  trend?: {
    value: number;
    label: string;
  };
  subtitle?: string;
  action?: {
    label: string;
    link: string;
  };
}

@Component({
  selector: 'app-stats-card',
  templateUrl: './stats-card.component.html',
  styleUrls: ['./stats-card.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule
  ]
})
export class StatsCardComponent {
  @Input() stat!: StatData;
  @Input() loading: boolean = false;
  @Input() animated: boolean = true;

  getColorClass(color: string): string {
    return `bg-${color}`;
  }

  getTrendIcon(trend: number): string {
    return trend > 0 ? 'trending_up' : 'trending_down';
  }

  getTrendColor(trend: number): string {
    return trend > 0 ? 'success' : 'danger';
  }
}