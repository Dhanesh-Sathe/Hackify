import { useEffect, useState } from 'react';
import { mentoredTeams, mentorSubmissions, provideFeedback, updateSubmissionStatus } from '../../lib/api.js';
import Toast from '../../components/Toast.jsx';
import DashboardSidebar from '../../components/DashboardSidebar.jsx';

export default function FacultyDashboard({ user }) {
  const [teams, setTeams] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [feedbackForms, setFeedbackForms] = useState({});
  const [openFeedback, setOpenFeedback] = useState(null);
  const [selectedSection, setSelectedSection] = useState('overview');

  const dashboardSections = [
    { id: 'overview', label: 'Overview' },
    { id: 'mentored-teams', label: 'Mentored teams' },
    { id: 'assigned-submissions', label: 'Assigned submissions' },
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
      const [teamsData, submissionsData] = await Promise.all([mentoredTeams(), mentorSubmissions()]);
      setTeams(teamsData);
      setSubmissions(submissionsData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleFeedbackSubmit(submissionId, event) {
    event.preventDefault();
    setError('');
    setMessage('');
    try {
      const payload = {
        comments: '',
        rating: 5,
        ...(feedbackForms[submissionId] || {}),
      };
      await provideFeedback(submissionId, payload);
      setMessage('Feedback sent successfully.');
      setFeedbackForms((current) => ({ ...current, [submissionId]: { comments: '', rating: 5 } }));
      loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleStatusUpdate(submissionId, status) {
    setError('');
    setMessage('');
    try {
      await updateSubmissionStatus(submissionId, { status });
      setMessage(`Submission status updated to ${status}.`);
      loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  function handleFeedbackChange(submissionId, field, value) {
    setFeedbackForms((current) => ({
      ...current,
      [submissionId]: {
        ...current[submissionId],
        [field]: value,
      },
    }));
  }

  return (
    <div className="space-y-10">
      <Toast message={message} error={error} onClose={() => { setMessage(''); setError(''); }} />
      <section className="rounded-3xl bg-white p-8 shadow-lg shadow-slate-200">
        <h1 className="text-3xl font-semibold text-slate-900">Mentor dashboard</h1>
        <p className="mt-2 text-slate-600">Good to see you, {user.name}. Review submissions from mentored teams and leave feedback.</p>
        <p className="mt-1 text-sm text-slate-500">Your Mentor ID: <span className="font-semibold text-slate-700">{user.id}</span></p>
        {(error || message) && (
          <div className={`mt-6 rounded-xl p-4 text-sm ${error ? 'bg-red-50 text-red-700' : 'bg-emerald-50 text-emerald-700'}`}>
            {error || message}
          </div>
        )}
      </section>

      <section className="grid gap-8 lg:grid-cols-[240px_1fr]">
        <DashboardSidebar
          title="Mentor menu"
          sections={dashboardSections}
          activeSection={selectedSection}
          onSectionSelect={setSelectedSection}
        />
        <div className="space-y-8">
          {selectedSection === 'overview' && (
            <div className="rounded-3xl bg-white p-8 shadow-lg shadow-slate-200">
              <h2 className="text-2xl font-semibold text-slate-900">Overview</h2>
              <p className="mt-3 text-slate-600">Your mentor dashboard is ready. Use the sidebar to review your teams and assigned submissions.</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-50 p-6">
                  <p className="text-xs uppercase tracking-[0.32em] text-slate-500">Teams</p>
                  <p className="mt-4 text-3xl font-semibold text-slate-900">{teams.length}</p>
                  <p className="mt-2 text-sm text-slate-500">Assigned mentored teams</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-6">
                  <p className="text-xs uppercase tracking-[0.32em] text-slate-500">Submissions</p>
                  <p className="mt-4 text-3xl font-semibold text-slate-900">{submissions.length}</p>
                  <p className="mt-2 text-sm text-slate-500">Pending reviews</p>
                </div>
              </div>
            </div>
          )}

          {selectedSection === 'mentored-teams' && (
            <div className="rounded-3xl bg-white p-8 shadow-lg shadow-slate-200">
              <h2 className="text-2xl font-semibold text-slate-900">Mentored teams</h2>
              <div className="mt-6 space-y-4">
                {loading ? (
                  <p className="text-sm text-slate-500">Loading…</p>
                ) : teams.length === 0 ? (
                  <p className="text-sm text-slate-500">No teams are assigned to you yet.</p>
                ) : (
                  teams.map((team) => (
                    <div key={team.id} className="rounded-2xl border border-slate-200 p-4">
                      <p className="font-semibold text-slate-900">{team.name}</p>
                      <p className="mt-2 text-sm text-slate-600">Members: {team.member_count}/{team.max_members}</p>
                      <p className="mt-2 text-sm text-slate-600">Created by: {team.created_by_name}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {selectedSection === 'assigned-submissions' && (
            <div className="rounded-3xl bg-white p-8 shadow-lg shadow-slate-200">
              <h2 className="text-2xl font-semibold text-slate-900">Assigned submissions</h2>
              <div className="mt-6 space-y-4">
                {loading ? (
                  <p className="text-sm text-slate-500">Loading…</p>
                ) : submissions.length === 0 ? (
                  <p className="text-sm text-slate-500">You have no submission reviews pending.</p>
                ) : (
                  submissions.map((submission) => (
                    <div key={submission.id} className="rounded-2xl border border-slate-200 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-semibold text-slate-900">{submission.team_name || 'Team'}</p>
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">{submission.status}</span>
                      </div>
                      <p className="mt-2 text-sm text-slate-600">Hackathon: {submission.hackathon_title}</p>
                      <p className="mt-2 text-sm text-slate-600">Student: {submission.student_name || 'Unknown'} (ID: {submission.student})</p>
                      <p className="mt-2 text-sm text-slate-600">Team ID: {submission.team || 'Individual'}</p>
                      <p className="mt-2 text-sm text-slate-600">Submitted at: {new Date(submission.submitted_at).toLocaleString()}</p>
                      <p className="mt-4 text-sm text-slate-700">{submission.solution_description}</p>

                      <div className="mt-4 space-y-3">
                        {submission.github_link && (
                          <p className="text-sm">
                            GitHub: <a href={submission.github_link} target="_blank" rel="noreferrer" className="font-medium text-sky-600 hover:underline">{submission.github_link}</a>
                          </p>
                        )}
                        {submission.demo_link && (
                          <p className="text-sm">
                            Demo: <a href={submission.demo_link} target="_blank" rel="noreferrer" className="font-medium text-sky-600 hover:underline">{submission.demo_link}</a>
                          </p>
                        )}
                        {!submission.github_link && !submission.demo_link && (
                          <p className="text-sm text-slate-500">No GitHub or demo link provided.</p>
                        )}
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2">
                        <button
                          onClick={() => handleStatusUpdate(submission.id, 'approved')}
                          className="rounded-2xl bg-emerald-600 px-4 py-2 text-white transition hover:bg-emerald-500"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleStatusUpdate(submission.id, 'rejected')}
                          className="rounded-2xl bg-red-600 px-4 py-2 text-white transition hover:bg-red-500"
                        >
                          Reject
                        </button>
                        <button
                          onClick={() => setOpenFeedback(openFeedback === submission.id ? null : submission.id)}
                          className="rounded-2xl bg-slate-600 px-4 py-2 text-white transition hover:bg-slate-500"
                        >
                          {openFeedback === submission.id ? 'Hide feedback' : 'Give feedback'}
                        </button>
                      </div>

                      {openFeedback === submission.id && (
                        <form onSubmit={(event) => handleFeedbackSubmit(submission.id, event)} className="mt-5 space-y-4 rounded-2xl bg-slate-50 p-4">
                          <label className="block text-sm font-medium text-slate-700">Comments</label>
                          <textarea
                            value={feedbackForms[submission.id]?.comments || ''}
                            onChange={(event) => handleFeedbackChange(submission.id, 'comments', event.target.value)}
                            rows={3}
                            required
                            className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-sky-400"
                          />

                          <label className="block text-sm font-medium text-slate-700">Rating</label>
                          <select
                            value={feedbackForms[submission.id]?.rating || 5}
                            onChange={(event) => handleFeedbackChange(submission.id, 'rating', Number(event.target.value))}
                            className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-sky-400"
                          >
                            {[5, 4, 3, 2, 1].map((value) => (
                              <option key={value} value={value}>{value}</option>
                            ))}
                          </select>

                          <button className="rounded-2xl bg-sky-600 px-5 py-3 text-white transition hover:bg-sky-500">Submit feedback</button>
                        </form>
                      )}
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
