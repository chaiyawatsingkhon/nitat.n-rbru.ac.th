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

interface Graph02Data {
  release_year: number;
  sum_opening: string | number;
}

export default function BarChart02() {
  const [chartData, setChartData] = useState<Graph02Data[]>([]);

  useEffect(() => {
    fetch('/api/graph02')
      .then((res) => res.json())
      .then((data) => setChartData(data))
      .catch((err) => console.error('Error fetching graph02 data:', err));
  }, []);

  const data = {
    labels: chartData.map((item) => item.release_year),
    datasets: [
      {
        label: 'Opening Gross by Year',
        data: chartData.map((item) => Number(item.sum_opening)),
        backgroundColor: 'rgba(255, 99, 132, 0.6)',
        borderColor: 'rgb(255, 99, 132)',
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
        text: 'Total Opening Gross by Release Year (graph02)',
      },
    },
  };

  return (
    <div className="w-full max-w-3xl mx-auto p-4 bg-white rounded-lg shadow">
      <Bar options={options} data={data} />
    </div>
  );
}