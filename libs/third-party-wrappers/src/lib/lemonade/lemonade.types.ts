export interface ChartLibraryProvider {
  readonly name: string;
  readonly version: string;

  initialize(): Promise<void>;

  destroy(): void;

  isInitialized(): boolean;

  getLibraryInstance(): unknown;
}

export interface ChartConfig {
  type: string;
  data: unknown;
  options?: unknown;
}

export interface ChartProviderConfig {
  cdnUrl?: string;
  version?: string;
  globalVariableName?: string;
  initOptions?: Record<string, unknown>;
}

export interface ChartJSConfig extends ChartProviderConfig {
  plugins?: string[];
  registerDefaults?: boolean;
}

export interface LemonadeJSConfig extends ChartProviderConfig {
  components?: string[];
  theme?: string;
}
