import { ChevronDown, ExternalLink, Newspaper, RefreshCw, Search } from 'lucide-react';
import { useState } from 'react';
import { useDashboard } from '../../context/DashboardContext.jsx';
import { CardSkeleton } from '../UI/LoadingSkeleton.jsx';

const categoryStyles = {
  technology: 'bg-blue-50 text-blue-700 ring-blue-200 dark:bg-blue-950 dark:text-blue-300 dark:ring-blue-900',
  science: 'bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:ring-emerald-900',
  general: 'bg-orange-50 text-orange-700 ring-orange-200 dark:bg-orange-950 dark:text-orange-300 dark:ring-orange-900',
};

const fallbackImage = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22256%22 height=%22160%22 viewBox=%220 0 256 160%22%3E%3Crect width=%22256%22 height=%22160%22 fill=%22%23e2e8f0%22/%3E%3Cpath d=%22M25 124h206L172 50l-40 52-30-35z%22 fill=%22%2394a3b8%22/%3E%3Ccircle cx=%2268%22 cy=%2245%22 r=%2219%22 fill=%22%23cbd5e1%22/%3E%3C/svg%3E';

function getArticleKey(article, index) {
  return article.id || article.url || `${article.category}-${article.title}-${article.publishedAt}-${index}`;
}

function formatPublishedDate(value) {
  if (!value) return 'Unknown date';

  return new Date(value).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function NewsListItem({ article, index, expanded, onToggle }) {
  const category = article.category || 'general';
  const categoryClass = categoryStyles[category] || categoryStyles.general;
  const published = formatPublishedDate(article.publishedAt);

  return (
    <article className={`overflow-hidden rounded-md border bg-white transition dark:bg-slate-950 ${expanded ? 'border-teal-300 shadow-panel dark:border-teal-700' : 'border-slate-200 hover:border-teal-200 dark:border-slate-800 dark:hover:border-teal-900'}`}>
      <div className="grid min-h-[70px] grid-cols-[44px_84px_1fr_42px] items-center gap-3 px-3 py-2 sm:grid-cols-[48px_96px_1fr_120px_42px]">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-100 text-sm font-bold text-red-700 dark:bg-red-950 dark:text-red-300">
          {index + 1}
        </div>
        <img
          src={article.image || fallbackImage}
          alt=""
          className="h-14 w-full rounded-md object-cover"
          loading="lazy"
          onError={(event) => {
            event.currentTarget.src = fallbackImage;
          }}
        />
        <div className="min-w-0">
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <span className={`inline-flex rounded-md px-2 py-0.5 text-[11px] font-bold uppercase tracking-normal ring-1 ${categoryClass}`}>
              {category}
            </span>
            <span className="truncate text-xs font-semibold text-slate-500 dark:text-slate-400">
              {article.source?.name || 'Unknown source'}
            </span>
          </div>
          <h3 className="line-clamp-1 text-sm font-semibold text-slate-950 dark:text-white">
            {article.title || 'Untitled article'}
          </h3>
        </div>
        <time className="hidden text-right text-xs font-medium text-slate-500 dark:text-slate-400 sm:block">
          {published}
        </time>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={expanded}
          aria-label={expanded ? 'Collapse article' : 'Expand article'}
          className="flex h-8 w-8 items-center justify-center rounded-md bg-slate-100 text-slate-600 ring-1 ring-slate-200 transition hover:bg-teal-50 hover:text-teal-700 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-800 dark:hover:bg-teal-950 dark:hover:text-teal-300"
        >
          <ChevronDown size={18} className={`transition-transform ${expanded ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {expanded && (
        <div className="border-t border-slate-200 bg-slate-50 px-3 py-4 dark:border-slate-800 dark:bg-slate-900/70 sm:grid sm:grid-cols-[144px_1fr] sm:gap-4">
          <img
            src={article.image || fallbackImage}
            alt=""
            className="mb-3 h-32 w-full rounded-md object-cover sm:mb-0 sm:h-full"
            loading="lazy"
            onError={(event) => {
              event.currentTarget.src = fallbackImage;
            }}
          />
          <div className="min-w-0">
            <div className="mb-2 text-xs font-semibold text-slate-500 dark:text-slate-400 sm:hidden">{published}</div>
            <h4 className="text-base font-semibold leading-6 text-slate-950 dark:text-white">
              {article.title || 'Untitled article'}
            </h4>
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
              {article.description || 'No description available for this headline.'}
            </p>
            <a
              href={article.url || '#'}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-md bg-slate-950 px-3 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
            >
              Read More
              <ExternalLink size={15} />
            </a>
          </div>
        </div>
      )}
    </article>
  );
}

function NewsSection() {
  const { news } = useDashboard();
  const [expandedArticle, setExpandedArticle] = useState(null);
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
        <div className="space-y-3">
          {Array.from({ length: 6 }).map((_, index) => (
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
        <div className="space-y-2">
          {articles.map((article, index) => {
            const articleKey = getArticleKey(article, index);

            return (
              <NewsListItem
                key={articleKey}
                article={article}
                index={index}
                expanded={expandedArticle === articleKey}
                onToggle={() => setExpandedArticle((current) => (current === articleKey ? null : articleKey))}
              />
            );
          })}
        </div>
      )}
    </section>
  );
}

export default NewsSection;
