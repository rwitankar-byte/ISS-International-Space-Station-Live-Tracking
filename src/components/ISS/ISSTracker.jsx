import { RefreshCw, Satellite } from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext.jsx';
import { StatSkeleton } from '../UI/LoadingSkeleton.jsx';
import ISSMap from './ISSMap.jsx';

function StatBox({ label, value }) {
  return (
    <div className="rounded-md border border-gray-200 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-900">
      <p className="text-xs font-medium uppercase text-gray-500 dark:text-gray-400">{label}</p>
      <div className="mt-2 text-lg font-semibold text-gray-950 dark:text-white">{value}</div>
    </div>
  );
}

function ISSTracker() {
  const { autoRefresh, setAutoRefresh, iss } = useDashboard();
  const {
    position,
    positions,
    speed,
    nearestPlace,
    trackedCount,
    loading,
    error,
    refresh,
  } = iss;

  return (
    <section className="rounded-md border border-gray-200 bg-white p-5 shadow-panel dark:border-gray-800 dark:bg-gray-900">
      <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-md bg-red-50 text-red-600 dark:bg-red-950">
            <Satellite size={22} />
          </span>
          <div>
            <h2 className="text-xl font-semibold text-gray-950 dark:text-white">ISS Live Tracking</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">{error || 'Telemetry refreshes every 15 seconds'}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={refresh}
            className="inline-flex items-center gap-2 rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            <RefreshCw size={16} />
            Refresh Now
          </button>
          <button
            type="button"
            onClick={() => setAutoRefresh((value) => !value)}
            className="rounded-md border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 dark:border-gray-700 dark:text-gray-100 dark:hover:bg-gray-800"
          >
            Auto-Refresh: {autoRefresh ? 'ON' : 'OFF'}
          </button>
        </div>
      </div>

      {loading ? (
        <div className="grid gap-4 md:grid-cols-4">
          <StatSkeleton />
          <StatSkeleton />
          <StatSkeleton />
          <StatSkeleton />
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-4">
          <StatBox
            label="Latitude / Longitude"
            value={position ? `${position.lat.toFixed(4)} / ${position.lng.toFixed(4)}` : 'No signal'}
          />
          <StatBox label="Speed (km/h)" value={speed ? speed.toFixed(0) : 'Calculating'} />
          <StatBox label="Nearest Place" value={nearestPlace} />
          <StatBox label="Tracked Positions" value={trackedCount} />
        </div>
      )}

      <div className="mt-5">
        <ISSMap position={position} positions={positions} speed={speed} />
      </div>
    </section>
  );
}

export default ISSTracker;
