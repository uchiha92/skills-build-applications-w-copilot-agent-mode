import { useApiData } from '../hooks/useApiData.js';

type WorkoutSuggestion = {
  title: string;
  focus?: string;
  minutes?: number;
  difficulty?: string;
  reason?: string;
};

export default function Workouts() {
  const userEmail = 'mona@example.com';
  const state = useApiData<{ suggestions: WorkoutSuggestion[] }>(
    `/api/workouts/suggestions/${encodeURIComponent(userEmail)}`,
  );

  return (
    <section className="card">
      <div className="card-body">
        <h2 className="h4">Workout suggestions</h2>
        <p>Recommendations for {userEmail}, based on goals and recent activity.</p>
        {state.status === 'loading' && <p role="status">Loading workout suggestions...</p>}
        {state.status === 'error' && <p role="alert">Unable to load workout suggestions: {state.message}</p>}
        {state.status === 'success' && (state.data.suggestions.length === 0
          ? <p>No workout suggestions yet.</p>
          : <ul className="list-group">
            {state.data.suggestions.map((workout) => (
              <li className="list-group-item" key={workout.title}>
                <h3 className="h5">{workout.title}</h3>
                {workout.focus && <p>Focus: {workout.focus}</p>}
                {workout.minutes !== undefined && <p>Duration: {workout.minutes} minutes</p>}
                {workout.difficulty && <p>Difficulty: {workout.difficulty}</p>}
                {workout.reason && <p className="mb-0">{workout.reason}</p>}
              </li>
            ))}
          </ul>)}
      </div>
    </section>
  );
}
