import {
  ArcElement,
  Chart as ChartJS,
  Legend,
  Title,
  Tooltip,
} from 'chart.js';
import { useEffect, useRef, useState } from 'react';
import { Doughnut, getElementsAtEvent } from 'react-chartjs-2';
import { useDashboard } from '../../context/DashboardContext.jsx';

ChartJS.register(ArcElement, Tooltip, Legend, Title);

const categoryColors = {
  technology: '#3b82f6',
  general: '#f97316',
};

function NewsChart({ articles: articlesProp, categoryStats: categoryStatsProp, onCategorySelect }) {
  const { news } = useDashboard();
  const chartRef = useRef(null);
  const chartArticles = articlesProp || news.allArticles || news.articles || [];
  const [categoryStats, setCategoryStats] = useState({ technology: 0, general: 0 });
  const handleCategorySelect = onCategorySelect || news.setSelectedCategory;
  const labels = ['technology', 'general'];
  const values = labels.map((label) => categoryStats[label] || 0);

  useEffect(() => {
    if (categoryStatsProp) {
      setCategoryStats({
        technology: categoryStatsProp.technology || 0,
        general: categoryStatsProp.general || 0,
      });
      return;
    }

    setCategoryStats({
      technology: chartArticles.filter((article) => article.category === 'technology').length,
      general: chartArticles.filter((article) => article.category === 'general').length,
    });
  }, [categoryStatsProp, chartArticles]);

  const data = {
    labels: labels.map((label) => label[0].toUpperCase() + label.slice(1)),
    datasets: [
      {
        data: values,
        backgroundColor: labels.map((label) => categoryColors[label]),
        borderWidth: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
      },
      title: {
        display: true,
        text: 'News by Category',
      },
    },
  };

  function handleClick(event) {
    const chart = chartRef.current;
    if (!chart) return;

    const elements = getElementsAtEvent(chart, event);
    if (elements.length) {
      handleCategorySelect(labels[elements[0].index]);
    }
  }

  return (
    <section className="rounded-md border border-gray-200 bg-white p-5 shadow-panel dark:border-gray-800 dark:bg-gray-900">
      <div className="h-64">
        {chartArticles.length === 0 ? (
          <div className="flex h-full items-center justify-center text-sm text-gray-500 dark:text-gray-400">
            Waiting for news data...
          </div>
        ) : (
          <Doughnut ref={chartRef} data={data} options={options} onClick={handleClick} />
        )}
      </div>
    </section>
  );
}

export default NewsChart;
