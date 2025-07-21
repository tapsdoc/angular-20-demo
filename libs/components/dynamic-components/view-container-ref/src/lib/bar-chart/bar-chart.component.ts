import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartData } from 'chart.js';
import { CompanyCashFlow } from '../view-container-ref.types';
import { ChartColorUtil } from '../chart-color.service';

@Component({
  selector: 'app-bar-chart',
  imports: [BaseChartDirective],
  template: `
    <div class="chart-container">
      <h4 class="mb-4 text-lg font-semibold">Cash Flow Comparison (Bar Chart)</h4>
      <div class="relative h-80">
        <canvas baseChart [data]="chartData()" [options]="chartOptions" [type]="chartType"></canvas>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ChartColorUtil],
})
export class BarChartComponent {
  cashflow = input.required<CompanyCashFlow>();
  chartType = 'bar' as const;
  private readonly colorUtil = inject(ChartColorUtil);
  chartData = computed((): ChartData<'bar'> => {
    const data = this.cashflow();
    const cashFlowData = data.cash_flow.slice(0, 4).reverse(); // Last 4 periods

    const primaryColor = this.colorUtil.getColorFromCSSVariable('--mat-sys-primary');
    const secondaryColor = this.colorUtil.getColorFromCSSVariable('--mat-sys-secondary');
    const tertiaryColor = this.colorUtil.getColorFromCSSVariable('--mat-sys-tertiary');

    return {
      labels: cashFlowData.map(item => item.date),
      datasets: [
        {
          label: 'Net Income',
          data: cashFlowData.map(item => item.net_income),
          backgroundColor: `rgba(${primaryColor}, 0.9)`,
          borderColor: `rgb(${primaryColor})`,
          borderWidth: 1,
        },
        {
          label: 'Free Cash Flow',
          data: cashFlowData.map(item => item.free_cash_flow),
          backgroundColor: `rgba(${secondaryColor}, 0.9)`,
          borderColor: `rgb(${secondaryColor})`,
          borderWidth: 1,
        },
        {
          label: 'Net Change in Cash',
          data: cashFlowData.map(item => item.net_change_in_cash),
          backgroundColor: `rgba(${tertiaryColor}, 0.9)`,
          borderColor: `rgb(${tertiaryColor})`,
          borderWidth: 1,
        },
      ],
    };
  });

  chartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: `rgb(${this.colorUtil.getColorFromCSSVariable('--mat-sys-on-surface')})`,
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
            const label = context.dataset.label || '';
            const value = context.parsed.y;
            const currency = this.cashflow().cash_flow[0]?.currency || '$';
            return `${label}: ${currency} ${value.toLocaleString()}`;
          },
        },
      },
    },
    scales: {
      x: {
        display: true,
        title: {
          display: true,
          text: 'Period',
          color: `rgb(${this.colorUtil.getColorFromCSSVariable('--mat-sys-on-surface-variant')})`,
        },
        ticks: {
          color: `rgb(${this.colorUtil.getColorFromCSSVariable('--mat-sys-on-surface-variant')})`,
        },
        grid: {
          color: `rgba(${this.colorUtil.getColorFromCSSVariable('--mat-sys-outline-variant')}, 0.3)`,
        },
      },
      y: {
        display: true,
        title: {
          display: true,
          text: 'Amount',
          color: `rgb(${this.colorUtil.getColorFromCSSVariable('--mat-sys-on-surface-variant')})`,
        },
        ticks: {
          color: `rgb(${this.colorUtil.getColorFromCSSVariable('--mat-sys-on-surface-variant')})`,
          callback: value => {
            const currency = this.cashflow().cash_flow[0]?.currency || '$';
            return `${currency} ${Number(value).toLocaleString()}`;
          },
        },
        grid: {
          color: `rgba(${this.colorUtil.getColorFromCSSVariable('--mat-sys-outline-variant')}, 0.3)`,
        },
      },
    },
  };
}
