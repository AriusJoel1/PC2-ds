# Patrones de Diseño Creacionales Aplicados al Proyecto MetroFlota

## Tecnologías
- React
- TypeScript
- Vite

## Instalación
npm install
npm run dev


### Introducción

Los patrones de diseño son soluciones reutilizables para problemas comunes en el desarrollo de software.  
Permiten construir aplicaciones más organizadas, mantenibles y escalables.

En el proyecto **MetroFlota**, se implementaron patrones creacionales para mejorar:

- La organización del código.
- La reutilización de componentes.
- La separación de responsabilidades.
- La facilidad de mantenimiento.
- La escalabilidad del sistema.


### ¿Qué son los Patrones Creacionales?

Los patrones creacionales se encargan de controlar y abstraer la creación de objetos.

Su objetivo principal es:

- encapsular la lógica de creación,
- evitar código repetitivo,
- desacoplar componentes,
- y facilitar futuras expansiones.


### Patrones Implementados en MetroFlota

En el proyecto se implementaron los siguientes patrones:

1. Singleton Pattern
2. Factory Method Pattern
3. Strategy Pattern


### 1. Singleton Pattern

### Definición

El patrón Singleton garantiza que una clase tenga una única instancia durante toda la ejecución de la aplicación y proporciona un punto global de acceso a dicha instancia.



### ¿Por qué se usa?

Este patrón se utiliza cuando:

- solo debe existir un objeto,
- se necesita centralizar información,
- se quiere evitar múltiples instancias innecesarias.

Ejemplos reales:

- conexión a base de datos,
- gestor de configuración,
- servicios globales,
- manejo de sesiones.


### Aplicación en MetroFlota

En MetroFlota se utilizó para implementar el servicio principal del sistema:

- gestión de flota,
- obtención de vehículos,
- obtención de rutas,
- centralización de datos.

Esto evita crear múltiples servicios duplicados.


### Imagen 1 — Singleton Pattern

![Singleton Pattern](./patron1.png)



### Explicación Técnica

### private static instance

Almacena la única instancia existente.


### private constructor()

Evita que otras clases puedan crear objetos directamente usando:

```ts
new MetroFlotaService()
```


### getInstance()

Controla la creación de la instancia.

Si no existe:
- la crea.

Si ya existe:
- devuelve la misma.



### Beneficios obtenidos

- Centralización de datos.
- Evita duplicación de servicios.
- Mejor mantenimiento.
- Arquitectura más limpia.
- Fácil integración futura con backend real.


### 2. Factory Method Pattern

### Definición

El patrón Factory Method encapsula la creación de objetos y delega dicha responsabilidad a una clase especializada llamada Factory.


### ¿Por qué se usa?

Permite:

- desacoplar la lógica de creación,
- evitar repetir objetos manualmente,
- facilitar la escalabilidad,
- permitir nuevos tipos fácilmente.


### Aplicación en MetroFlota

En MetroFlota se utilizó para crear:

- vehículos,
- rutas.

Sin necesidad de construir objetos manualmente en múltiples lugares.



### Imagen 2 — Factory Method Pattern

![Patrón para vehiculos](./patron2.png)

![Patrón para rutas](./patron21.png)

### Explicación Técnica

### createVehicle()

Encapsula la creación de vehículos.

En vez de:

```ts
const vehicle = {
  plate: 'ABC',
  type: 'Bus'
}
```

se utiliza:

```ts
VehicleFactory.createVehicle(data)
```



### Beneficios obtenidos

- Código más limpio.
- Menos repetición.
- Fácil validación futura.
- Escalabilidad.
- Mejor mantenimiento.



### 3. Strategy Pattern

### Definición

El patrón Strategy permite definir diferentes algoritmos o estrategias y cambiar dinámicamente entre ellas sin modificar el código principal.


### ¿Por qué se usa?

Se utiliza cuando:

- existen múltiples formas de realizar una operación,
- se quiere evitar muchos if/else,
- se desea flexibilidad.



### Aplicación en MetroFlota

En MetroFlota se utilizó para implementar:

- búsqueda dinámica,
- filtrado reactivo,
- diferentes estrategias de búsqueda.



### Imagen 3 — Strategy Pattern



![Patrón 3](./patron3.png)


### VehicleSearchStrategy

Implementa la lógica específica de búsqueda para vehículos.



### useMemo()

Optimiza el rendimiento evitando recalcular el filtrado innecesariamente.


### Beneficios obtenidos

- Código desacoplado.
- Fácil agregar nuevas estrategias.
- Mejor organización.
- Mayor mantenibilidad.
- Filtrado optimizado.


### Tipado de Datos

El proyecto utiliza TypeScript para garantizar seguridad de tipos.


### VehicleRow

```ts
export type VehicleRow = {
  plate: string;
  id: string;
  type: string;
  consortium: string;
  km: string;
  state: 'Operativo' | 'En Taller' | 'Alerta';
  date: string;
};
```



### Beneficios

- Validación en tiempo de desarrollo.
- Prevención de errores.
- Mejor autocompletado.
- Código más robusto.


### RouteRow

```ts
export type RouteRow = {
  code: string;
  name: string;
  type: 'Troncal' | 'Expreso' | 'Alimentador';
  stops: number;
  length: string;
  frequency: string;
  buses: number;
  state: 'Activa' | 'En Revisión' | 'Suspendida';
};
```


### Filtrado Reactivo con useMemo

### Implementación

```ts
const filteredRows = useMemo(() => {
  const q = search.toLowerCase().trim();

  if (!q) return vehicleRows;

  return vehicleRows.filter((row) => {
    return (
      row.plate.toLowerCase().includes(q) ||
      row.id.toLowerCase().includes(q) ||
      row.type.toLowerCase().includes(q) ||
      row.consortium.toLowerCase().includes(q) ||
      row.state.toLowerCase().includes(q)
    );
  });
}, [search]);
```

### Explicación

### useMemo

Memoriza el resultado del filtrado para evitar cálculos innecesarios.


### Funcionamiento

Cuando:

- cambia `search`,
- React recalcula el filtro.

Si no cambia:
- reutiliza el resultado anterior.

### Ventajas

- Mejor rendimiento.
- Menos renders innecesarios.
- Mayor eficiencia.


### Arquitectura General

El proyecto sigue una arquitectura modular:

```txt
src/
│
├── components/
├── pages/
├── services/
├── factories/
├── strategies/
├── data/
└── styles/
```

---

### Beneficios de la Arquitectura

- Separación de responsabilidades.
- Escalabilidad.
- Mantenimiento sencillo.
- Reutilización de componentes.
- Código limpio.


### Conclusiones

La implementación de patrones creacionales permitió construir una aplicación:

- más organizada,
- escalable,
- mantenible,
- reutilizable,
- y preparada para futuras integraciones backend.

Los patrones implementados ayudaron a desacoplar responsabilidades y mejorar la calidad del código del sistema MetroFlota.


### Patrones Utilizados

| Patrón | Uso |
|---|---|
| Singleton | Servicio global del sistema |
| Factory Method | Creación de vehículos y rutas |
| Strategy | Filtrado y búsqueda dinámica |


### Tecnologías Utilizadas

- React
- TypeScript
- Vite
- CSS Modules
- Lucide Icons


