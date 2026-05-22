import { vehicleDtos, routeDtos } from '../data/mockDatabase';
import { RouteRowFactory } from '../factories/routeRowFactory';
import { VehicleRowFactory } from '../factories/vehicleRowFactory';
import { RouteSearchStrategy, VehicleSearchStrategy } from '../strategies/searchStrategies';
import type { RouteRow, VehicleRow } from '../types/metrofloata';

type DashboardStats = {
  busesEnServicio: number;
  disponibilidadFlota: string;
  cumplimientoFrecuencia: string;
  alertasActivas: number;
};

class MetroFlotaService {
  private static instance: MetroFlotaService | null = null;

  private readonly vehicleRows: VehicleRow[];
  private readonly routeRows: RouteRow[];

  private constructor() {
    this.vehicleRows = VehicleRowFactory.createMany(vehicleDtos);
    this.routeRows = RouteRowFactory.createMany(routeDtos);
  }

  static getInstance(): MetroFlotaService {
    if (!MetroFlotaService.instance) {
      MetroFlotaService.instance = new MetroFlotaService();
    }
    return MetroFlotaService.instance;
  }

  getDashboardStats(): DashboardStats {
    return {
      busesEnServicio: 1245,
      disponibilidadFlota: '92.4%',
      cumplimientoFrecuencia: '88.7%',
      alertasActivas: 14,
    };
  }

  getVehicleRows(query: string = ''): VehicleRow[] {
    return new VehicleSearchStrategy().filter(this.vehicleRows, query);
  }

  getRouteRows(query: string = ''): RouteRow[] {
    return new RouteSearchStrategy().filter(this.routeRows, query);
  }
}

export const metroFlotaService = MetroFlotaService.getInstance();