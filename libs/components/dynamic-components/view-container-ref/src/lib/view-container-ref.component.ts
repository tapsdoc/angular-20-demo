import { ChangeDetectionStrategy, Component, inject, linkedSignal, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatFormField } from '@angular/material/input';
import { MatIcon } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { CompanyCashFlow, Period } from './view-container-ref.types';
import { MatButton } from '@angular/material/button';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FinanceDataBaseHttpResponse, provideRapidApi, RapidApiService } from '@app/core/api';
import { MatButtonToggle, MatButtonToggleGroup } from '@angular/material/button-toggle';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatCheckbox } from '@angular/material/checkbox';
import { HttpParams, HttpResourceRef } from '@angular/common/http';
import { NumberShortenPipe } from '@app/core/pipes';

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
      apiHost: 'real-time-finagdmnce-data.p.rapidapi.com',
      apiKey: '5ed08b98bcmsha23d1754eb87370p154eb2jsn14a0f50a8b18',
    }),
  ],
})
export class ViewContainerRefComponent {
  chartType = signal('line');
  company = signal('AAPL:NASDAQ');
  period = signal<Period>(Period.Quarterly);

  readonly formBuilder = inject(NonNullableFormBuilder);
  readonly chartTypeControl = this.formBuilder.control('');

  readonly params = linkedSignal({
    source: () => ({ company: this.company(), period: this.period() }),
    computation: ({ company, period }) => {
      return new HttpParams().set('symbol', company).set('period', period).set('lang', 'EN');
    },
  });

  readonly cashflow!: HttpResourceRef<FinanceDataBaseHttpResponse<CompanyCashFlow> | undefined>;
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
  }

  onPeriodChange(period: Period): void {
    this.period.set(period);
  }
}
