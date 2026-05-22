import type { RouteDto, VehicleDto } from '../types/metrofloata';

export const vehicleDtos: VehicleDto[] = [
  {
    plate: 'A2F-741',
    id: 'ART-1042',
    type: 'Bus Articulado',
    consortium: 'Lima Vías Express',
    kilometers: 145230,
    state: 'Operativo',
    lastMaintenanceISO: '2023-10-12',
  },
  {
    plate: 'B4C-129',
    id: 'ALI-802',
    type: 'Alimentador',
    consortium: 'Transvial Lima',
    kilometers: 89450,
    state: 'En Taller',
    lastMaintenanceISO: '2023-10-24',
  },
  {
    plate: 'C1P-882',
    id: 'ART-2015',
    type: 'Bus Articulado',
    consortium: 'Perú Masivo',
    kilometers: 210050,
    state: 'Alerta',
    lastMaintenanceISO: '2023-06-05',
  },
];

export const routeDtos: RouteDto[] = [
  {
    code: 'TR-A',
    name: 'Ruta A — Naranjal ↔ Matellini',
    type: 'Troncal',
    stops: 38,
    lengthKm: 33.2,
    frequencyMin: 3,
    buses: 62,
    state: 'Activa',
  },
  {
    code: 'TR-B',
    name: 'Ruta B — Naranjal ↔ Ramón Castilla',
    type: 'Troncal',
    stops: 31,
    lengthKm: 29.7,
    frequencyMin: 4,
    buses: 54,
    state: 'Activa',
  },
  {
    code: 'EX-02',
    name: 'Expreso 2 — Norte ↔ Centro',
    type: 'Expreso',
    stops: 12,
    lengthKm: 18.4,
    frequencyMin: 8,
    buses: 18,
    state: 'En Revisión',
  },
  {
    code: 'AL-11',
    name: 'Alimentador 11 — UNI ↔ Plaza Norte',
    type: 'Alimentador',
    stops: 16,
    lengthKm: 14.1,
    frequencyMin: 10,
    buses: 12,
    state: 'Activa',
  },
];