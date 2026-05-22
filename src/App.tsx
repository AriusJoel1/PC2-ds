import { useState } from 'react';
import {
  Bell,
  BusFront,
  CircleAlert,
  Filter,
  HelpCircle,
  Home,
  MapPinned,
  Menu,
  Plus,
  Search,
  Settings,
  SignalHigh,
  UserCircle2,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import { metroFlotaService } from './services/metroFlotaService';
import type { RouteRow, VehicleRow } from './types/metrofloata';

const navItems = [
  { id: 'inicio', label: 'Inicio', icon: Home },
  { id: 'flota', label: 'Flota', icon: BusFront },
  { id: 'rutas', label: 'Rutas', icon: MapPinned },
  { id: 'monitoreo', label: 'Monitoreo', icon: SignalHigh },
] as const;

const weeklyData = [
  { day: 'Lun', operativa: 72, mantenimiento: 28 },
  { day: 'Mar', operativa: 78, mantenimiento: 22 },
  { day: 'Mié', operativa: 68, mantenimiento: 32 },
  { day: 'Jue', operativa: 82, mantenimiento: 18 },
  { day: 'Vie', operativa: 63, mantenimiento: 37 },
  { day: 'Sáb', operativa: 57, mantenimiento: 43 },
  { day: 'Dom', operativa: 52, mantenimiento: 48 },
];

const alerts = [
  { title: 'Falla Motor - Bus 4022', text: 'Ruta troncal Sur. Detenido en Estación Central.', time: 'Hace 12 min', tone: 'danger' },
  { title: 'Desvío Ruta B', text: 'Congestión severa en Av. Principal. Retraso est. 15 min.', time: 'Hace 28 min', tone: 'warning' },
  { title: 'Pérdida señal GPS', text: 'Unidad 1055 no reporta posición hace 5 minutos.', time: 'Hace 45 min', tone: 'danger' },
] as const;

const quickActions = [
  { icon: BusFront, label: 'Asignar flota' },
  { icon: Settings, label: 'Orden mant.' },
  { icon: MapPinned, label: 'Mapa en vivo' },
  { icon: Filter, label: 'Filtros' },
];

const routeCompliance = [
  { name: 'Ruta B', value: 98, color: '#0f172a' },
  { name: 'Ruta A', value: 95, color: '#123b70' },
  { name: 'Ruta C', value: 72, color: '#d4a15d' },
  { name: 'Ruta E8', value: 65, color: '#b91c1c' },
];

const stops = [
  { name: 'Estación Tomás Valle (Actual)', time: 'Salida: 14:32', active: true },
  { name: 'Estación Honorio Delgado', time: 'Llegada en 2 min', active: false },
  { name: 'Estación UNI', time: 'Llegada en 4 min', active: false },
];

const mapMarkers = [
  { left: '50%', top: '18%' },
  { left: '48%', top: '31%' },
  { left: '46%', top: '45%' },
  { left: '43%', top: '60%' },
  { left: '41%', top: '75%' },
];

function App() {
  const [section, setSection] = useState<'inicio' | 'flota' | 'rutas' | 'monitoreo'>('inicio');
  const [search, setSearch] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState<'U-4022' | 'U-208'>('U-4022');

  const vehicleRows = metroFlotaService.getVehicleRows(search);
  const routeRows = metroFlotaService.getRouteRows(search);
  const dashboard = metroFlotaService.getDashboardStats();

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <BusFront size={22} />
          </div>
          <div>
            <div className="brand-title">MetroFlota</div>
            <div className="brand-subtitle">Gestión Municipal</div>
          </div>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = section === item.id;
            return (
              <button
                key={item.id}
                className={`nav-item ${active ? 'active' : ''}`}
                onClick={() => setSection(item.id)}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="status-box">
            <div className="status-title">
              <CircleAlert size={14} />
              Estado del sistema
            </div>
            <p>Datos de demostración para el prototipo visual.</p>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-btn mobile-only">
              <Menu size={20} />
            </button>

            <div className="search-wrap">
              <Search size={16} className="search-icon" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="search-input"
                placeholder={
                  section === 'flota'
                    ? 'Buscar vehículo por placa, consorcio...'
                    : section === 'rutas'
                      ? 'Buscar ruta por código, nombre...'
                      : 'Buscar...'
                }
              />
            </div>
          </div>

          <div className="topbar-right">
            <button className="icon-btn">
              <Bell size={17} />
            </button>
            <button className="icon-btn">
              <HelpCircle size={17} />
            </button>
            <div className="avatar">
              <UserCircle2 size={18} />
            </div>
          </div>
        </header>

        {section === 'inicio' && (
          <DashboardPage dashboard={dashboard} />
        )}

        {section === 'flota' && (
          <FleetPage rows={vehicleRows} />
        )}

        {section === 'rutas' && (
          <RoutesPage rows={routeRows} />
        )}

        {section === 'monitoreo' && (
          <MonitoringPage
            selectedVehicle={selectedVehicle}
            onSelectVehicle={setSelectedVehicle}
          />
        )}
      </main>
    </div>
  );
}

function DashboardPage({
  dashboard,
}: {
  dashboard: {
    busesEnServicio: number;
    disponibilidadFlota: string;
    cumplimientoFrecuencia: string;
    alertasActivas: number;
  };
}) {
  return (
    <div className="page page-dashboard">
      <section className="card hero-card">
        <div className="hero-head">
          <div>
            <h1 className="page-title">Panel de Control Ejecutivo</h1>
            <p className="page-subtitle">Resumen operativo del sistema integrado de transporte.</p>
          </div>

          <div className="hero-actions">
            <button className="btn btn-ghost">Descargar Reporte</button>
            <button className="btn btn-primary">+ Nueva Directiva</button>
          </div>
        </div>

        <div className="kpi-grid">
          <KpiCard
            title="Buses en servicio"
            value={String(dashboard.busesEnServicio).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
            delta="+24 hoy"
            subtitle="81% de la flota total"
            accent="blue"
          />
          <KpiCard
            title="Disponibilidad flota"
            value={dashboard.disponibilidadFlota}
            delta="+1.2%"
            subtitle="Tendencia semanal"
            accent="green"
          />
          <KpiCard
            title="Cumplimiento frecuencia"
            value={dashboard.cumplimientoFrecuencia}
            delta="+0.5%"
            subtitle="Nivel de servicio óptimo"
            accent="indigo"
          />
          <KpiCard
            title="Alertas activas"
            value={String(dashboard.alertasActivas)}
            delta="5 críticas"
            subtitle="2 Motivos • 8 Ruta • +3"
            accent="red"
          />
        </div>
      </section>

      <div className="dashboard-grid">
        <section className="card chart-card">
          <div className="section-head">
            <div>
              <h2>Disponibilidad Semanal</h2>
              <p>Flota operativa vs en mantenimiento</p>
            </div>
            <div className="legend">
              <span><i className="legend-dot dark" />Flota Operativa</span>
              <span><i className="legend-dot light" />En Mantenimiento</span>
            </div>
          </div>

          <div className="chart-box">
            <ResponsiveContainer width="100%" height={310}>
              <AreaChart data={weeklyData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="operativa" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopOpacity={0.28} />
                    <stop offset="95%" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="operativa" stroke="#0f172a" strokeWidth={2} fill="url(#operativa)" />
                <Area type="monotone" dataKey="mantenimiento" stroke="#94a3b8" strokeWidth={2} fillOpacity={0} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="card alerts-card">
          <div className="section-head">
            <div>
              <h2>Alertas Críticas</h2>
              <p>Eventos relevantes en tiempo real</p>
            </div>
            <button className="link-btn">Ver todas</button>
          </div>

          <div className="alerts-list">
            {alerts.map((item) => (
              <article key={item.title} className={`alert-item ${item.tone}`}>
                <div className="alert-icon">
                  <CircleAlert size={16} />
                </div>
                <div className="alert-content">
                  <div className="alert-title">{item.title}</div>
                  <div className="alert-text">{item.text}</div>
                  <div className="alert-time">{item.time}</div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      <div className="dashboard-grid second">
        <section className="card compliance-card">
          <div className="section-head">
            <div>
              <h2>Cumplimiento por Ruta (Top / Bottom 3)</h2>
              <p>Rendimiento por servicio</p>
            </div>
          </div>

          <div className="compliance-list">
            {routeCompliance.map((r) => (
              <div key={r.name} className="compliance-row">
                <div className="compliance-row-head">
                  <span>{r.name}</span>
                  <span>{r.value}%</span>
                </div>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: `${r.value}%`, background: r.color }} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="card quick-card">
          <div className="section-head">
            <div>
              <h2>Accesos Rápidos</h2>
              <p>Atajos del operador</p>
            </div>
          </div>

          <div className="quick-grid">
            {quickActions.map((item) => {
              const Icon = item.icon;
              return (
                <button key={item.label} className="quick-item">
                  <div className="quick-icon">
                    <Icon size={18} />
                  </div>
                  <div className="quick-label">{item.label}</div>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}

function KpiCard({
  title,
  value,
  delta,
  subtitle,
  accent,
}: {
  title: string;
  value: string;
  delta: string;
  subtitle: string;
  accent: 'blue' | 'green' | 'indigo' | 'red';
}) {
  return (
    <article className="kpi-card">
      <div className="kpi-top">
        <span className="kpi-label">{title}</span>
        <span className={`dot dot-${accent}`} />
      </div>
      <div className="kpi-row">
        <div className="kpi-value">{value}</div>
        <div className="kpi-delta">{delta}</div>
      </div>
      <div className="kpi-bar">
        <div className={`kpi-fill kpi-fill-${accent}`} />
      </div>
      <p className="kpi-subtitle">{subtitle}</p>
    </article>
  );
}

function FleetPage({ rows }: { rows: VehicleRow[] }) {
  return (
    <div className="page">
      <section className="card table-card">
        <div className="section-head">
          <div>
            <h1 className="page-title">Gestión de Flota Vehicular</h1>
            <p className="page-subtitle">
              Monitoreo y administración del parque automotor del sistema metropolitano.
            </p>
          </div>

          <button className="btn btn-primary">
            <Plus size={16} />
            Nuevo Vehículo
          </button>
        </div>

        <div className="filters-row">
          <div className="select-like">Todos los consorcios</div>
          <div className="select-like">Todos los estados</div>
          <div className="select-like">Todos los tipos</div>
          <button className="btn btn-ghost">Limpiar</button>
          <button className="btn btn-primary dark">Aplicar Filtros</button>
        </div>

        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Placa / ID</th>
                <th>Tipo</th>
                <th>Consorcio</th>
                <th>Kilometraje</th>
                <th>Estado</th>
                <th>Últ. mantenimiento</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {rows.map((row) => (
                <tr key={row.plate}>
                  <td>
                    <div className="cell-main">{row.plate}</div>
                    <div className="cell-sub">ID: {row.id}</div>
                  </td>
                  <td>{row.type}</td>
                  <td>{row.consortium}</td>
                  <td>
                    <div className="km-cell">
                      <span>{row.km}</span>
                      <div className="km-bar">
                        <div
                          className={`km-fill ${
                            row.state === 'Operativo' ? 'ok' : row.state === 'En Taller' ? 'warn' : 'bad'
                          }`}
                        />
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={`status-pill ${row.state.toLowerCase().replace(' ', '-')}`}>
                      {row.state}
                    </span>
                  </td>
                  <td>{row.date}</td>
                  <td>
                    <button className="more-btn">⋯</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="table-footer">
          <span>Mostrando {rows.length} vehículos</span>
          <div className="pagination">
            <button className="page-btn">‹</button>
            <button className="page-btn active">1</button>
            <button className="page-btn">2</button>
            <button className="page-btn">3</button>
            <span>...</span>
            <button className="page-btn">›</button>
          </div>
        </div>
      </section>
    </div>
  );
}

function RoutesPage({ rows }: { rows: RouteRow[] }) {
  return (
    <div className="page">
      <section className="card table-card">
        <div className="section-head">
          <div>
            <h1 className="page-title">Gestión de Rutas</h1>
            <p className="page-subtitle">
              Control de rutas troncales, expresas y alimentadoras.
            </p>
          </div>

          <button className="btn btn-primary">
            <Plus size={16} />
            Nueva Ruta
          </button>
        </div>

        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Código</th>
                <th>Nombre</th>
                <th>Tipo</th>
                <th>Paradas</th>
                <th>Longitud</th>
                <th>Frecuencia</th>
                <th>Buses</th>
                <th>Estado</th>
              </tr>
            </thead>

            <tbody>
              {rows.map((row) => (
                <tr key={row.code}>
                  <td>
                    <div className="cell-main">{row.code}</div>
                  </td>
                  <td>{row.name}</td>
                  <td>{row.type}</td>
                  <td>{row.stops}</td>
                  <td>{row.length}</td>
                  <td>{row.frequency}</td>
                  <td>{row.buses}</td>
                  <td>
                    <span className={`status-pill ${row.state.toLowerCase().replace(' ', '-')}`}>
                      {row.state}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function MonitoringPage({
  selectedVehicle,
  onSelectVehicle,
}: {
  selectedVehicle: 'U-4022' | 'U-208';
  onSelectVehicle: (value: 'U-4022' | 'U-208') => void;
}) {
  return (
    <div className="page monitor-layout">
      <section className="card monitor-map-card">
        <div className="monitor-head">
          <div className="route-switch">
            <button className="route-btn active">Ruta Troncal</button>
            <button className="route-btn">Alimentadores</button>
          </div>

          <div className="small-search">
            <Search size={14} />
            <input placeholder="Buscar unidad..." />
          </div>
        </div>

        <div className="map-card">
          <div className="map-tabs">
            <button className="map-tab active">Mapa</button>
            <button className="map-tab">Satélite</button>
            <button className="map-tab">Tráfico</button>
          </div>

          <div className="map-search">
            <Search size={14} />
            <input placeholder="Buscar unidad..." />
          </div>

          <div className="map-background">
            <svg viewBox="0 0 1000 1000" className="map-svg">
              <defs>
                <filter id="blur">
                  <feGaussianBlur stdDeviation="1.1" />
                </filter>
              </defs>

              {Array.from({ length: 38 }).map((_, i) => (
                <g key={i} stroke="#c8d3e3" strokeWidth="2" opacity={i % 2 === 0 ? 0.8 : 0.45}>
                  <line x1={(i * 37) % 1000} y1={0} x2={(i * 37) % 1000} y2={1000} />
                  <line x1={0} y1={(i * 28) % 1000} x2={1000} y2={(i * 28) % 1000} />
                </g>
              ))}

              <path
                d="M500 120 C470 220, 430 360, 480 500 C520 610, 535 720, 500 880"
                stroke="#123b70"
                strokeWidth="16"
                fill="none"
                strokeLinecap="round"
                filter="url(#blur)"
                opacity="0.9"
              />
              <path
                d="M500 120 C470 220, 430 360, 480 500 C520 610, 535 720, 500 880"
                stroke="#5b59f0"
                strokeWidth="9"
                fill="none"
                strokeLinecap="round"
              />
            </svg>

            {mapMarkers.map((m, idx) => (
              <div
                key={idx}
                className="bus-dot"
                style={{ left: m.left, top: m.top }}
              />
            ))}

            <div className="floating-timebox">
              <div>4 min</div>
              <span>2 km</span>
            </div>

            <div className="floating-legend">
              <div className="legend-title">Estado de Flota</div>
              <div className="legend-line">
                <span className="legend-bullet green" />
                En ruta (245)
              </div>
              <div className="legend-line">
                <span className="legend-bullet amber" />
                Retraso (12)
              </div>
              <div className="legend-line">
                <span className="legend-bullet red" />
                Detenido (4)
              </div>
            </div>
          </div>
        </div>
      </section>

      <aside className="monitor-side">
        <section className="card detail-card">
          <h2>Detalles de Unidad</h2>
          <p className="detail-subtitle">Selección Activa</p>

          <div className="unit-card">
            <div className="unit-top">
              <div className="unit-icon">
                <BusFront size={22} />
              </div>
              <div>
                <div className="unit-name">{selectedVehicle}</div>
                <div className="unit-route">Ruta Tronc. B • Exp. Norte</div>
              </div>
            </div>
            <div className="unit-status">EN RUTA</div>
          </div>

          <div className="mini-grid">
            <div className="mini-card">
              <span>Velocidad</span>
              <strong>64<small> km/h</small></strong>
            </div>

            <div className="mini-card">
              <span>Ocupación</span>
              <strong>65<small>%</small></strong>
            </div>
          </div>

          <div className="mini-card conductor">
            <span>Conductor</span>
            <strong>Roberto Salazar</strong>
            <small>ID: 88492-C</small>
          </div>

          <div className="stops-card">
            <span>Próximas paradas</span>
            <div className="stops-list">
              {stops.map((stop) => (
                <div key={stop.name} className="stop-item">
                  <div className={`stop-dot ${stop.active ? 'active' : ''}`} />
                  <div className="stop-content">
                    <strong>{stop.name}</strong>
                    <div className={stop.active ? 'stop-meta active' : 'stop-meta'}>
                      {stop.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button className="btn btn-primary full">Contactar Unidad</button>
        </section>

        <section className="card route-card">
          <div className="section-head compact">
            <h2>Vista de Ruta</h2>
            <button className="link-btn">Ver Ruta Completa</button>
          </div>

          <div className="route-preview">
            <div className="route-preview-inner">
              <MapPinned size={34} />
              <span>Mapa de ruta resumida</span>
            </div>
          </div>
        </section>

        <section className="card vehicle-toggle-card">
          <div className="toggle-row">
            <button
              className={`vehicle-toggle ${selectedVehicle === 'U-4022' ? 'active' : ''}`}
              onClick={() => onSelectVehicle('U-4022')}
            >
              U-4022
            </button>
            <button
              className={`vehicle-toggle ${selectedVehicle === 'U-208' ? 'active' : ''}`}
              onClick={() => onSelectVehicle('U-208')}
            >
              U-208
            </button>
          </div>
        </section>
      </aside>
    </div>
  );
}

export default App;