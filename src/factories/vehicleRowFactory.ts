import type { VehicleDto, VehicleRow } from '../types/metrofloata';

export class VehicleRowFactory {
  static create(dto: VehicleDto): VehicleRow {
    return {
      plate: dto.plate,
      id: dto.id,
      type: dto.type,
      consortium: dto.consortium,
      km: `${dto.kilometers.toLocaleString('es-PE')} km`,
      state: dto.state,
      date: new Date(dto.lastMaintenanceISO).toLocaleDateString('es-PE'),
    };
  }

  static createMany(dtos: VehicleDto[]): VehicleRow[] {
    return dtos.map((dto) => this.create(dto));
  }
}
