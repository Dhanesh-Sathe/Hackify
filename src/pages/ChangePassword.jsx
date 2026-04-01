import { useState } from 'react';
import { changePassword } from '../lib/api.js';

export default function ChangePassword() {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setMessage('');

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      const data = await changePassword({ old_password: oldPassword, new_password: newPassword, confirm_password: confirmPassword });
      setMessage(data.message || 'Password changed successfully.');
      setOldPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-xl rounded-3xl bg-white p-8 shadow-lg shadow-slate-200">
      <h1 className="text-3xl font-semibold text-slate-900">Change password</h1>
      <p className="mt-2 text-slate-600">Update your current password for this account.</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-6">
        {(error || message) && (
          <div className={`rounded-xl p-4 text-sm ${error ? 'bg-red-50 text-red-700' : 'bg-emerald-50 text-emerald-700'}`}>
            {error || message}
          </div>
        )}

        <label className="block">
          <span className="text-sm font-medium text-slate-700">Current password</span>
          <input
            value={oldPassword}
            onChange={(event) => setOldPassword(event.target.value)}
            type="password"
            required
            className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-sky-400"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-slate-700">New password</span>
          <input
            value={newPassword}
            onChange={(event) => setNewPassword(event.target.value)}
            type="password"
            required
            minLength={6}
            className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-sky-400"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-slate-700">Confirm new password</span>
          <input
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            type="password"
            required
            minLength={6}
            className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-sky-400"
          />
        </label>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-2xl bg-sky-600 px-4 py-3 text-white transition hover:bg-sky-500 disabled:cursor-not-allowed disabled:bg-slate-400"
        >
          {loading ? 'Updating…' : 'Update password'}
        </button>
      </form>
    </div>
  );
}
