export interface ChartJsPlugin {
  id: string;

  [key: string]: unknown;
}

export interface ChartJsConfig {
  plugins?: ChartJsPlugin[];
  globalOptions?: Record<string, unknown>;
  registerables?: unknown[];
  setup?: (chart: unknown) => void;
}
