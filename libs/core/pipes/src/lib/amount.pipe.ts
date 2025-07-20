import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'numberShorten',
})
export class NumberShortenPipe implements PipeTransform {
  transform(value: number | string, decimals = 1): string {
    if (value === null || value === undefined) return '';

    const num = typeof value === 'string' ? parseFloat(value) : value;

    if (isNaN(num)) return value.toString();

    if (num < 1000) return num.toString();

    const units = ['K', 'M', 'B', 'T'];
    const unit = Math.min(Math.floor(Math.log10(num) / 3), units.length);
    const shortenedNum = num / Math.pow(1000, unit);

    // Handle decimal places
    const decimalPlaces = shortenedNum % 1 === 0 ? 0 : decimals;

    // Round and format
    return shortenedNum.toFixed(decimalPlaces) + units[unit - 1];
  }
}
