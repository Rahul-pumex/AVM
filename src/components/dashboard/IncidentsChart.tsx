'use client';

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function IncidentsChart() {
  // Hardcoded data for the line chart
  const chartData = [
    { day: '27', incidents: 50 },
    { day: '28', incidents: 65 },
    { day: '29', incidents: 70 },
    { day: '30', incidents: 80 },
    { day: '31', incidents: 75 },
    { day: '01', incidents: 85 },
    { day: '02', incidents: 90 },
    { day: '03', incidents: 85 },
    { day: '04', incidents: 95 },
    { day: '05', incidents: 100 },
    { day: '06', incidents: 95 },
    { day: '07', incidents: 90 },
    { day: '08', incidents: 85 },
    { day: '09', incidents: 80 },
    { day: '10', incidents: 75 },
    { day: '11', incidents: 70 },
    { day: '12', incidents: 75 },
    { day: '13', incidents: 80 },
    { day: '14', incidents: 85 },
    { day: '15', incidents: 90 },
    { day: '16', incidents: 95 },
    { day: '17', incidents: 100 },
    { day: '18', incidents: 95 },
    { day: '19', incidents: 90 },
    { day: '20', incidents: 85 },
    { day: '21', incidents: 80 },
    { day: '22', incidents: 75 },
    { day: '23', incidents: 70 },
    { day: '24', incidents: 75 },
    { day: '25', incidents: 80 },
    { day: '26', incidents: 85 },
    { day: '27', incidents: 90 },
  ];

  const data = {
    labels: chartData.map(d => d.day),
    datasets: [
      {
        label: 'Incidents',
        data: chartData.map(d => d.incidents),
        borderColor: '#3B82F6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#1F2937',
        pointBorderColor: '#3B82F6',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointHoverBackgroundColor: '#3B82F6',
        pointHoverBorderColor: '#1F2937',
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: '#3B82F6',
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: false,
        callbacks: {
          title: function(context: any) {
            return `Day ${context[0].label}`;
          },
          label: function(context: any) {
            return `${context.parsed.y} incidents`;
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#6B7280',
          font: {
            size: 12,
          },
        },
        border: {
          display: false,
        },
      },
      y: {
        grid: {
          color: '#E5E7EB',
          drawBorder: false,
        },
        ticks: {
          color: '#6B7280',
          font: {
            size: 12,
          },
          callback: function(value: any) {
            return value;
          },
        },
        border: {
          display: false,
        },
        beginAtZero: true,
      },
    },
    interaction: {
      intersect: false,
      mode: 'index' as const,
    },
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold text-blue-900">Incidents</h3>
          <p className="text-3xl font-bold text-gray-900">110</p>
        </div>
        <p className="text-sm text-gray-500">last 30 days</p>
      </div>

      <div className="h-64">
        <Line data={data} options={options} />
      </div>
    </div>
  );
}
