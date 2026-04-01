import { useEffect, useState } from 'react';
import {
  createTeam,
  listTeams,
  myTeams,
  myInvitations,
  listHackathons,
  submitSolution,
  mySubmissions,
  sendInvitation,
  respondInvitation,
} from '../../lib/api.js';
import Toast from '../../components/Toast.jsx';
import DashboardSidebar from '../../components/DashboardSidebar.jsx';

export default function StudentDashboard({ user }) {
  const [teams, setTeams] = useState([]);
  const [myTeamList, setMyTeamList] = useState([]);
  const [invitations, setInvitations] = useState([]);
  const [hackathons, setHackathons] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [selectedSection, setSelectedSection] = useState('overview');

  const [teamForm, setTeamForm] = useState({ name: '', description: '', max_members: 4 });
  const [inviteForm, setInviteForm] = useState({ teamId: '', invitedEmail: '' });
  const [submitForm, setSubmitForm] = useState({ hackathonId: '', teamId: '', solution_description: '', github_link: '', demo_link: '' });

  const dashboardSections = [
    { id: 'overview', label: 'Overview' },
    { id: 'create-team', label: 'Create team' },
    { id: 'send-invitation', label: 'Send invitation' },
    { id: 'submit-solution', label: 'Submit solution' },
    { id: 'current-submissions', label: 'Current submissions' },
    { id: 'incoming-invitations', label: 'Incoming invitations' },
    { id: 'your-teams', label: 'Your teams' },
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
      const [teamsData, myTeamsData, invitesData, hackathonsData, submissionsData] = await Promise.all([
        listTeams(),
        myTeams(),
        myInvitations(),
        listHackathons(),
        mySubmissions(),
      ]);
      setTeams(teamsData);
      setMyTeamList(myTeamsData);
      setInvitations(invitesData);
      setHackathons(hackathonsData);
      setSubmissions(submissionsData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleCreateTeam(event) {
    event.preventDefault();
    setError('');
    setMessage('');
    try {
      await createTeam(teamForm);
      setMessage('Team created successfully.');
      setTeamForm({ name: '', description: '', max_members: 4 });
      loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleSendInvitation(event) {
    event.preventDefault();
    setError('');
    setMessage('');
    try {
      await sendInvitation(inviteForm.teamId, { email: inviteForm.invitedEmail });
      setMessage('Invitation sent successfully.');
      setInviteForm({ teamId: '', invitedEmail: '' });
      loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleSubmitSolution(event) {
    event.preventDefault();
    setError('');
    setMessage('');
    try {
      await submitSolution(submitForm.hackathonId, {
        hackathon: Number(submitForm.hackathonId),
        team: submitForm.teamId ? Number(submitForm.teamId) : null,
        solution_description: submitForm.solution_description,
        github_link: submitForm.github_link,
        demo_link: submitForm.demo_link,
      });
      setMessage('Submission created successfully.');
      setSubmitForm({ hackathonId: '', teamId: '', solution_description: '', github_link: '', demo_link: '' });
      loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleRespond(inviteId, action) {
    setError('');
    setMessage('');
    try {
      await respondInvitation(inviteId, { action });
      setMessage(`Invitation ${action}ed successfully.`);
      loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="space-y-10">
      <Toast message={message} error={error} onClose={() => { setMessage(''); setError(''); }} />
      <section className="rounded-3xl bg-white p-8 shadow-lg shadow-slate-200">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">Student dashboard</h1>
            <p className="mt-2 text-slate-600">Welcome back, {user.name}. Manage your teams, invitations, hackathons, and submissions from a single page.</p>
            <p className="mt-1 text-sm text-slate-500">Your student ID: <span className="font-semibold text-slate-700">{user.id}</span></p>
          </div>
        </div>

        {(error || message) && (
          <div className={`mt-6 rounded-xl p-4 text-sm ${error ? 'bg-red-50 text-red-700' : 'bg-emerald-50 text-emerald-700'}`}>
            {error || message}
          </div>
        )}
      </section>

      <section className="grid gap-8 lg:grid-cols-[240px_1fr]">
        <DashboardSidebar
          title="Student menu"
          sections={dashboardSections}
          activeSection={selectedSection}
          onSectionSelect={setSelectedSection}
        />
        <div className="space-y-8">
          {selectedSection === 'overview' && (
            <div className="rounded-3xl bg-white p-8 shadow-lg shadow-slate-200">
              <h2 className="text-2xl font-semibold text-slate-900">Overview</h2>
              <p className="mt-3 text-slate-600">Your student dashboard starts here. Use the sidebar to manage your teams, invitations, submissions, and hackathons.</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-3xl bg-slate-50 p-6">
                  <p className="text-xs uppercase tracking-[0.32em] text-slate-500">Teams</p>
                  <p className="mt-4 text-3xl font-semibold text-slate-900">{myTeamList.length}</p>
                  <p className="mt-2 text-sm text-slate-500">Your active teams</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-6">
                  <p className="text-xs uppercase tracking-[0.32em] text-slate-500">Invitations</p>
                  <p className="mt-4 text-3xl font-semibold text-slate-900">{invitations.length}</p>
                  <p className="mt-2 text-sm text-slate-500">Pending invites</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-6">
                  <p className="text-xs uppercase tracking-[0.32em] text-slate-500">Submissions</p>
                  <p className="mt-4 text-3xl font-semibold text-slate-900">{submissions.length}</p>
                  <p className="mt-2 text-sm text-slate-500">Your submitted solutions</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-6">
                  <p className="text-xs uppercase tracking-[0.32em] text-slate-500">Hackathons</p>
                  <p className="mt-4 text-3xl font-semibold text-slate-900">{hackathons.length}</p>
                  <p className="mt-2 text-sm text-slate-500">Available events</p>
                </div>
              </div>
            </div>
          )}

          {selectedSection === 'create-team' && (
            <div className="rounded-3xl bg-white p-8 shadow-lg shadow-slate-200">
              <h2 className="text-2xl font-semibold text-slate-900">Create a team</h2>
              <form onSubmit={handleCreateTeam} className="mt-6 space-y-4">
                <label className="block text-sm font-medium text-slate-700">Team name</label>
                <input
                  value={teamForm.name}
                  onChange={(event) => setTeamForm({ ...teamForm, name: event.target.value })}
                  required
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-sky-400"
                />

                <label className="block text-sm font-medium text-slate-700">Description</label>
                <textarea
                  value={teamForm.description}
                  onChange={(event) => setTeamForm({ ...teamForm, description: event.target.value })}
                  rows={3}
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-sky-400"
                />

                <label className="block text-sm font-medium text-slate-700">Max members</label>
                <input
                  value={teamForm.max_members}
                  onChange={(event) => setTeamForm({ ...teamForm, max_members: Number(event.target.value) })}
                  type="number"
                  min={2}
                  max={10}
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-sky-400"
                />

                <button
                  type="submit"
                  className="rounded-2xl bg-sky-600 px-5 py-3 text-white transition hover:bg-sky-500"
                >
                  Create team
                </button>
              </form>
            </div>
          )}

          {selectedSection === 'send-invitation' && (
            <div className="rounded-3xl bg-white p-8 shadow-lg shadow-slate-200">
              <h2 className="text-2xl font-semibold text-slate-900">Send an invitation</h2>
              <form onSubmit={handleSendInvitation} className="mt-6 space-y-4">
                <label className="block text-sm font-medium text-slate-700">Select team</label>
                <select
                  value={inviteForm.teamId}
                  onChange={(event) => setInviteForm({ ...inviteForm, teamId: event.target.value })}
                  required
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-sky-400"
                >
                  <option value="">Choose team</option>
                  {myTeamList.map((team) => (
                    <option key={team.id} value={team.id}>{team.name} (ID: {team.id})</option>
                  ))}
                </select>

                <label className="block text-sm font-medium text-slate-700">Student email to invite</label>
                <input
                  value={inviteForm.invitedEmail}
                  onChange={(event) => setInviteForm({ ...inviteForm, invitedEmail: event.target.value })}
                  type="email"
                  required
                  placeholder="student@example.com"
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-sky-400"
                />

                <button className="rounded-2xl bg-sky-600 px-5 py-3 text-white transition hover:bg-sky-500">Send invitation</button>
              </form>
            </div>
          )}

          {selectedSection === 'submit-solution' && (
            <div className="rounded-3xl bg-white p-8 shadow-lg shadow-slate-200">
              <h2 className="text-2xl font-semibold text-slate-900">Submit a solution</h2>
              <form onSubmit={handleSubmitSolution} className="mt-6 space-y-4">
                <label className="block text-sm font-medium text-slate-700">Hackathon</label>
                <select
                  value={submitForm.hackathonId}
                  onChange={(event) => setSubmitForm({ ...submitForm, hackathonId: event.target.value })}
                  required
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-sky-400"
                >
                  <option value="">Choose hackathon</option>
                  {hackathons.map((hackathon) => (
                    <option key={hackathon.id} value={hackathon.id}>{hackathon.title}</option>
                  ))}
                </select>

                <label className="block text-sm font-medium text-slate-700">Team</label>
                <select
                  value={submitForm.teamId}
                  onChange={(event) => setSubmitForm({ ...submitForm, teamId: event.target.value })}
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-sky-400"
                >
                  <option value="">No team / individual</option>
                  {myTeamList.map((team) => (
                    <option key={team.id} value={team.id}>{team.name} (ID: {team.id})</option>
                  ))}
                </select>

                <label className="block text-sm font-medium text-slate-700">Solution description</label>
                <textarea
                  value={submitForm.solution_description}
                  onChange={(event) => setSubmitForm({ ...submitForm, solution_description: event.target.value })}
                  rows={4}
                  required
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-sky-400"
                />

                <label className="block text-sm font-medium text-slate-700">GitHub link</label>
                <input
                  value={submitForm.github_link}
                  onChange={(event) => setSubmitForm({ ...submitForm, github_link: event.target.value })}
                  type="url"
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-sky-400"
                />

                <label className="block text-sm font-medium text-slate-700">Demo link</label>
                <input
                  value={submitForm.demo_link}
                  onChange={(event) => setSubmitForm({ ...submitForm, demo_link: event.target.value })}
                  type="url"
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-sky-400"
                />

                <button className="rounded-2xl bg-sky-600 px-5 py-3 text-white transition hover:bg-sky-500">Submit solution</button>
              </form>
            </div>
          )}

          {selectedSection === 'current-submissions' && (
            <div className="rounded-3xl bg-white p-8 shadow-lg shadow-slate-200">
              <h2 className="text-2xl font-semibold text-slate-900">Current submissions</h2>
              <div className="mt-6 space-y-4">
                {loading ? (
                  <p className="text-sm text-slate-500">Loading…</p>
                ) : submissions.length === 0 ? (
                  <p className="text-sm text-slate-500">No submissions yet.</p>
                ) : (
                  submissions.map((submission) => (
                    <div key={submission.id} className="rounded-2xl border border-slate-200 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-semibold text-slate-900">{submission.hackathon_title}</p>
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">{submission.status}</span>
                      </div>
                      <p className="mt-2 text-sm text-slate-600">Team: {submission.team_name || 'Individual'}</p>
                      <p className="mt-2 text-sm text-slate-600">Submitted at: {new Date(submission.submitted_at).toLocaleString()}</p>
                      {submission.feedbacks && submission.feedbacks.length > 0 ? (
                        <div className="mt-4 rounded-2xl bg-slate-50 p-4">
                          <p className="text-sm font-semibold text-slate-900">Mentor feedback</p>
                          {submission.feedbacks.map((feedback) => (
                            <div key={feedback.id} className="mt-3 border-t border-slate-200 pt-3">
                              <p className="text-sm text-slate-700">{feedback.comments}</p>
                              <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                                <span>Rating: {feedback.rating}/5</span>
                                <span>By: {feedback.mentor_name || feedback.mentor}</span>
                                <span>At: {new Date(feedback.created_at).toLocaleString()}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="mt-4 text-sm text-slate-500">No mentor feedback yet.</p>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {selectedSection === 'incoming-invitations' && (
            <div className="rounded-3xl bg-white p-8 shadow-lg shadow-slate-200">
              <h2 className="text-2xl font-semibold text-slate-900">Incoming invitations</h2>
              <div className="mt-6 space-y-4">
                {invitations.length === 0 ? (
                  <p className="text-sm text-slate-500">No pending invitations.</p>
                ) : (
                  invitations.map((invite) => (
                    <div key={invite.id} className="rounded-2xl border border-slate-200 p-4">
                      <p className="font-semibold text-slate-900">{invite.team_name}</p>
                      <p className="mt-2 text-sm text-slate-600">Invited by {invite.invited_by_name}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        <button
                          onClick={() => handleRespond(invite.id, 'accept')}
                          className="rounded-2xl bg-emerald-600 px-4 py-2 text-sm text-white transition hover:bg-emerald-500"
                        >
                          Accept
                        </button>
                        <button
                          onClick={() => handleRespond(invite.id, 'reject')}
                          className="rounded-2xl bg-red-600 px-4 py-2 text-sm text-white transition hover:bg-red-500"
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {selectedSection === 'your-teams' && (
            <div className="rounded-3xl bg-white p-8 shadow-lg shadow-slate-200">
              <h2 className="text-2xl font-semibold text-slate-900">Your teams</h2>
              <div className="mt-6 space-y-4">
                {myTeamList.length === 0 ? (
                  <p className="text-sm text-slate-500">You have not joined or created any team yet.</p>
                ) : (
                  myTeamList.map((team) => (
                    <div key={team.id} className="rounded-2xl border border-slate-200 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-semibold text-slate-900">{team.name}</p>
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">{team.member_count}/{team.max_members}</span>
                      </div>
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
