import { useCallback, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { getFromCache, saveToCache } from '../utils/localStorage.js';

const GNEWS_KEY = import.meta.env.VITE_NEWS_API_KEY;
const CACHE_KEY = 'gnews_dashboard_articles';

async function fetchNewsViaProxy() {
  const techUrl = `/api/news/api/v4/top-headlines?category=technology&lang=en&max=10&apikey=${GNEWS_KEY}`;
  const generalUrl = `/api/news/api/v4/top-headlines?category=general&lang=en&max=10&apikey=${GNEWS_KEY}`;

  const [techRes, generalRes] = await Promise.all([
    fetch(techUrl),
    fetch(generalUrl),
  ]);

  if (!techRes.ok || !generalRes.ok) {
    throw new Error('Unable to fetch GNews headlines.');
  }

  const techData = await techRes.json();
  const generalData = await generalRes.json();

  return [
    ...(techData.articles || []).map((article) => ({ ...article, category: 'technology' })),
    ...(generalData.articles || []).map((article) => ({ ...article, category: 'general' })),
  ];
}

export function useNews() {
  const [rawArticles, setRawArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const fetchNews = useCallback(async ({ force = false } = {}) => {
    setLoading(true);
    setError(null);

    if (!GNEWS_KEY || GNEWS_KEY === 'your_newsapi_key_here') {
      const message = 'Add a valid VITE_NEWS_API_KEY in .env to load GNews headlines.';
      setRawArticles([]);
      setError(message);
      setLoading(false);
      toast.error(message, { duration: 3000 });
      return;
    }

    const freshCached = getFromCache(CACHE_KEY);
    if (freshCached && !force) {
      setRawArticles(freshCached);
      setLoading(false);
      return;
    }

    try {
      const nextArticles = await fetchNewsViaProxy();
      setRawArticles(nextArticles);
      saveToCache(CACHE_KEY, nextArticles, 15);

      if (force) {
        toast.success('News refreshed', { duration: 2000 });
      }
    } catch (newsError) {
      const message = newsError.message || 'Unable to fetch GNews headlines.';
      setRawArticles([]);
      setError(message);
      toast.error(message, { duration: 3000 });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNews();
  }, [fetchNews]);

  const articles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return rawArticles
      .filter((article) => {
        if (selectedCategory !== 'all' && article.category !== selectedCategory) {
          return false;
        }

        if (!query) return true;

        return [
          article.title,
          article.source?.name,
        ].some((field) => field?.toLowerCase().includes(query));
      })
      .sort((a, b) => {
        if (sortBy === 'source') {
          return (a.source?.name || '').localeCompare(b.source?.name || '');
        }

        return new Date(b.publishedAt || 0).getTime() - new Date(a.publishedAt || 0).getTime();
      });
  }, [rawArticles, searchQuery, selectedCategory, sortBy]);

  const categoryStats = useMemo(() => {
    return rawArticles.reduce((stats, article) => {
      stats[article.category] = (stats[article.category] || 0) + 1;
      return stats;
    }, {});
  }, [rawArticles]);

  return {
    articles,
    allArticles: rawArticles,
    categoryStats,
    loading,
    error,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    selectedCategory,
    setSelectedCategory,
    refresh: () => fetchNews({ force: true }),
  };
}

export default useNews;
