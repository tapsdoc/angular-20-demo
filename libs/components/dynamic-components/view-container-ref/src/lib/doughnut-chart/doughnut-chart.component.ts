import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartData } from 'chart.js';
import { CompanyCashFlow } from '../view-container-ref.types';
import { ChartColorUtil } from '../chart-color.service';

@Component({
  selector: 'app-doughnut-chart',
  imports: [BaseChartDirective],
  template: `
    <div class="chart-container">
      <h4 class="mb-4 text-lg font-semibold">Cash Flow Distribution (Doughnut Chart)</h4>
      <div class="relative h-80">
        <canvas baseChart [data]="chartData()" [options]="chartOptions" [type]="chartType">
        </canvas>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ChartColorUtil],
})
export class DoughnutChartComponent {
  cashflow = input.required<CompanyCashFlow>();
  chartType = 'doughnut' as const;
  private readonly colorUtil = inject(ChartColorUtil);
  chartData = computed((): ChartData<'doughnut'> => {
    const data = this.cashflow();
    const latest = data.cash_flow[0];

    const primaryColor = this.colorUtil.getColorFromCSSVariable('--mat-sys-primary');
    const secondaryColor = this.colorUtil.getColorFromCSSVariable('--mat-sys-secondary');
    const tertiaryColor = this.colorUtil.getColorFromCSSVariable('--mat-sys-tertiary');

    return {
      labels: ['Operations', 'Investing', 'Financing'],
      datasets: [
        {
          data: [
            Math.abs(latest.cash_from_operations),
            Math.abs(latest.cash_from_investing),
            Math.abs(latest.cash_from_financing),
          ],
          backgroundColor: [
            `rgba(${primaryColor}, 0.9)`,
            `rgba(${secondaryColor}, 0.9)`,
            `rgba(${tertiaryColor}, 0.9)`,
          ],
          borderColor: [`rgb(${primaryColor})`, `rgb(${secondaryColor})`, `rgb(${tertiaryColor})`],
          borderWidth: 2,
        },
      ],
    };
  });

  chartOptions: ChartConfiguration<'doughnut'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: `rgb(${this.colorUtil.getColorFromCSSVariable('--mat-sys-on-surface')})`,
          padding: 20,
        },
      },
      tooltip: {
        backgroundColor: `rgb(${this.colorUtil.getColorFromCSSVariable('--mat-sys-surface-container-high')})`,
        titleColor: `rgb(${this.colorUtil.getColorFromCSSVariable('--mat-sys-on-surface')})`,
        bodyColor: `rgb(${this.colorUtil.getColorFromCSSVariable('--mat-sys-on-surface')})`,
        borderColor: `rgb(${this.colorUtil.getColorFromCSSVariable('--mat-sys-outline')})`,
        borderWidth: 1,
        callbacks: {
          label: context => {
            const label = context.label || '';
            const value = context.parsed;
            const currency = this.cashflow().cash_flow[0]?.currency || '$';
            const total = context.dataset.data.reduce((a: number, b: number) => a + b, 0);
            const percentage = ((value / total) * 100).toFixed(1);
            return `${label}: ${currency} ${value.toLocaleString()} (${percentage}%)`;
          },
        },
      },
    },
    cutout: '60%',
  };
}
