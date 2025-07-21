import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  linkedSignal,
  signal,
  viewChild,
  ViewContainerRef,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatFormField } from '@angular/material/input';
import { MatIcon } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { ChartType, CompanyCashFlow, Period } from './view-container-ref.types';
import { MatButton } from '@angular/material/button';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FinanceDataBaseHttpResponse, provideRapidApi, RapidApiService } from '@app/core/api';
import { MatButtonToggle, MatButtonToggleGroup } from '@angular/material/button-toggle';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatCheckbox } from '@angular/material/checkbox';
import { HttpParams, HttpResourceRef } from '@angular/common/http';
import { NumberShortenPipe } from '@app/core/pipes';
import { LineChartComponent } from './line-chart/line-chart.component';
import { BarChartComponent } from './bar-chart/bar-chart.component';
import { DoughnutChartComponent } from './doughnut-chart/doughnut-chart.component';

@Component({
  selector: 'app-view-container-ref',
  imports: [
    CommonModule,
    MatFormField,
    MatIcon,
    MatFormField,
    MatSelectModule,
    MatButton,
    ReactiveFormsModule,
    MatButtonToggle,
    MatButtonToggleGroup,
    MatCheckbox,
    NumberShortenPipe,
  ],
  templateUrl: './view-container-ref.component.html',
  styleUrl: './view-container-ref.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    provideRapidApi({
      apiHost: 'real-time-finance-data.p.rapidapi.com',
      apiKey: 'e304d21012msh44b28953d9cbc57p175f6fjsnc7b3c71faa5b',
    }),
  ],
})
export class ViewContainerRefComponent {
  chartType = signal<ChartType>('line');
  company = signal('AAPL:NASDAQ');
  period = signal<Period>(Period.Quarterly);

  readonly formBuilder = inject(NonNullableFormBuilder);
  readonly chartTypeControl = this.formBuilder.control<ChartType>('line');
  readonly chartContainer = viewChild('chartContainer', { read: ViewContainerRef });

  readonly params = linkedSignal({
    source: () => ({ company: this.company(), period: this.period() }),
    computation: ({ company, period }) => {
      return new HttpParams().set('symbol', company).set('period', period).set('lang', 'EN');
    },
  });
  readonly cashflow!: HttpResourceRef<FinanceDataBaseHttpResponse<CompanyCashFlow> | undefined>;
  readonly netIncomePercentage = computed(() => {
    const data = this.cashflow.value()?.data?.cash_flow;
    if (!data || data.length < 2) return null;
    return this.calculatePercentageChange(data[0].net_income, data[1].net_income);
  });
  readonly freeCashFlowPercentage = computed(() => {
    const data = this.cashflow.value()?.data?.cash_flow;
    if (!data || data.length < 2) return null;
    return this.calculatePercentageChange(data[0].free_cash_flow, data[1].free_cash_flow);
  });
  readonly netChangeInCashPercentage = computed(() => {
    const data = this.cashflow.value()?.data?.cash_flow;
    if (!data || data.length < 2) return null;
    return this.calculatePercentageChange(data[0].net_change_in_cash, data[1].net_change_in_cash);
  });
  protected readonly periodTypes = Object.values(Period).map(period => period.toString());

  constructor() {
    const apiService = inject(RapidApiService);
    this.cashflow = apiService.getResource<FinanceDataBaseHttpResponse<CompanyCashFlow>>(
      '/company-cash-flow',
      this.params,
    );

    this.chartTypeControl.valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe(chartType => this.chartType.set(chartType));

    effect(() => {
      const chartType = this.chartType();
      const cashflowData = this.cashflow.value()?.data;

      if (cashflowData) {
        this.updateChart(chartType, cashflowData);
      }
    });
  }

  onPeriodChange(period: Period): void {
    this.period.set(period);
  }

  private updateChart(chartType: ChartType, data: CompanyCashFlow): void {
    const container = this.chartContainer();
    if (!container) return;

    container.clear();
    let componentRef;
    switch (chartType) {
      case 'line':
        componentRef = container.createComponent(LineChartComponent);
        break;
      case 'bar':
        componentRef = container.createComponent(BarChartComponent);
        break;
      case 'doughnut':
        componentRef = container.createComponent(DoughnutChartComponent);
        break;
      default:
        return;
    }

    componentRef.setInput('cashflow', data);
    //componentRef.setInput('config', this.getChartConfig(chartType));
  }

  private getChartConfig(chartType: ChartType) {
    const baseConfig = {
      responsive: true,
      maintainAspectRatio: false,
    };

    switch (chartType) {
      case 'line':
        return { ...baseConfig, tension: 0.4 };
      case 'bar':
        return { ...baseConfig, indexAxis: 'x' };
      case 'doughnut':
        return { ...baseConfig, cutout: '60%' };
      default:
        return baseConfig;
    }
  }

  private calculatePercentageChange(
    current: number,
    previous: number,
  ): {
    percentage: number;
    isPositive: boolean;
  } | null {
    if (previous === 0) {
      // Handle division by zero cases
      if (current === 0) return { percentage: 0, isPositive: true };
      return { percentage: 100, isPositive: current > 0 };
    }

    const percentage = ((current - previous) / Math.abs(previous)) * 100;
    return {
      percentage: Math.round(percentage * 10) / 10, // Round to 1 decimal place
      isPositive: percentage >= 0,
    };
  }
}
