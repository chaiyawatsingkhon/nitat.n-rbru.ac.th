'use client';

import { useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface Graph03Data {
  title: string;
  opening: string | number;
  total_gross: string | number;
}

export default function BarChart03() {
  const [chartData, setChartData] = useState<Graph03Data[]>([]);

  useEffect(() => {
    fetch('/api/graph03')
      .then((res) => res.json())
      .then((data) => setChartData(data))
      .catch((err) => console.error('Error fetching graph03 data:', err));
  }, []);

  const data = {
    labels: chartData.map((item) => item.title),
    datasets: [
      {
        label: 'Total Gross',
        data: chartData.map((item) => Number(item.total_gross)),
        backgroundColor: 'rgba(75, 192, 192, 0.6)',
        borderColor: 'rgb(75, 192, 192)',
        borderWidth: 1,
      },
      {
        label: 'Opening',
        data: chartData.map((item) => Number(item.opening)),
        backgroundColor: 'rgba(255, 206, 86, 0.6)',
        borderColor: 'rgb(255, 206, 86)',
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: 'top' as const },
      title: {
        display: true,
        text: 'Top 5 Movies by Total Gross (graph03)',
      },
    },
  };

  return (
    <div className="w-full max-w-3xl mx-auto p-4 bg-white rounded-lg shadow">
      <Bar options={options} data={data} />
    </div>
  );
}