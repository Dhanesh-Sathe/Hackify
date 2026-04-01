import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl rounded-3xl bg-white p-12 text-center shadow-lg shadow-slate-200">
      <h1 className="text-5xl font-semibold text-slate-900">404</h1>
      <p className="mt-4 text-lg text-slate-600">Page not found.</p>
      <Link
        to="/"
        className="mt-8 inline-flex rounded-2xl bg-sky-600 px-6 py-3 text-white transition hover:bg-sky-500"
      >
        Back to home
      </Link>
    </div>
  );
}
