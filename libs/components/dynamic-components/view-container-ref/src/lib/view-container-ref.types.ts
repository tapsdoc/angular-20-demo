import { ChartConfiguration, ChartData } from 'chart.js';

export enum Period {
  Quarterly = 'QUARTERLY',
  Annually = 'ANNUALLY',
}

export interface CashFlow {
  date: string;
  year: number;
  month: number;
  day: number;
  currency: string;
  net_income: number;
  cash_from_operations: number;
  cash_from_investing: number;
  cash_from_financing: number;
  net_change_in_cash: number;
  free_cash_flow: number;
}

export interface CompanyCashFlow {
  symbol: string;
  type: string;
  cash_flow: CashFlow[];
  period: string;
}

export type ChartType = 'line' | 'bar' | 'doughnut';

export interface ChartConfig {
  type: ChartType;
  data: ChartData;
  options?: ChartConfiguration['options'];
}
