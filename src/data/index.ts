export * from './types';
export * from './sources';
export * from './cities';

import type { City } from './types';
import { cityIndex } from './cities';

export const cityNumberLabel = (city: City): string =>
  String(cityIndex(city.slug) + 1).padStart(2, '0');
