"use client";

import React, { useEffect, useState } from 'react';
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

export const options = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top' as const,
    },
    title: {
      display: true,
      text: 'Opening Trend Ordered by Release Year (w07 - Sub Query)',
    },
  },
};

export async function getData() {
  const res = await fetch('/api/graph04');
  if (!res.ok) {
    throw new Error("Failed to get data");
  }
  return res.json();
}

export function LineChart02() {
  const [data, setData] = useState<{
    labels: (string | number)[];
    datasets: {
      label: string;
      data: number[];
      borderColor: string;
      backgroundColor: string;
    }[];
  }>({
    labels: [],
    datasets: [],
  });

  useEffect(() => {
    async function fetchData() {
      const jsonData = await getData();
      setData({
        labels: jsonData ? jsonData.map((item: { yr: string }) => item.yr) : [],
        datasets: [
          {
            label: 'Average Opening',
            data: jsonData ? jsonData.map((item: { avg_opening: number }) => Number(item.avg_opening)) : [],
            borderColor: 'rgb(0, 0, 255)',
            backgroundColor: 'rgba(0, 0, 255, 0.5)',
          },
          {
            label: 'Max Opening',
            data: jsonData ? jsonData.map((item: { max_opening: number }) => Number(item.max_opening)) : [],
            borderColor: 'rgb(0, 255, 0)',
            backgroundColor: 'rgba(0, 255, 0, 0.5)',
          },
          {
            label: 'Min Opening',
            data: jsonData ? jsonData.map((item: { min_opening: number }) => Number(item.min_opening)) : [],
            borderColor: 'rgb(255, 0, 0)',
            backgroundColor: 'rgba(255, 0, 0, 0.5)',
          },
          {
            label: 'Overall Average Opening',
            data: jsonData ? jsonData.map((item: { overall_avg: number }) => Number(item.overall_avg)) : [],
            borderColor: 'rgb(107, 114, 128)',
            backgroundColor: 'rgba(107, 114, 128, 0.5)',
          },
        ],
      });
    }
    fetchData();
  }, []);

  return (
    <div className="w-full max-w-3xl mx-auto p-4 bg-white rounded-lg shadow">
      <Line data={data} options={options} />
    </div>
  );
}