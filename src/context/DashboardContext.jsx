import { createContext, useContext, useMemo, useState } from 'react';
import useISS from '../hooks/useISS.js';
import useNews from '../hooks/useNews.js';

const DashboardContext = createContext(null);

export function DashboardProvider({ children }) {
  const [autoRefresh, setAutoRefresh] = useState(true);
  const iss = useISS(autoRefresh);
  const news = useNews();

  const dashboardContext = useMemo(() => ({
    issPosition: iss.position,
    issSpeed: iss.speed,
    nearestPlace: iss.nearestPlace,
    articles: news.allArticles,
    peopleCount: iss.peopleCount,
    astronauts: iss.astronauts,
  }), [
    iss.position,
    iss.speed,
    iss.nearestPlace,
    iss.peopleCount,
    iss.astronauts,
    news.allArticles,
  ]);

  const value = useMemo(() => ({
    autoRefresh,
    setAutoRefresh,
    iss,
    news,
    dashboardContext,
  }), [autoRefresh, iss, news, dashboardContext]);

  return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>;
}

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within DashboardProvider');
  }
  return context;
}
