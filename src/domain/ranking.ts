import type { PriceTier, SortBy, StationListItem } from '../types';

export function makeTierFn(prices: number[]): (price: number) => PriceTier {
  const sorted = [...prices].sort((a, b) => a - b);
  const n = sorted.length;
  if (n <= 1 || sorted[0] === sorted[n - 1]) {
    return () => 't3';
  }
  const tiers: PriceTier[] = ['t1', 't2', 't3', 't4', 't5'];
  return (price: number): PriceTier => {
    let r = 0;
    while (r < n && (sorted[r] as number) < price) r++;
    const idx = n < 5 ? Math.round((4 * r) / (n - 1)) : Math.floor((5 * r) / n);
    return tiers[Math.min(4, Math.max(0, idx))] as PriceTier;
  };
}

function compareDistance(a: number | null, b: number | null): number {
  if (a === null && b === null) return 0;
  if (a === null) return 1;
  if (b === null) return -1;
  return a - b;
}

function compareIdAndBrand(a: StationListItem, b: StationListItem): number {
  const brand = a.station.brand.localeCompare(b.station.brand);
  if (brand !== 0) return brand;
  return a.station.id < b.station.id ? -1 : a.station.id > b.station.id ? 1 : 0;
}

function compareId(a: StationListItem, b: StationListItem): number {
  return a.station.id < b.station.id ? -1 : a.station.id > b.station.id ? 1 : 0;
}

export function sortItems(items: StationListItem[], sortBy: SortBy): StationListItem[] {
  const copy = [...items];
  if (sortBy === 'price') {
    return copy.sort(
      (a, b) =>
        a.price - b.price ||
        compareDistance(a.distanceKm, b.distanceKm) ||
        compareIdAndBrand(a, b),
    );
  }
  return copy.sort(
    (a, b) =>
      compareDistance(a.distanceKm, b.distanceKm) ||
      a.price - b.price ||
      compareId(a, b),
  );
}
