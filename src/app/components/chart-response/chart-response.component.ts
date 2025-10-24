import { Component, Input, OnChanges, SimpleChanges, ViewChild, ElementRef, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Chart, ChartConfiguration, registerables } from 'chart.js';
import { ChartResponse } from '../../models/response.model';

Chart.register(...registerables);

@Component({
  selector: 'app-chart-response',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './chart-response.component.html',
  styleUrl: './chart-response.component.css'
})
export class ChartResponseComponent implements AfterViewInit, OnChanges, OnDestroy {
  @Input() data!: ChartResponse;
  @ViewChild('chartCanvas') chartCanvas!: ElementRef<HTMLCanvasElement>;
  
  private chart?: Chart;

  ngAfterViewInit(): void {
    this.renderChart();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['data'] && !changes['data'].firstChange && this.chart) {
      this.chart.destroy();
      this.renderChart();
    }
  }

  private renderChart(): void {
    if (!this.chartCanvas || !this.data) return;

    const ctx = this.chartCanvas.nativeElement.getContext('2d');
    if (!ctx) return;

    const config: ChartConfiguration = {
      type: this.data.chartType,
      data: {
        labels: this.data.labels,
        datasets: this.data.datasets.map(ds => ({
          label: ds.label,
          data: ds.data,
          backgroundColor: ds.backgroundColor || this.getDefaultColor(0.6),
          borderColor: ds.borderColor || this.getDefaultColor(1),
          borderWidth: ds.borderWidth || 2,
          tension: this.data.chartType === 'line' ? 0.3 : undefined
        }))
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        aspectRatio: 2,
        plugins: {
          legend: {
            display: true,
            position: 'top',
          },
          title: {
            display: !!this.data.title,
            text: this.data.title || '',
            font: {
              size: 16,
              weight: 'bold'
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: {
              color: 'rgba(0, 0, 0, 0.05)'
            }
          },
          x: {
            grid: {
              color: 'rgba(0, 0, 0, 0.05)'
            }
          }
        }
      }
    };

    this.chart = new Chart(ctx, config);
  }

  private getDefaultColor(alpha: number): string {
    return `rgba(102, 126, 234, ${alpha})`;
  }

  ngOnDestroy(): void {
    if (this.chart) {
      this.chart.destroy();
    }
  }
}
