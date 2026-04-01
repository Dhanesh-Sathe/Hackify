import { Link } from 'react-router-dom';

export default function NavBar({ user, onLogout }) {
  return (
    <header className="bg-slate-950 text-white shadow-sm">
      <div className="container mx-auto flex flex-wrap items-center justify-between gap-3 px-4 py-4">
        <div>
          <Link to="/" className="text-xl font-semibold tracking-tight hover:text-sky-300">
            Hackify
          </Link>
          <p className="text-xs text-slate-400">Weekly Hackathon Platform</p>
        </div>

        <nav className="flex flex-wrap items-center gap-3 text-sm">
          <Link className="rounded-md px-3 py-2 hover:bg-slate-800" to="/">
            Home
          </Link>
          {user ? (
            <>
              <Link className="rounded-md px-3 py-2 hover:bg-slate-800" to="/dashboard">
                Dashboard
              </Link>
              <Link className="rounded-md px-3 py-2 hover:bg-slate-800" to="/change-password">
                Change Password
              </Link>
            </>
          ) : (
            <>
              <Link className="rounded-md px-3 py-2 hover:bg-slate-800" to="/login">
                Login
              </Link>
              <Link className="rounded-md px-3 py-2 hover:bg-slate-800" to="/register">
                Register
              </Link>
            </>
          )}
        </nav>

        {user ? (
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <div className="rounded-md bg-slate-800 px-3 py-2 text-slate-200">
              {user.name} • {user.role}
            </div>
            <button
              onClick={onLogout}
              className="rounded-md bg-sky-500 px-3 py-2 text-white transition hover:bg-sky-400"
            >
              Logout
            </button>
          </div>
        ) : null}
      </div>
    </header>
  );
}
