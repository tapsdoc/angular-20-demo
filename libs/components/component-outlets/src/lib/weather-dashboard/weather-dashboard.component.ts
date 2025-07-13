import {
  ChangeDetectionStrategy,
  Component,
  inject,
  Injector,
  linkedSignal,
  runInInjectionContext,
  signal,
  Type,
} from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { MatFormField, MatPrefix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatButton } from '@angular/material/button';
import { NgComponentOutlet } from '@angular/common';
import { WeatherComponent } from './weather/weather.component';
import { HttpParams, HttpResourceRef } from '@angular/common/http';
import { WeatherReport } from './weather.types';
import { provideRapidApi, RapidApiService } from '@app/core/api';

@Component({
  selector: 'app-weather-dashboard',
  imports: [MatIcon, MatFormField, MatInput, MatButton, MatPrefix, NgComponentOutlet],
  templateUrl: './weather-dashboard.component.html',
  styleUrl: './weather-dashboard.component.scss',
  providers: [
    provideRapidApi({
      apiHost: 'open-weather13.p.rapidapi.com',
      apiKey: 'e304d21012msh44b28953d9cbc57p175f6fjsnc7b3c71faa5b',
    }),
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WeatherDashboardComponent {
  readonly city = signal('Harare');
  readonly params = linkedSignal({
    source: this.city,
    computation: city => {
      return new HttpParams().set('city', city).set('lang', 'EN');
    },
  });
  protected weatherComponent: Type<WeatherComponent> | null = null;
  protected weatherInputs:
    | { weatherResource: HttpResourceRef<WeatherReport | undefined> }
    | undefined = undefined;
  private readonly injector = inject(Injector);

  onCreateComponent() {
    const weatherResource = this.createWeatherResource();

    this.weatherComponent = WeatherComponent;
    this.weatherInputs = { weatherResource };
  }

  onRemoveComponent() {
    this.weatherComponent = null;
    this.weatherInputs = undefined;
  }

  private createWeatherResource(): HttpResourceRef<WeatherReport | undefined> {
    return runInInjectionContext(this.injector, () => {
      const service = inject(RapidApiService);
      return service.getResource<WeatherReport>('/city', this.params());
    });
  }
}
