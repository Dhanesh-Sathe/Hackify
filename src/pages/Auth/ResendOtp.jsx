import { useState } from 'react';
import { Link } from 'react-router-dom';
import { resendOtp } from '../../lib/api.js';

export default function ResendOtp() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    try {
      const data = await resendOtp({ email });
      setMessage(data.message || 'A new OTP has been sent to your email.');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-xl rounded-3xl bg-white p-8 shadow-lg shadow-slate-200">
      <h1 className="text-3xl font-semibold text-slate-900">Resend OTP</h1>
      <p className="mt-2 text-slate-600">If you did not receive your verification code, request a new one here.</p>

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
          {loading ? 'Sending…' : 'Resend code'}
        </button>
      </form>

      <div className="mt-6 text-sm text-slate-600">
        <Link className="text-sky-600 hover:underline" to="/login">Back to login</Link>
      </div>
    </div>
  );
}
