import { useApiData } from '../hooks/useApiData.js';

type TeamRecord = { name: string; mascot?: string; members?: string[] };

export default function Teams() {
  const state = useApiData<{ teams: TeamRecord[] }>('/api/teams');

  return (
    <section className="card">
      <div className="card-body">
        <h2 className="h4">Teams</h2>
        <p>Manage teams and members.</p>
        {state.status === 'loading' && <p role="status">Loading teams...</p>}
        {state.status === 'error' && <p role="alert">Unable to load teams: {state.message}</p>}
        {state.status === 'success' && (state.data.teams.length === 0
          ? <p>No teams yet.</p>
          : <ul className="list-group">
            {state.data.teams.map((team) => (
              <li className="list-group-item" key={team.name}>
                <h3 className="h5">{team.name}</h3>
                {team.mascot && <p>Mascot: {team.mascot}</p>}
                <p className="mb-0">
                  Members: {team.members?.length ? team.members.join(', ') : 'No members yet'}
                </p>
              </li>
            ))}
          </ul>)}
      </div>
    </section>
  );
}
