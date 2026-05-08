import { useCallback, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { getFromCache, saveToCache } from '../utils/localStorage.js';

const FALLBACK_NEWSDATA_KEY = 'pub_0caacf2578ff445f944026b59394699b';
const FALLBACK_GNEWS_KEY = '36ee6c5eeaf8f39d6284e0280ddf62fd';
const LEGACY_NEWS_KEY = import.meta.env.VITE_NEWS_API_KEY;
const NEWS_KEY = import.meta.env.VITE_NEWSDATA_API_KEY
  || (LEGACY_NEWS_KEY?.startsWith('pub_') ? LEGACY_NEWS_KEY : null)
  || FALLBACK_NEWSDATA_KEY
  || import.meta.env.VITE_GNEWS_API_KEY
  || LEGACY_NEWS_KEY;
const CACHE_KEY = 'dashboard_news_articles';
const NEWS_CATEGORIES = ['technology', 'science'];

function isNewsDataKey(key) {
  return key?.startsWith('pub_');
}

function normalizeNewsDataArticle(article, category) {
  return {
    id: article.article_id,
    title: article.title,
    description: article.description || article.ai_summary,
    content: article.content,
    url: article.link,
    image: article.image_url || article.source_icon,
    publishedAt: article.pubDate ? `${article.pubDate.replace(' ', 'T')}Z` : article.fetched_at,
    category,
    source: {
      id: article.source_id,
      name: article.source_name || article.source_id || 'NewsData',
      url: article.source_url,
    },
  };
}

function normalizeGNewsArticle(article, category) {
  return {
    ...article,
    category,
  };
}

async function fetchJson(url) {
  const response = await fetch(url);
  const data = await response.json().catch(() => ({}));

  if (!response.ok || data.status === 'error') {
    throw new Error(data.results?.message || data.message || `News request failed with ${response.status}.`);
  }

  return data;
}

async function fetchNewsDataCategory(category, apiKey) {
  const url = new URL('https://newsdata.io/api/1/latest');
  url.searchParams.set('apikey', apiKey);
  url.searchParams.set('language', 'en');
  url.searchParams.set('category', category);
  url.searchParams.set('size', '10');

  const data = await fetchJson(url.toString());
  return (data.results || []).map((article) => normalizeNewsDataArticle(article, category));
}

async function fetchGNewsCategory(category, apiKey) {
  const url = new URL('/api/news/api/v4/top-headlines', window.location.origin);
  url.searchParams.set('category', category);
  url.searchParams.set('lang', 'en');
  url.searchParams.set('max', '10');
  url.searchParams.set('apikey', apiKey);

  const data = await fetchJson(url.toString());
  return (data.articles || []).map((article) => normalizeGNewsArticle(article, category));
}

async function fetchNewsHeadlines() {
  const apiKey = NEWS_KEY || (isNewsDataKey(NEWS_KEY) ? FALLBACK_NEWSDATA_KEY : FALLBACK_GNEWS_KEY);
  const fetchCategory = isNewsDataKey(apiKey) ? fetchNewsDataCategory : fetchGNewsCategory;
  const results = await Promise.allSettled(
    NEWS_CATEGORIES.map((category) => fetchCategory(category, apiKey)),
  );
  const articles = results
    .filter((result) => result.status === 'fulfilled')
    .flatMap((result) => result.value);

  if (articles.length === 0) {
    const firstError = results.find((result) => result.status === 'rejected')?.reason;
    throw new Error(firstError?.message || 'Unable to fetch news headlines.');
  }

  return articles.filter((article, index, allArticles) => {
    const key = article.id || article.url || article.title;
    return key && allArticles.findIndex((candidate) => (
      (candidate.id || candidate.url || candidate.title) === key
    )) === index;
  });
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

    if (!NEWS_KEY || NEWS_KEY === 'your_newsapi_key_here') {
      const message = 'Add a valid VITE_NEWSDATA_API_KEY or VITE_GNEWS_API_KEY in .env to load news headlines.';
      setRawArticles([]);
      setError(message);
      setLoading(false);
      toast.error(message, { duration: 3000 });
      return;
    }

    const freshCached = getFromCache(CACHE_KEY);
    if (freshCached && !force) {
      setRawArticles(Array.isArray(freshCached) ? freshCached : []);
      setLoading(false);
      return;
    }

    try {
      const nextArticles = await fetchNewsHeadlines();
      setRawArticles(nextArticles);
      saveToCache(CACHE_KEY, nextArticles, 15);

      if (force) {
        toast.success('News refreshed', { duration: 2000 });
      }
    } catch (newsError) {
      const message = newsError.message || 'Unable to fetch news headlines.';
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
