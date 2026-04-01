import { useEffect } from 'react';

export default function Toast({ message, error, onClose }) {
  useEffect(() => {
    if (!message && !error) return;
    const timer = window.setTimeout(() => {
      onClose();
    }, 4200);
    return () => window.clearTimeout(timer);
  }, [message, error, onClose]);

  if (!message && !error) return null;

  return (
    <div className="fixed right-6 top-6 z-50 w-full max-w-md rounded-3xl border border-slate-700/20 bg-slate-950/95 p-4 shadow-2xl shadow-slate-900/30 ring-1 ring-white/10 backdrop-blur-xl">
      <div className={`flex items-start gap-4 ${error ? 'text-red-100' : 'text-emerald-100'}`}>
        <div className={`mt-1 flex h-10 w-10 flex-none items-center justify-center rounded-2xl ${error ? 'bg-red-600/20' : 'bg-emerald-600/20'}`}>
          <span className="text-lg">{error ? '!' : '✓'}</span>
        </div>
        <div className="min-w-0 flex-1 space-y-1 text-sm leading-6">
          <p className="font-semibold">{error ? 'Error' : 'Success'}</p>
          <p className="break-words">{error || message}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-full px-2 py-1 text-slate-400 transition hover:bg-slate-800 hover:text-white"
          aria-label="Close notification"
        >
          ×
        </button>
      </div>
    </div>
  );
}
