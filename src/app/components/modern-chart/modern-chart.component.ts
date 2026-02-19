import { Component, Input, OnInit, OnDestroy, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Chart, ChartConfiguration, ChartType, registerables } from 'chart.js';

Chart.register(...registerables);

export interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor?: string | string[];
    borderColor?: string | string[];
    borderWidth?: number;
    fill?: boolean;
    tension?: number;
  }[];
}

export interface ChartOptions {
  responsive: boolean;
  maintainAspectRatio: boolean;
  plugins: {
    legend: {
      display: boolean;
      position: 'top' | 'bottom' | 'left' | 'right';
    };
    title?: {
      display: boolean;
      text: string;
    };
  };
}

@Component({
  selector: 'app-modern-chart',
  templateUrl: './modern-chart.component.html',
  styleUrls: ['./modern-chart.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule
  ]
})
export class ModernChartComponent implements OnInit, OnDestroy {
  @ViewChild('chartCanvas', { static: true }) chartCanvas!: ElementRef;
  @Input() type: ChartType = 'bar';
  @Input() data!: ChartData;
  @Input() options?: ChartOptions;
  @Input() title: string = '';
  @Input() height: number = 300;
  @Input() showDownload: boolean = true;
  @Input() showFullscreen: boolean = true;
  
  private chart?: Chart;
  public isFullscreen: boolean = false;

  ngOnInit() {
    this.createChart();
  }

  ngOnDestroy() {
    if (this.chart) {
      this.chart.destroy();
    }
  }

  private createChart() {
    const ctx = this.chartCanvas.nativeElement.getContext('2d');
    
    const defaultOptions: ChartConfiguration['options'] = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: 'top',
          labels: {
            usePointStyle: true,
            padding: 20,
            font: {
              size: 12,
              family: 'Inter'
            }
          }
        },
        title: {
          display: !!this.title,
          text: this.title,
          font: {
            size: 16,
            family: 'Inter',
            //weight: '600'
          },
          padding: 20
        }
      },
      scales: this.type === 'pie' || this.type === 'doughnut' ? undefined : {
        x: {
          grid: {
            display: false
          },
          ticks: {
            font: {
              family: 'Inter'
            }
          }
        },
        y: {
          grid: {
            color: 'rgba(0, 0, 0, 0.05)'
          },
          ticks: {
            font: {
              family: 'Inter'
            }
          }
        }
      },
      elements: {
        point: {
          radius: 4,
          hoverRadius: 6
        },
        line: {
          tension: 0.3
        }
      },
      interaction: {
        intersect: false,
        mode: 'index'
      }
    };

    const config: ChartConfiguration = {
      type: this.type,
      data: this.data,
      options: this.options ? this.mergeOptions(defaultOptions, this.options) : defaultOptions
    };

    this.chart = new Chart(ctx, config);
  }

  private mergeOptions(defaultOptions: any, customOptions: any): any {
    return { ...defaultOptions, ...customOptions };
  }

  downloadChart() {
    if (this.chart) {
      const url = this.chart.toBase64Image();
      const link = document.createElement('a');
      link.download = `${this.title || 'chart'}.png`;
      link.href = url;
      link.click();
    }
  }

  toggleFullscreen() {
    this.isFullscreen = !this.isFullscreen;
  }

  refreshChart() {
    if (this.chart) {
      this.chart.update('active');
    }
  }

  // Exemples de configurations prédéfinies
  static getLineChartConfig(): ChartData {
    return {
      labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun'],
      datasets: [{
        label: 'Tests Effectués',
        data: [65, 78, 90, 81, 95, 88],
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        borderColor: '#3b82f6',
        borderWidth: 3,
        fill: true,
        tension: 0.4
      }]
    };
  }

  static getBarChartConfig(): ChartData {
    return {
      labels: ['Chimie', 'Microbiologie', 'Mécanique', 'Physique', 'Thermique'],
      datasets: [{
        label: 'Essais par Type',
        data: [35, 25, 20, 15, 5],
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(139, 92, 246, 0.8)',
          'rgba(236, 72, 153, 0.8)'
        ],
        borderColor: [
          '#3b82f6',
          '#10b981',
          '#f59e0b',
          '#8b5cf6',
          '#ec4899'
        ],
        borderWidth: 2
      }]
    };
  }

  static getDoughnutChartConfig(): ChartData {
    return {
      labels: ['Terminés', 'En Cours', 'En Attente', 'Annulés'],
      datasets: [{
        label: 'Statut des Essais',
        data: [65, 25, 8, 2],
        backgroundColor: [
          'rgba(16, 185, 129, 0.8)',
          'rgba(59, 130, 246, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(239, 68, 68, 0.8)'
        ],
        borderWidth: 0
      }]
    };
  }
}