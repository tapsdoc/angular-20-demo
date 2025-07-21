import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'numberShorten',
})
export class NumberShortenPipe implements PipeTransform {
  transform(value: number | string, decimals = 1): string {
    if (value === null || value === undefined) return '';

    const num = typeof value === 'string' ? parseFloat(value) : value;

    if (isNaN(num)) return value.toString();

    // Handle the sign separately
    const isNegative = num < 0;
    const absNum = Math.abs(num);

    if (absNum < 1000) return num.toString();

    const units = ['K', 'M', 'B', 'T'];
    const unit = Math.min(Math.floor(Math.log10(absNum) / 3), units.length);
    const shortenedNum = absNum / Math.pow(1000, unit);

    // Handle decimal places
    const decimalPlaces = shortenedNum % 1 === 0 ? 0 : decimals;

    // Round and format with sign
    const formattedNum = shortenedNum.toFixed(decimalPlaces);
    const sign = isNegative ? '-' : '';
    return sign + formattedNum + units[unit - 1];
  }
}
