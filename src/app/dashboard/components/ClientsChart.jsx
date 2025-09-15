import React from 'react'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';
const ClientsChart = ({ clientes_paises }) => {
  ChartJS.register(ArcElement, Tooltip, Legend);
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Clientes por País',
      },
    },
  };
  const data = {
    labels: clientes_paises.map(item => item.pais),
    datasets: [
      {
        label: 'Clientes por País',
        data: clientes_paises.map(item => item.cantidad),
        backgroundColor: [
          'rgba(255, 99, 132, 0.5)',
          'rgba(54, 162, 235, 0.5)',
          'rgba(255, 206, 86, 0.5)',
          'rgba(75, 192, 192, 0.5)',
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(255, 206, 86, 1)',
          'rgba(75, 192, 192, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };

  return (

     <div className="relative w-full pt-[75%]"> {/* Proporción 4:3 */}
            <div className="absolute top-0 left-0 w-full h-full">
              <Pie options={options} data={data} />
            </div>
    </div>
 
 
  )
}

export default ClientsChart
