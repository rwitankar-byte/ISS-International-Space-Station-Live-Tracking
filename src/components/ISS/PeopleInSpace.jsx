import { Users } from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext.jsx';

function CrewList({ title, crew }) {
  return (
    <div>
      <h4 className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-200">{title}</h4>
      <div className="flex flex-wrap gap-2">
        {crew.length ? crew.map((person) => (
          <span
            key={`${person.name}-${person.craft}`}
            className="rounded-md bg-slate-100 px-3 py-1 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            {person.name}
          </span>
        )) : (
          <span className="text-sm text-slate-500 dark:text-slate-400">No crew listed</span>
        )}
      </div>
    </div>
  );
}

function PeopleInSpace({ astronauts: astronautsProp, peopleCount: peopleCountProp }) {
  const { iss } = useDashboard();
  const astronauts = astronautsProp || iss.astronauts;
  const peopleCount = peopleCountProp ?? iss.peopleCount;

  const issCrew = astronauts.filter((person) => person.craft?.toLowerCase() === 'iss');
  const tiangongCrew = astronauts.filter((person) => person.craft?.toLowerCase() === 'tiangong');

  return (
    <section className="rounded-md border border-gray-200 bg-white p-5 shadow-panel dark:border-gray-800 dark:bg-gray-900">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-950 dark:text-white">People in Space Right Now</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">Grouped by current spacecraft</p>
        </div>
        <div className="flex items-center gap-3">
          <Users className="text-red-600" size={24} />
          <span className="text-4xl font-bold text-slate-950 dark:text-white">{peopleCount}</span>
        </div>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <CrewList title="ISS Crew" crew={issCrew} />
        <CrewList title="Tiangong Crew" crew={tiangongCrew} />
      </div>
    </section>
  );
}

export default PeopleInSpace;
