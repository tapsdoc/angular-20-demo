import { ChangeDetectionStrategy, Component, input, linkedSignal } from '@angular/core';
import { DatePipe, DecimalPipe, TitleCasePipe } from '@angular/common';
import { MatIcon } from '@angular/material/icon';
import { MatIconButton } from '@angular/material/button';
import { WeatherCardSkeletonComponent } from '../weather-card-skeleton/weather-card-skeleton.component';
import { WeatherReport } from '../weather.types';
import { HttpResourceRef } from '@angular/common/http';

@Component({
  selector: 'app-weather',
  imports: [
    DecimalPipe,
    MatIcon,
    MatIconButton,
    TitleCasePipe,
    WeatherCardSkeletonComponent,
    DatePipe,
  ],
  templateUrl: './weather.component.html',
  styleUrl: './weather.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WeatherComponent {
  weatherResource = input.required<HttpResourceRef<WeatherReport | undefined>>();
  weatherReport = linkedSignal({
    source: this.weatherResource,
    computation: weatherResource => {
      return weatherResource as HttpResourceRef<WeatherReport>;
    },
  });
}
