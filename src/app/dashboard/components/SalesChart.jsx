import React from 'react'
import { Chart as ChartJS,PointElement,LineElement ,CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Line } from 'react-chartjs-2';
const SalesChart = ({ ventas_mensuales}) => {
    ChartJS.register(
        PointElement,
        CategoryScale,
        LinearScale,
        LineElement,
        BarElement,
        Title,
        Tooltip,
        Legend
    );
  const options = {
      responsive: true,
  maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Ventas Mensuales y Nuevos Clientes',
      },
    },
scales: {
      y: { // El eje Y principal para las ventas
        type: 'linear',
        display: true,
        position: 'left',
        title: {
          display: true,
          text: 'Ventas ($)',
        },
      },
      y1: { // El eje Y secundario para los clientes
        type: 'linear',
        display: true,
        position: 'right',
        grid: {
          drawOnChartArea: false, // Oculta la rejilla para este eje
        },
        title: {
          display: true,
          text: 'Nuevos Clientes',
        },
      },
    },
    
  };

 const data = {
    labels: ventas_mensuales.map(item => item.mes),
    datasets: [
    
        
      {
        label: 'Total de Ventas',
        data: ventas_mensuales.map(item => item.total_ventas),
        borderColor: 'rgb(53, 162, 235)',
        backgroundColor: 'rgba(53, 162, 235, 0.5)',
        yAxisID: 'y', // Asigna este dataset al eje Y principal
      },
      {
        label: 'Nuevos Clientes',
        data: ventas_mensuales.map(item => item.nuevos_clientes),
        borderColor: 'rgb(255, 99, 132)',
        backgroundColor: 'rgba(255, 99, 132, 0.5)',
        yAxisID: 'y1', // Asigna este dataset al eje Y secundario
      },
    ],
  };

    return (
     <div className="relative w-full pt-[56.25%]"> {/* Proporción 16:9 */}
      <div className="absolute top-0 left-0 w-full h-full">
        <Line options={options} data={data} />
      </div>
    </div>
  )
}

export default SalesChart
