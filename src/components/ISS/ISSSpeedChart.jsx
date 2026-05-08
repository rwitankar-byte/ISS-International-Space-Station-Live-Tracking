import {
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Title,
  Tooltip,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { useDashboard } from '../../context/DashboardContext.jsx';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

function ISSSpeedChart({ speedHistory: speedHistoryProp }) {
  const { iss } = useDashboard();
  const speedHistory = speedHistoryProp || iss.speedHistory;

  const data = {
    labels: speedHistory.map((item) => new Date(item.timestamp).toLocaleTimeString()),
    datasets: [
      {
        label: 'Speed (km/h)',
        data: speedHistory.map((item) => Math.round(item.speed)),
        borderColor: '#ef4444',
        backgroundColor: '#ef4444',
        fill: false,
        tension: 0.35,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      title: {
        display: true,
        text: 'ISS Speed Trend',
      },
    },
    scales: {
      y: {
        title: {
          display: true,
          text: 'Speed (km/h)',
        },
      },
    },
  };

  return (
    <section className="rounded-md border border-gray-200 bg-white p-5 shadow-panel dark:border-gray-800 dark:bg-gray-900">
      <div className="h-72">
        <Line data={data} options={options} />
      </div>
    </section>
  );
}

export default ISSSpeedChart;
