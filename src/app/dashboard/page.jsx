"use client";

import React, { useState } from 'react';
import data from '../../../public/data.json';
import SalesChart from './components/SalesChart';
import CategoryChart from './components/CategoryChart';
import ClientsChart from './components/ClientsChart';

const DashboardPage = () => {
  const [selectedYear, setSelectedYear] = useState('2025');
  const [categorySortOrder, setCategorySortOrder] = useState('cantidad_vendida');
  const [clientsFilter, setClientsFilter] = useState('all');

  const handleYearChange = (year) => {
    setSelectedYear(year);
  };

  const handleCategorySort = (order) => {
    setCategorySortOrder(order);
  };

  const handleClientsFilter = (filter) => {
    setClientsFilter(filter);
  };

  // --- LÓGICA DE FILTRADO Y ORDENACIÓN ---
  
  // 1. Datos para el gráfico de líneas (CORREGIDO: ventas_anuales)
  const ventasAnualesData = data.ventas_anuales[selectedYear];

  // 2. Lógica para el gráfico de barras (Ventas por Categoría) (CORREGIDO: ventas_por_categoria)
  const sortedCategories = [...data.ventas_por_categoria].sort((a, b) => {
    if (categorySortOrder === 'cantidad_vendida') {
      return b.cantidad_vendida - a.cantidad_vendida;
    } else {
      return a.categoria.localeCompare(b.categoria);
    }
  });

  // 3. Lógica para el gráfico de torta (Clientes por País) (CORREGIDO: clientes_por_pais)
  const sortedClients = [...data.clientes_por_pais].sort((a, b) => b.cantidad - a.cantidad);
  let filteredClients = sortedClients;

  if (clientsFilter === 'top3') {
    const top3 = sortedClients.slice(0, 3);
    const remaining = sortedClients.slice(3);
    const othersQuantity = remaining.reduce((sum, item) => sum + item.cantidad, 0);

    filteredClients = [...top3];
    if (othersQuantity > 0) {
      filteredClients.push({ pais: 'Otros', cantidad: othersQuantity });
    }
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-4xl font-bold mb-8 text-center">Dashboard de Ventas</h1>
      
      {/* Filtro para el Gráfico de Líneas */}
      <div className="mb-6 flex justify-center items-center gap-4">
        <span className="font-semibold text-lg">Filtrar por año:</span>
        <button
          onClick={() => handleYearChange('2024')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${selectedYear === '2024' ? 'bg-blue-600 text-white' : 'bg-gray-200 hover:bg-gray-300'}`}
        >2024</button>
        <button
          onClick={() => handleYearChange('2025')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${selectedYear === '2025' ? 'bg-blue-600 text-white' : 'bg-gray-200 hover:bg-gray-300'}`}
        >2025</button>
      </div>

      {/* Contenedor principal de la cuadrícula */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white p-6 rounded-lg ">
            <SalesChart ventas_mensuales={ventasAnualesData} />
          </div>
        </div>
        
        {/* Gráfico de Barras con Filtros de Ordenación */}
        <div className="bg-white p-6 rounded-lg ">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Ventas por Categoría</h2>
            <div className="flex gap-2">
              <button
                onClick={() => handleCategorySort('cantidad_vendida')}
                className={`px-3 py-1 rounded-lg text-sm transition-colors ${categorySortOrder === 'cantidad_vendida' ? 'bg-blue-600 text-white' : 'bg-gray-200 hover:bg-gray-300'}`}
              >Más vendidos</button>
              <button
                onClick={() => handleCategorySort('categoria')}
                className={`px-3 py-1 rounded-lg text-sm transition-colors ${categorySortOrder === 'categoria' ? 'bg-blue-600 text-white' : 'bg-gray-200 hover:bg-gray-300'}`}
              >Alfabéticamente</button>
            </div>
          </div>
          <CategoryChart ventas_categorias={sortedCategories} />
        </div>
        
        {/* Gráfico de Torta con Filtro de Top N */}
        <div className="bg-white p-6 rounded-lg ">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Clientes por País</h2>
            <select
              onChange={(e) => handleClientsFilter(e.target.value)}
              className="p-2 border rounded-lg text-sm"
              value={clientsFilter}
            >
              <option value="all">Todos</option>
              <option value="top3">Top 3 Países</option>
            </select>
          </div>
          <ClientsChart clientes_paises={filteredClients} />
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;