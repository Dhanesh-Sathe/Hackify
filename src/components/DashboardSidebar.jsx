export default function DashboardSidebar({ title, sections, activeSection, onSectionSelect }) {
  return (
    <aside className="rounded-3xl bg-slate-950/95 p-6 text-slate-100 shadow-2xl shadow-slate-800/20 ring-1 ring-white/10">
      <div className="mb-6">
        <p className="text-xs uppercase tracking-[0.32em] text-sky-400">{title}</p>
        <h2 className="mt-3 text-xl font-semibold text-white">Quick actions</h2>
      </div>
      <nav className="space-y-2 text-sm">
        {sections.map((section) => (
          <button
            key={section.id}
            type="button"
            onClick={() => onSectionSelect(section.id)}
            className={`w-full text-left rounded-2xl px-4 py-3 transition ${activeSection === section.id ? 'bg-slate-800 text-white' : 'text-slate-200 hover:bg-slate-800 hover:text-white'}`}
          >
            {section.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}
