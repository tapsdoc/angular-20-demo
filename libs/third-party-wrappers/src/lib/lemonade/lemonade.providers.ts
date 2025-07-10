import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  PLATFORM_ID,
  provideEnvironmentInitializer,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { DEFAULT_CONFIG, LemonadeConfig, LemonadeRatingConfig } from './lemonade.types';
import { LEMONADE_CONFIG } from './lemonade.tokens';

export function provideLemonade(config: Partial<LemonadeConfig> = {}): EnvironmentProviders {
  const mergedConfig: LemonadeConfig = {
    ...DEFAULT_CONFIG,
    ...config,
    rating: {
      ...DEFAULT_CONFIG.rating,
      ...config.rating,
    },
  };

  return makeEnvironmentProviders([
    { provide: LEMONADE_CONFIG, useValue: mergedConfig },
    provideEnvironmentInitializer(() => {
      const platformId = inject(PLATFORM_ID);
      const injectedConfig = inject(LEMONADE_CONFIG);

      if (isPlatformBrowser(platformId)) {
        // Load Material Icons if requested
        if (injectedConfig.includeMaterialIcons) {
          loadMaterialIcons();
        }

        const windowWithLemonade = window as unknown as {
          lemonade?: unknown;
          Rating?: unknown;
        };

        if (typeof windowWithLemonade.lemonade === 'undefined') {
          console.warn('LemonadeJS not found. Loading dynamically...');
          loadLemonadeScript(injectedConfig.lemonadeScriptUrl)
            .then(() => loadRatingScript(injectedConfig.ratingScriptUrl))
            .then(() => {
              setupLemonade(windowWithLemonade, injectedConfig);
            })
            .catch(error => {
              console.error('Failed to load LemonadeJS or Rating:', error);
            });
          return;
        }

        // If a Rating component is needed but not loaded, load it
        if (injectedConfig.rating && !windowWithLemonade.Rating) {
          loadRatingScript(injectedConfig.ratingScriptUrl)
            .then(() => {
              setupLemonade(windowWithLemonade, injectedConfig);
            })
            .catch(error => {
              console.error('Failed to load Rating component:', error);
            });
          return;
        }

        setupLemonade(windowWithLemonade, injectedConfig);
      }
    }),
  ]);
}

function setupLemonade(windowWithLemonade: unknown, config: LemonadeConfig): void {
  if (config.setup) {
    config.setup((windowWithLemonade as { lemonade?: unknown }).lemonade);
  } else {
    setupDefaultLemonade((windowWithLemonade as { lemonade?: unknown }).lemonade, config);
  }

  // Setup Rating component with default configuration
  if ((windowWithLemonade as { Rating?: unknown }).Rating) {
    setupRatingComponent(windowWithLemonade, config.rating as LemonadeRatingConfig);
  }
}

function setupRatingComponent(
  windowWithLemonade: unknown,
  ratingConfig: LemonadeRatingConfig,
): void {
  const lemonadeLib = (windowWithLemonade as { lemonade?: unknown }).lemonade as {
    setComponent?: (name: string, component: unknown) => void;
  };

  if (lemonadeLib.setComponent && (windowWithLemonade as { Rating?: unknown }).Rating) {
    // Create a configured Rating component with defaults
    const ConfiguredRating = (props: unknown = {}) => {
      const mergedProps = {
        name: ratingConfig.name || 'rating',
        number: ratingConfig.number || 5,
        value: ratingConfig.value || null,
        onchange:
          ratingConfig.onchange || ((value: number) => console.log('Rating changed:', value)),
        ...(props as Record<string, unknown>), // Allow override from component usage
      };

      return ((windowWithLemonade as { Rating?: unknown }).Rating as (props: unknown) => unknown)(
        mergedProps,
      );
    };

    lemonadeLib.setComponent(ratingConfig.name || 'rating', ConfiguredRating);
  }
}

function loadLemonadeScript(customUrl?: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const windowWithLemonade = window as unknown as {
      lemonade?: unknown;
    };

    if (windowWithLemonade.lemonade) {
      resolve();
      return;
    }

    const existingScript = document.querySelector('script[src*="lemonade"]');
    if (existingScript) {
      const checkLoaded = () => {
        if (windowWithLemonade.lemonade) {
          resolve();
        } else {
          setTimeout(checkLoaded, 100);
        }
      };
      checkLoaded();
      return;
    }

    const script = document.createElement('script');
    script.src = customUrl || (DEFAULT_CONFIG.lemonadeScriptUrl as string);
    script.async = true;

    script.onload = () => {
      setTimeout(() => {
        if (windowWithLemonade.lemonade) {
          resolve();
        } else {
          reject(new Error('LemonadeJS loaded but not available on window'));
        }
      }, 100);
    };

    script.onerror = () => {
      reject(new Error('Failed to load LemonadeJS script'));
    };

    document.head.appendChild(script);
  });
}

function loadRatingScript(customUrl?: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const windowWithRating = window as unknown as {
      Rating?: unknown;
    };

    if (windowWithRating.Rating) {
      resolve();
      return;
    }

    const existingScript = document.querySelector('script[src*="rating"]');
    if (existingScript) {
      const checkLoaded = () => {
        if (windowWithRating.Rating) {
          resolve();
        } else {
          setTimeout(checkLoaded, 100);
        }
      };
      checkLoaded();
      return;
    }

    const script = document.createElement('script');
    script.src = customUrl || (DEFAULT_CONFIG.ratingScriptUrl as string);
    script.async = true;

    script.onload = () => {
      setTimeout(() => {
        if (windowWithRating.Rating) {
          resolve();
        } else {
          reject(new Error('Rating component loaded but not available on window'));
        }
      }, 100);
    };

    script.onerror = () => {
      reject(new Error('Failed to load Rating component script'));
    };

    document.head.appendChild(script);
  });
}

function loadMaterialIcons(): void {
  const existingLink = document.querySelector('link[href*="fonts.googleapis.com/icon"]');
  if (existingLink) return;

  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/icon?family=Material+Icons';
  document.head.appendChild(link);
}

function setupDefaultLemonade(lib: unknown, config: LemonadeConfig) {
  if (!isLemonade(lib)) return;

  if (config.components) {
    Object.entries(config.components).forEach(([name, component]) => {
      if (lib.setComponent && typeof lib.setComponent === 'function') {
        lib.setComponent(name, component);
      }
    });
  }
}

function isLemonade(obj: unknown): obj is {
  setComponent?: (name: string, component: unknown) => void;
} {
  return !!obj && typeof obj === 'object';
}
