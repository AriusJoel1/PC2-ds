import type { RouteDto, RouteRow } from '../types/metrofloata';

export class RouteRowFactory {
  static create(dto: RouteDto): RouteRow {
    return {
      code: dto.code,
      name: dto.name,
      type: dto.type,
      stops: dto.stops,
      length: `${dto.lengthKm.toFixed(1)} km`,
      frequency: `${dto.frequencyMin} min`,
      buses: dto.buses,
      state: dto.state,
    };
  }

  static createMany(dtos: RouteDto[]): RouteRow[] {
    return dtos.map((dto) => this.create(dto));
  }
}