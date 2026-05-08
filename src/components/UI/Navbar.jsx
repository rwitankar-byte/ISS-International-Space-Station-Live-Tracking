import { RadioTower } from 'lucide-react';
import ThemeToggle from './ThemeToggle.jsx';

function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/80 backdrop-blur-xl dark:border-gray-800 dark:bg-gray-950/80">
      <div className="container mx-auto flex items-center justify-between gap-4 px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-indigo-600 text-white">
            <RadioTower size={20} />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              MISSION CONTROL DASHBOARD
            </p>
            <h1 className="truncate text-base font-semibold text-gray-950 dark:text-white sm:text-xl">
              Real-Time ISS and News Intelligence
            </h1>
          </div>
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}

export default Navbar;
