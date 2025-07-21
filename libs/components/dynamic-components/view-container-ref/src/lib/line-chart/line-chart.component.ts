import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartData } from 'chart.js';
import { CompanyCashFlow } from '../view-container-ref.types';
import { ChartColorUtil } from '../chart-color.service';

@Component({
  selector: 'app-line-chart',
  imports: [BaseChartDirective],
  template: `
    <div class="chart-container">
      <h4 class="mb-4 text-lg font-semibold">Cash Flow Trend (Line Chart)</h4>
      <div class="relative h-80">
        <canvas baseChart [data]="chartData()" [options]="chartOptions()" [type]="chartType">
        </canvas>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ChartColorUtil],
})
export class LineChartComponent {
  cashflow = input.required<CompanyCashFlow>();
  chartType = 'line' as const;
  private readonly colorUtil = inject(ChartColorUtil);

  chartData = computed((): ChartData<'line'> => {
    const data = this.cashflow();
    const cashFlowData = data.cash_flow.slice(0, 6).reverse();
    const primaryColor = this.colorUtil.getColorFromCSSVariable('--mat-sys-primary');
    const tertiaryColor = this.colorUtil.getColorFromCSSVariable('--mat-sys-tertiary');

    const netChangeValues = cashFlowData.map(item => item.net_change_in_cash);
    const averageNetChange =
      netChangeValues.reduce((sum, val) => sum + val, 0) / netChangeValues.length;
    const netChangeColor = this.colorUtil.getGreenRedColor(averageNetChange);

    return {
      labels: cashFlowData.map(item => item.date),
      datasets: [
        {
          label: 'Net Income',
          data: cashFlowData.map(item => item.net_income),
          borderColor: `rgb(${primaryColor})`,
          backgroundColor: `rgba(${primaryColor}, 0.5)`,
          tension: 0.4,
          fill: true,
        },
        {
          label: 'Free Cash Flow',
          data: cashFlowData.map(item => item.free_cash_flow),
          borderColor: `rgb(${tertiaryColor})`,
          backgroundColor: `rgba(${tertiaryColor}, 0.5)`,
          tension: 0.4,
          fill: true,
        },
        {
          label: 'Net Change in Cash',
          data: cashFlowData.map(item => item.net_change_in_cash),
          borderColor: `rgb(${netChangeColor})`,
          backgroundColor: `rgba(${netChangeColor}, 0.5)`,
          tension: 0.4,
          fill: true,
        },
      ],
    };
  });

  chartOptions = computed((): ChartConfiguration<'line'>['options'] => {
    const outlineColor = this.colorUtil.getColorFromCSSVariable('--mat-sys-outline');

    return {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top',
          labels: {
            color: `rgb(${outlineColor})`,
          },
        },
        tooltip: {
          mode: 'index',
          intersect: false,
          backgroundColor: `rgb(${this.colorUtil.getColorFromCSSVariable('--mat-sys-surface-container-high')})`,
          titleColor: `rgb(${outlineColor})`,
          bodyColor: `rgb(${outlineColor})`,
          borderColor: `rgb(${outlineColor})`,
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
            color: `rgb(${outlineColor})`,
          },
          ticks: {
            color: `rgb(${outlineColor})`,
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
            color: `rgb(${outlineColor})`,
          },
          ticks: {
            color: `rgb(${outlineColor})`,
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
      interaction: {
        mode: 'nearest',
        axis: 'x',
        intersect: false,
      },
    };
  });
}
