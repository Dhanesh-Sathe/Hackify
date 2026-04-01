const API_BASE = import.meta.env.VITE_API_URL || 'https://hackify-backend.onrender.com';

function getAuthHeaders() {
  const raw = localStorage.getItem('hackify-auth');
  if (!raw) return {};
  try {
    const auth = JSON.parse(raw);
    return auth?.access ? { Authorization: `Bearer ${auth.access}` } : {};
  } catch {
    return {};
  }
}

async function request(path, { method = 'GET', body, auth = false } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (auth) Object.assign(headers, getAuthHeaders());

  const response = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  let data = null;
  try {
    data = await response.json();
  } catch (error) {
    // ignore parse errors
  }

  if (!response.ok) {
    const message = data?.detail || data?.error || data?.message || 'Request failed';
    throw new Error(typeof message === 'string' ? message : JSON.stringify(message));
  }

  return data;
}

export const register = (payload) => request('/api/auth/register/', { method: 'POST', body: payload });
export const verifyOtp = (payload) => request('/api/auth/verify-otp/', { method: 'POST', body: payload });
export const login = (payload) => request('/api/auth/login/', { method: 'POST', body: payload });
export const getProfile = () => request('/api/auth/profile/', { auth: true });
export const requestPasswordReset = (payload) => request('/api/auth/password-reset/request/', { method: 'POST', body: payload });
export const confirmPasswordReset = (payload) => request('/api/auth/password-reset/confirm/', { method: 'POST', body: payload });
export const resendOtp = (payload) => request('/api/auth/resend-otp/', { method: 'POST', body: payload });
export const changePassword = (payload) => request('/api/auth/change-password/', { method: 'POST', body: payload, auth: true });

export const createHackathon = (payload) => request('/api/hackathons/create/', { method: 'POST', body: payload, auth: true });
export const listHackathons = () => request('/api/hackathons/list/', { auth: true });
export const getHackathon = (hackathonId) => request(`/api/hackathons/${hackathonId}/`, { auth: true });
export const submitSolution = (hackathonId, payload) => request(`/api/hackathons/${hackathonId}/submit/`, { method: 'POST', body: payload, auth: true });
export const mySubmissions = () => request('/api/hackathons/my-submissions/', { auth: true });
export const mentorSubmissions = () => request('/api/hackathons/mentor/submissions/', { auth: true });
export const provideFeedback = (submissionId, payload) => request(`/api/hackathons/submission/${submissionId}/feedback/`, { method: 'POST', body: payload, auth: true });
export const updateSubmissionStatus = (submissionId, payload) => request(`/api/hackathons/submission/${submissionId}/status/`, { method: 'PUT', body: payload, auth: true });

export const createTeam = (payload) => request('/api/teams/create/', { method: 'POST', body: payload, auth: true });
export const listTeams = () => request('/api/teams/list/', { auth: true });
export const myTeams = () => request('/api/teams/my-teams/', { auth: true });
export const teamDetail = (teamId) => request(`/api/teams/${teamId}/`, { auth: true });
export const sendInvitation = (teamId, payload) => request(`/api/teams/${teamId}/invite/`, { method: 'POST', body: payload, auth: true });
export const myInvitations = () => request('/api/teams/invitations/', { auth: true });
export const respondInvitation = (invitationId, payload) => request(`/api/teams/invitations/${invitationId}/respond/`, { method: 'POST', body: payload, auth: true });
export const assignMentor = (teamId, payload) => request(`/api/teams/${teamId}/assign-mentor/`, { method: 'POST', body: payload, auth: true });
export const mentoredTeams = () => request('/api/teams/mentored/', { auth: true });
