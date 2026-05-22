export type VehicleState = 'Operativo' | 'En Taller' | 'Alerta';
export type RouteType = 'Troncal' | 'Expreso' | 'Alimentador';
export type RouteState = 'Activa' | 'En Revisión' | 'Suspendida';

export interface VehicleDto {
  plate: string;
  id: string;
  type: string;
  consortium: string;
  kilometers: number;
  state: VehicleState;
  lastMaintenanceISO: string;
}

export interface VehicleRow {
  plate: string;
  id: string;
  type: string;
  consortium: string;
  km: string;
  state: VehicleState;
  date: string;
}

export interface RouteDto {
  code: string;
  name: string;
  type: RouteType;
  stops: number;
  lengthKm: number;
  frequencyMin: number;
  buses: number;
  state: RouteState;
}

export interface RouteRow {
  code: string;
  name: string;
  type: RouteType;
  stops: number;
  length: string;
  frequency: string;
  buses: number;
  state: RouteState;
}