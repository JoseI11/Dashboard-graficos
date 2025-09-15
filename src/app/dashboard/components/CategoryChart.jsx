"use client"
import React from 'react'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';

const CategoryChart = ({ ventas_categorias }) => {
    ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: {
                beginAtZero: true,
            },
        },
        plugins: { legend: { position: 'top' }, title: { display: true, text: 'Ventas por Categoría' } },
    };

    const chartData = {
        labels: ventas_categorias.map(item => item.categoria),
        datasets: [
            {
                label: 'Total de Ventas',
                data: ventas_categorias.map(item => item.cantidad_vendida),
                backgroundColor: 'rgba(53, 162, 235, 0.5)',
            },
        ],
    };
    return (
        <div className="relative w-full pt-[75%]"> {/* Proporción 4:3 */}
            <div className="absolute top-0 left-0 w-full h-full">
                <Bar options={options} data={chartData} />
            </div>
        </div>
    )


}
export default CategoryChart