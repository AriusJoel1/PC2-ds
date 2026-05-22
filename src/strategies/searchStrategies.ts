import type { RouteRow, VehicleRow } from '../types/metrofloata';

export interface SearchStrategy<T> {
  filter(rows: T[], query: string): T[];
}

const normalize = (value: string) => value.trim().toLowerCase();

export class VehicleSearchStrategy implements SearchStrategy<VehicleRow> {
  filter(rows: VehicleRow[], query: string): VehicleRow[] {
    const q = normalize(query);
    if (!q) return rows;

    return rows.filter((row) => {
      const searchable = [
        row.plate,
        row.id,
        row.type,
        row.consortium,
        row.state,
        row.km,
        row.date,
      ]
        .join(' ')
        .toLowerCase();

      return searchable.includes(q);
    });
  }
}

export class RouteSearchStrategy implements SearchStrategy<RouteRow> {
  filter(rows: RouteRow[], query: string): RouteRow[] {
    const q = normalize(query);
    if (!q) return rows;

    return rows.filter((row) => {
      const searchable = [
        row.code,
        row.name,
        row.type,
        String(row.stops),
        row.length,
        row.frequency,
        String(row.buses),
        row.state,
      ]
        .join(' ')
        .toLowerCase();

      return searchable.includes(q);
    });
  }
}