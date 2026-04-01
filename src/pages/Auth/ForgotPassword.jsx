import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { requestPasswordReset } from '../../lib/api.js';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    try {
      const data = await requestPasswordReset({ email });
      setMessage(data.message || 'If your email exists, a reset code has been sent.');
      setTimeout(() => navigate(`/reset-password?email=${encodeURIComponent(email)}`), 1200);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-xl rounded-3xl bg-white p-8 shadow-lg shadow-slate-200">
      <h1 className="text-3xl font-semibold text-slate-900">Request Password Reset</h1>
      <p className="mt-2 text-slate-600">Enter your email and a reset OTP will be sent to your inbox.</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-6">
        {(error || message) && (
          <div className={`rounded-xl p-4 text-sm ${error ? 'bg-red-50 text-red-700' : 'bg-emerald-50 text-emerald-700'}`}>
            {error || message}
          </div>
        )}

        <label className="block">
          <span className="text-sm font-medium text-slate-700">Email</span>
          <input
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            type="email"
            required
            className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-sky-400"
          />
        </label>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-2xl bg-sky-600 px-4 py-3 text-white transition hover:bg-sky-500 disabled:cursor-not-allowed disabled:bg-slate-400"
        >
          {loading ? 'Requesting…' : 'Send Reset Code'}
        </button>
      </form>

      <div className="mt-6 flex flex-col gap-3 text-sm text-slate-600">
        <Link className="text-sky-600 hover:underline" to="/login">Back to login</Link>
      </div>
    </div>
  );
}
