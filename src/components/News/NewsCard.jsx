import { ExternalLink } from 'lucide-react';

const categoryStyles = {
  technology: 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
  general: 'bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300',
};

const fallbackImage = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22640%22 height=%22360%22 viewBox=%220 0 640 360%22%3E%3Crect width=%22640%22 height=%22360%22 fill=%22%23e2e8f0%22/%3E%3Cpath d=%22M80 270h480L420 120l-90 110-60-70z%22 fill=%22%2394a3b8%22/%3E%3Ccircle cx=%22172%22 cy=%22112%22 r=%2242%22 fill=%22%23cbd5e1%22/%3E%3C/svg%3E';

function NewsCard({ article }) {
  const published = article.publishedAt
    ? new Date(article.publishedAt).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    })
    : 'Unknown date';
  const category = article.category || 'general';

  return (
    <article className="flex overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm transition duration-200 hover:scale-[1.015] hover:shadow-panel dark:border-slate-800 dark:bg-slate-900">
      <div className="flex min-h-full w-full flex-col">
        <div className="relative">
          <img
            src={article.image || fallbackImage}
            alt=""
            className="h-40 w-full object-cover"
            loading="lazy"
            onError={(event) => {
              event.currentTarget.src = fallbackImage;
            }}
          />
          <span className={`absolute left-3 top-3 inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize shadow-sm ${categoryStyles[category] || categoryStyles.general}`}>
            {category}
          </span>
        </div>
      <div className="p-4">
        <div className="text-sm font-semibold text-slate-900 dark:text-white">{article.source?.name || 'Unknown source'}</div>
        <time className="mt-1 block text-xs text-slate-500 dark:text-slate-400">{published}</time>
        <h3 className="mt-3 line-clamp-2 min-h-[3rem] text-base font-semibold leading-6 text-slate-950 dark:text-white">
          {article.title || 'Untitled article'}
        </h3>
        <p className="mt-3 line-clamp-3 min-h-[3.75rem] text-sm leading-5 text-slate-600 dark:text-slate-300">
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
    </article>
  );
}

export default NewsCard;
