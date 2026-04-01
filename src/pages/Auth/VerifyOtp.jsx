import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { verifyOtp } from '../../lib/api.js';

export default function VerifyOtp() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const emailParam = searchParams.get('email') || '';
  const [email, setEmail] = useState(emailParam);
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (emailParam) {
      setEmail(emailParam);
    }
  }, [emailParam]);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    try {
      const data = await verifyOtp({ email, otp });
      setMessage(data.message || 'Email verified successfully. Please sign in.');
      setTimeout(() => navigate('/login'), 1200);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-xl rounded-3xl bg-white p-8 shadow-lg shadow-slate-200">
      <h1 className="text-3xl font-semibold text-slate-900">Verify Email OTP</h1>
      <p className="mt-2 text-slate-600">Enter the 6-digit code from your email to activate your account.</p>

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

        <label className="block">
          <span className="text-sm font-medium text-slate-700">OTP Code</span>
          <input
            value={otp}
            onChange={(event) => setOtp(event.target.value)}
            type="text"
            required
            maxLength={6}
            className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-sky-400"
          />
        </label>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-2xl bg-sky-600 px-4 py-3 text-white transition hover:bg-sky-500 disabled:cursor-not-allowed disabled:bg-slate-400"
        >
          {loading ? 'Verifying…' : 'Verify OTP'}
        </button>
      </form>

      <div className="mt-6 flex flex-col gap-3 text-sm text-slate-600">
        <Link className="text-sky-600 hover:underline" to="/login">Go back to login</Link>
        <Link className="text-sky-600 hover:underline" to="/forgot-password">Reset password</Link>
      </div>
    </div>
  );
}
