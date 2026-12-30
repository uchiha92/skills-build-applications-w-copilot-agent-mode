import { useApiData } from '../hooks/useApiData.js';

type LeaderboardRecord = { teamName: string; totalPoints: number; rank: number };

export default function Leaderboard() {
  const state = useApiData<{ leaderboard: LeaderboardRecord[] }>('/api/leaderboard');

  return (
    <section className="card">
      <div className="card-body">
        <h2 className="h4">Leaderboard</h2>
        <p>Compare team point totals.</p>
        {state.status === 'loading' && <p role="status">Loading leaderboard...</p>}
        {state.status === 'error' && <p role="alert">Unable to load leaderboard: {state.message}</p>}
        {state.status === 'success' && (state.data.leaderboard.length === 0
          ? <p>No leaderboard rankings yet.</p>
          : <div className="table-responsive">
            <table className="table">
              <thead>
                <tr><th scope="col">Rank</th><th scope="col">Team</th><th scope="col">Points</th></tr>
              </thead>
              <tbody>
                {state.data.leaderboard.map((entry) => (
                  <tr key={entry.teamName}>
                    <td>{entry.rank}</td><td>{entry.teamName}</td><td>{entry.totalPoints}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>)}
      </div>
    </section>
  );
}
