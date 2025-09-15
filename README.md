# Dashboard de Gráficos

Este proyecto es un dashboard interactivo construido con Next.js y React, que muestra información de ventas y clientes a través de gráficos utilizando [react-chartjs-2](https://github.com/reactchartjs/react-chartjs-2) y [Chart.js](https://www.chartjs.org/).

## Características

- **Ventas mensuales y nuevos clientes:** Gráfico de líneas con doble eje Y.
- **Ventas por categoría:** Gráfico de barras.
- **Clientes por país:** Gráfico de pastel.
- Filtros interactivos para año, orden de categorías y agrupación de países.

## Estructura de Carpetas

```
src/
  app/
    dashboard/
      components/
        SalesChart.jsx
        CategoryChart.jsx
        ClientsChart.jsx
      page.jsx
public/
  data.json
```

## Instalación

1. Clona el repositorio:
   ```sh
   git clone <url-del-repo>
   cd Dashboard-graficos
   ```

2. Instala las dependencias:
   ```sh
   npm install
   ```

3. Inicia el servidor de desarrollo:
   ```sh
   npm run dev
   ```

4. Abre [http://localhost:3000/dashboard](http://localhost:3000/dashboard) en tu navegador.

## Estructura de los Datos

El archivo [`public/data.json`](public/data.json) contiene la información de ventas y clientes, con la siguiente estructura:

```json
{
  "ventas_anuales": {
    "2024": [ { "mes": "Enero", "total_ventas": 48000, "nuevos_clientes": 105 }, ... ],
    "2025": [ ... ]
  },
  "ventas_por_categoria": [
    { "categoria": "Electrónica", "cantidad_vendida": 4500 }, 
  ],
  "clientes_por_pais": [
    { "pais": "Argentina", "cantidad": 1800 }, 
  ]
}
```

## Componentes Principales

- [`SalesChart`](src/app/dashboard/components/SalesChart.jsx): Gráfico de líneas para ventas y nuevos clientes.
- [`CategoryChart`](src/app/dashboard/components/CategoryChart.jsx): Gráfico de barras para ventas por categoría.
- [`ClientsChart`](src/app/dashboard/components/ClientsChart.jsx): Gráfico de pastel para clientes por país.
- [`DashboardPage`](src/app/dashboard/page.jsx): Página principal del dashboard, maneja los filtros y pasa los datos a los componentes de gráficos.


## Personalización

Puedes modificar el archivo [`public/data.json`](public/data.json) para actualizar los datos que se muestran en los gráficos.

## Autor

José Imhoff