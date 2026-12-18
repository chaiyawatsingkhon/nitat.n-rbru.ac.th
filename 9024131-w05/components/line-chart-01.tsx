'use client';

import { useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface GraphData {
  release_year: number;
  sum_total_gross: string | number;
}

export default function LineChart01() {
  const [chartData, setChartData] = useState<GraphData[]>([]);

  useEffect(() => {
    fetch('/api/graph01')
      .then((res) => res.json())
      .then((data) => setChartData(data))
      .catch((err) => console.error('Error fetching chart data:', err));
  }, []);

  const data = {
    labels: chartData.map((item) => item.release_year),
    datasets: [
      {
        label: 'Total Gross by Year',
        data: chartData.map((item) => Number(item.sum_total_gross)),
        borderColor: 'rgb(53, 162, 235)',
        backgroundColor: 'rgba(53, 162, 235, 0.5)',
        tension: 0.2,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: 'top' as const },
      title: {
        display: true,
        text: 'Total Gross by Release Year',
      },
    },
  };

  return (
    <div className="w-full max-w-3xl mx-auto p-4 bg-white rounded-lg shadow">
      <Line options={options} data={data} />
    </div>
  );
}