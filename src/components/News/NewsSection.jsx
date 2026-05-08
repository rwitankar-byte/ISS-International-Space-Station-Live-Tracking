import { Newspaper, RefreshCw, Search } from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext.jsx';
import { CardSkeleton } from '../UI/LoadingSkeleton.jsx';
import NewsCard from './NewsCard.jsx';

function NewsSection() {
  const { news } = useDashboard();
  const {
    articles,
    loading,
    error,
    searchQuery,
    sortBy,
    selectedCategory,
    refresh,
    setSearchQuery,
    setSortBy,
    setSelectedCategory,
  } = news;

  return (
    <section className="rounded-md border border-gray-200 bg-white p-5 shadow-panel dark:border-gray-800 dark:bg-gray-900">
      <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-md bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-300">
            <Newspaper size={22} />
          </span>
          <div>
            <h2 className="text-xl font-semibold text-gray-950 dark:text-white">Breaking News</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">Technology and science headlines with 15-minute cache</p>
          </div>
        </div>
        <button
          type="button"
          onClick={refresh}
          className="inline-flex w-fit items-center gap-2 rounded-md bg-teal-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-800"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      <div className="mb-5 grid gap-3 lg:grid-cols-[1fr_190px]">
        <label className="relative block">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            className="h-11 w-full rounded-md border border-gray-200 bg-white pl-10 pr-3 text-sm text-gray-950 outline-none ring-teal-600 focus:ring-2 dark:border-gray-700 dark:bg-gray-950 dark:text-white"
            placeholder="Search title, source, author..."
          />
        </label>
        <select
          value={sortBy}
          onChange={(event) => setSortBy(event.target.value)}
          className="h-11 rounded-md border border-gray-200 bg-white px-3 text-sm font-medium text-gray-700 outline-none ring-teal-600 focus:ring-2 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100"
        >
          <option value="date">Sort by Date</option>
          <option value="source">Sort by Source</option>
        </select>
      </div>

      {selectedCategory !== 'all' && (
        <div className="mb-5 flex items-center justify-between rounded-md bg-gray-100 px-3 py-2 text-sm text-gray-700 dark:bg-gray-800 dark:text-gray-200">
          <span>Filtered by {selectedCategory}</span>
          <button type="button" onClick={() => setSelectedCategory('all')} className="font-semibold text-teal-700 dark:text-teal-300">
            Clear
          </button>
        </div>
      )}

      {loading && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 5 }).map((_, index) => (
            <CardSkeleton key={index} />
          ))}
        </div>
      )}

      {!loading && error && (
        <div className="rounded-md border border-red-200 bg-red-50 p-5 text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-200">
          <p className="font-semibold">Unable to load news</p>
          <p className="mt-1 text-sm">{error}</p>
          <button
            type="button"
            onClick={refresh}
            className="mt-4 rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
          >
            Retry
          </button>
        </div>
      )}

      {!loading && !error && articles.length === 0 && (
        <div className="rounded-md border border-gray-200 p-8 text-center text-gray-500 dark:border-gray-800 dark:text-gray-400">
          No results found
        </div>
      )}

      {!loading && !error && articles.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {articles.map((article) => (
            <NewsCard key={`${article.category}-${article.title}-${article.publishedAt}`} article={article} />
          ))}
        </div>
      )}
    </section>
  );
}

export default NewsSection;
