import { useEffect, useState } from 'react';
import { createHackathon, listHackathons, listTeams, assignMentor } from '../../lib/api.js';
import Toast from '../../components/Toast.jsx';
import DashboardSidebar from '../../components/DashboardSidebar.jsx';

export default function AdminDashboard({ user }) {
  const [hackathons, setHackathons] = useState([]);
  const [teams, setTeams] = useState([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const [hackathonForm, setHackathonForm] = useState({
    title: '',
    description: '',
    problem_statement: '',
    start_date: '',
    end_date: '',
    week_number: 1,
    status: 'active',
  });

  const [mentorForm, setMentorForm] = useState({ teamId: '', mentorEmail: '' });
  const [selectedSection, setSelectedSection] = useState('overview');

  const dashboardSections = [
    { id: 'overview', label: 'Overview' },
    { id: 'create-hackathon', label: 'Create hackathon' },
    { id: 'assign-mentor', label: 'Assign mentor' },
    { id: 'existing-hackathons', label: 'Hackathons' },
    { id: 'all-teams', label: 'Teams' },
  ];

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (message || error) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [message, error]);

  async function loadData() {
    setLoading(true);
    setError('');
    try {
      const [hackathonData, teamsData] = await Promise.all([listHackathons(), listTeams()]);
      setHackathons(hackathonData);
      setTeams(teamsData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function formatValue(value) {
    return value ? new Date(value).toISOString().slice(0, 16) : '';
  }

  async function handleCreateHackathon(event) {
    event.preventDefault();
    setError('');
    setMessage('');
    try {
      const payload = {
        ...hackathonForm,
        start_date: new Date(hackathonForm.start_date).toISOString(),
        end_date: new Date(hackathonForm.end_date).toISOString(),
      };
      await createHackathon(payload);
      setMessage('Hackathon created successfully.');
      setHackathonForm({
        title: '',
        description: '',
        problem_statement: '',
        start_date: '',
        end_date: '',
        week_number: 1,
        status: 'active',
      });
      loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleAssignMentor(event) {
    event.preventDefault();
    setError('');
    setMessage('');
    try {
      await assignMentor(mentorForm.teamId, { email: mentorForm.mentorEmail });
      setMessage('Mentor assigned successfully.');
      setMentorForm({ teamId: '', mentorEmail: '' });
      loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="space-y-10">
      <Toast message={message} error={error} onClose={() => { setMessage(''); setError(''); }} />
      <section className="rounded-3xl bg-white p-8 shadow-lg shadow-slate-200">
        <h1 className="text-3xl font-semibold text-slate-900">Admin dashboard</h1>
        <p className="mt-2 text-slate-600">Welcome, {user.name}. Create hackathons, review all teams, and assign mentors.</p>
        {(error || message) && (
          <div className={`mt-6 rounded-xl p-4 text-sm ${error ? 'bg-red-50 text-red-700' : 'bg-emerald-50 text-emerald-700'}`}>
            {error || message}
          </div>
        )}
      </section>

      <section className="grid gap-8 lg:grid-cols-[240px_1fr]">
        <DashboardSidebar
          title="Admin menu"
          sections={dashboardSections}
          activeSection={selectedSection}
          onSectionSelect={setSelectedSection}
        />
        <div className="space-y-8">
          {selectedSection === 'overview' && (
            <div className="rounded-3xl bg-white p-8 shadow-lg shadow-slate-200">
              <h2 className="text-2xl font-semibold text-slate-900">Overview</h2>
              <p className="mt-3 text-slate-600">Your admin workspace is here. Choose an action from the sidebar to create hackathons, assign mentors, or review teams.</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-50 p-6">
                  <p className="text-xs uppercase tracking-[0.32em] text-slate-500">Hackathons</p>
                  <p className="mt-4 text-3xl font-semibold text-slate-900">{hackathons.length}</p>
                  <p className="mt-2 text-sm text-slate-500">Created events</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-6">
                  <p className="text-xs uppercase tracking-[0.32em] text-slate-500">Teams</p>
                  <p className="mt-4 text-3xl font-semibold text-slate-900">{teams.length}</p>
                  <p className="mt-2 text-sm text-slate-500">Registered teams</p>
                </div>
              </div>
            </div>
          )}

          {selectedSection === 'create-hackathon' && (
            <div className="rounded-3xl bg-white p-8 shadow-lg shadow-slate-200">
              <h2 className="text-2xl font-semibold text-slate-900">Create a hackathon</h2>
              <form onSubmit={handleCreateHackathon} className="mt-6 space-y-4">
                <label className="block text-sm font-medium text-slate-700">Title</label>
                <input
                  value={hackathonForm.title}
                  onChange={(event) => setHackathonForm({ ...hackathonForm, title: event.target.value })}
                  required
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-sky-400"
                />

                <label className="block text-sm font-medium text-slate-700">Description</label>
                <textarea
                  value={hackathonForm.description}
                  onChange={(event) => setHackathonForm({ ...hackathonForm, description: event.target.value })}
                  rows={3}
                  required
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-sky-400"
                />

                <label className="block text-sm font-medium text-slate-700">Problem statement</label>
                <textarea
                  value={hackathonForm.problem_statement}
                  onChange={(event) => setHackathonForm({ ...hackathonForm, problem_statement: event.target.value })}
                  rows={4}
                  required
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-sky-400"
                />

                <div className="grid gap-4 md:grid-cols-2">
                  <label className="block text-sm font-medium text-slate-700">Start date</label>
                  <input
                    type="datetime-local"
                    value={hackathonForm.start_date}
                    onChange={(event) => setHackathonForm({ ...hackathonForm, start_date: event.target.value })}
                    required
                    className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-sky-400"
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <label className="block text-sm font-medium text-slate-700">End date</label>
                  <input
                    type="datetime-local"
                    value={hackathonForm.end_date}
                    onChange={(event) => setHackathonForm({ ...hackathonForm, end_date: event.target.value })}
                    required
                    className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-sky-400"
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <label className="block text-sm font-medium text-slate-700">Week number</label>
                  <input
                    type="number"
                    min={1}
                    value={hackathonForm.week_number}
                    onChange={(event) => setHackathonForm({ ...hackathonForm, week_number: Number(event.target.value) })}
                    required
                    className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-sky-400"
                  />

                  <label className="block text-sm font-medium text-slate-700">Status</label>
                  <select
                    value={hackathonForm.status}
                    onChange={(event) => setHackathonForm({ ...hackathonForm, status: event.target.value })}
                    className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-sky-400"
                  >
                    <option value="active">Active</option>
                    <option value="draft">Draft</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>

                <button className="rounded-2xl bg-sky-600 px-5 py-3 text-white transition hover:bg-sky-500">Create hackathon</button>
              </form>
            </div>
          )}

          {selectedSection === 'assign-mentor' && (
            <div className="rounded-3xl bg-white p-8 shadow-lg shadow-slate-200">
              <h2 className="text-2xl font-semibold text-slate-900">Assign mentor to team</h2>
              <p className="mt-2 text-sm text-slate-500">Use the team ID from the list below to assign mentors.</p>
              <form onSubmit={handleAssignMentor} className="mt-6 space-y-4">
                <label className="block text-sm font-medium text-slate-700">Select team</label>
                <select
                  value={mentorForm.teamId}
                  onChange={(event) => setMentorForm({ ...mentorForm, teamId: event.target.value })}
                  required
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-sky-400"
                >
                  <option value="">Choose team</option>
                  {teams.map((team) => (
                    <option key={team.id} value={team.id}>{team.name} (ID: {team.id})</option>
                  ))}
                </select>

                <label className="block text-sm font-medium text-slate-700">Mentor email</label>
                <input
                  value={mentorForm.mentorEmail}
                  onChange={(event) => setMentorForm({ ...mentorForm, mentorEmail: event.target.value })}
                  type="email"
                  required
                  placeholder="mentor@example.com"
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-sky-400"
                />
                <p className="text-sm text-slate-500">Use the mentor email registered in the backend.</p>

                <button className="rounded-2xl bg-sky-600 px-5 py-3 text-white transition hover:bg-sky-500">Assign mentor</button>
              </form>
            </div>
          )}

          {selectedSection === 'existing-hackathons' && (
            <div className="rounded-3xl bg-white p-8 shadow-lg shadow-slate-200">
              <h2 className="text-2xl font-semibold text-slate-900">Existing hackathons</h2>
              <div className="mt-6 space-y-4">
                {loading ? (
                  <p className="text-sm text-slate-500">Loading…</p>
                ) : hackathons.length === 0 ? (
                  <p className="text-sm text-slate-500">No hackathons created yet.</p>
                ) : (
                  hackathons.map((hackathon) => (
                    <div key={hackathon.id} className="rounded-2xl border border-slate-200 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-semibold text-slate-900">Week {hackathon.week_number} — {hackathon.title}</p>
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">{hackathon.status}</span>
                      </div>
                      <p className="mt-2 text-sm text-slate-600">{hackathon.description}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {selectedSection === 'all-teams' && (
            <div className="rounded-3xl bg-white p-8 shadow-lg shadow-slate-200">
              <h2 className="text-2xl font-semibold text-slate-900">All teams</h2>
              <div className="mt-6 space-y-4">
                {loading ? (
                  <p className="text-sm text-slate-500">Loading…</p>
                ) : teams.length === 0 ? (
                  <p className="text-sm text-slate-500">No teams available.</p>
                ) : (
                  teams.map((team) => (
                    <div key={team.id} className="rounded-2xl border border-slate-200 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-semibold text-slate-900">{team.name}</p>
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">{team.member_count}/{team.max_members}</span>
                      </div>
                      <p className="mt-2 text-sm text-slate-500">Team ID: <span className="font-medium text-slate-700">{team.id}</span></p>
                      <p className="mt-2 text-sm text-slate-600">Mentor: {team.mentor_name || 'Not assigned'}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
