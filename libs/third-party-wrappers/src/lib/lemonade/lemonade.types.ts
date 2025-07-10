export interface LemonadeRatingConfig {
  name?: string;
  number?: number;
  value?: number;
  onchange?: (value: number) => void;
}

export interface LemonadeConfig {
  setup?: (lemonade: unknown) => void;
  components?: Record<string, unknown>;
  includeMaterialIcons?: boolean;
  rating?: LemonadeRatingConfig;
  lemonadeScriptUrl?: string;
  ratingScriptUrl?: string;
}

export const DEFAULT_CONFIG: LemonadeConfig = {
  components: {},
  includeMaterialIcons: false,
  rating: {
    name: 'rating',
    number: 5,
    value: undefined,
    onchange: (value: number) => console.log('Rating changed:', value),
  },
  lemonadeScriptUrl: 'https://cdn.jsdelivr.net/npm/lemonadejs/dist/lemonade.min.js',
  ratingScriptUrl: 'https://cdn.jsdelivr.net/npm/@lemonadejs/rating/dist/index.min.js',
};
