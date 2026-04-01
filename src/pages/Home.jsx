import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-sky-600 to-indigo-700 text-white">
      <div className="container mx-auto px-4 py-20">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <p className="mb-4 inline-flex rounded-full bg-white/10 px-4 py-2 text-sm uppercase tracking-[0.3em] text-sky-100">
              Hackify SPA</p>
            <h1 className="text-4xl font-semibold leading-tight md:text-5xl">
              Build hackathon teams, submit solutions, and review with one dashboard.
            </h1>
            <p className="mt-6 max-w-2xl text-slate-100/90">
              Complete frontend for the Hackify backend. Role-based pages for students, mentors, and admins with JWT login, team management, hackathon creation, submissions, reviews, and feedback.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                to="/register"
                className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-slate-900/20 transition hover:bg-slate-100"
              >
                Register Now
              </Link>
              <Link
                to="/login"
                className="rounded-full border border-white/50 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Login
              </Link>
            </div>
          </div>

          <div className="rounded-3xl bg-white/10 p-8 shadow-2xl shadow-black/10 backdrop-blur xl:p-10">
            <h2 className="text-2xl font-semibold text-white">What you can do</h2>
            <ul className="mt-6 space-y-4 text-slate-100">
              <li>• Register and verify with OTP.</li>
              <li>• Create teams, send invitations, accept invites.</li>
              <li>• Submit hackathon solutions and review results.</li>
              <li>• Admin can create hackathons and assign mentors.</li>
              <li>• Mentors can review assigned submissions and leave feedback.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
