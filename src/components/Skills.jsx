const groups = [
  {
    accent: 'mobile',
    iconBg: 'bg-accent/[0.14]',
    iconColor: 'text-accent',
    glow: 'rgba(16, 185, 129, 0.22)',
    title: 'Mobile App Development',
    chips: ['React Native', 'Expo', 'Android / iOS', 'App publishing', 'Push notifications', 'Deep linking', 'Responsive UI'],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <line x1="12" y1="18" x2="12.01" y2="18" />
      </svg>
    ),
  },
  {
    accent: 'backend',
    iconBg: 'bg-accent-cyan/[0.12]',
    iconColor: 'text-accent-cyan',
    glow: 'rgba(34, 211, 238, 0.18)',
    title: 'Backend & Database',
    chips: ['Firebase Auth', 'Firestore', 'Cloud Functions', 'Firebase Hosting', 'Realtime DB', 'REST APIs', 'JSON'],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      </svg>
    ),
  },
  {
    accent: 'payment',
    iconBg: 'bg-amber-500/[0.12]',
    iconColor: 'text-amber-400',
    glow: 'rgba(245, 158, 11, 0.18)',
    title: 'Payment Integration',
    chips: ['Razorpay', 'Payment workflows', 'Webhooks', 'Test & production setup'],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <line x1="2" y1="10" x2="22" y2="10" />
      </svg>
    ),
  },
  {
    accent: 'cloud',
    iconBg: 'bg-sky-500/[0.12]',
    iconColor: 'text-sky-400',
    glow: 'rgba(14, 165, 233, 0.18)',
    title: 'Cloud & DevOps',
    chips: ['Expo EAS Build', 'GitHub', 'CI/CD basics', 'Env management', 'Build debugging'],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
      </svg>
    ),
  },
  {
    accent: 'qa',
    iconBg: 'bg-green-500/[0.12]',
    iconColor: 'text-green-400',
    glow: 'rgba(74, 222, 128, 0.18)',
    title: 'QA & Testing',
    chips: ['Smoke testing', 'Regression', 'Test cases', 'Integration testing', 'UAT support', 'Bug tracking'],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  },
  {
    accent: 'enterprise',
    iconBg: 'bg-yellow-500/[0.12]',
    iconColor: 'text-yellow-400',
    glow: 'rgba(250, 204, 21, 0.18)',
    title: 'Enterprise & Integration',
    chips: ['API integrations', 'Oracle / ERP', 'ADP integrations', 'SSO validation', 'FTP / SOA'],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
      </svg>
    ),
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section reveal">
      <div className="max-w-[720px] mb-14">
        <span className="eyebrow">Skills</span>
        <h2 className="h2">A practical, production-tested stack.</h2>
        <p className="lead">
          The tools I reach for daily — chosen because they ship fast, scale cleanly, and survive real users.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {groups.map((g) => (
          <div
            key={g.title}
            className="group relative overflow-hidden bg-white/[0.04] border border-white/[0.08] rounded-2xl p-6 transition-all hover:-translate-y-1 hover:bg-white/[0.07] hover:border-white/[0.18]"
          >
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
              style={{
                background: `radial-gradient(circle at top right, ${g.glow} 0%, transparent 60%)`,
              }}
            />
            <div className={`relative w-11 h-11 rounded-xl grid place-items-center mb-4 ${g.iconBg} ${g.iconColor}`}>
              {g.icon}
            </div>
            <h3 className="relative text-[17px] font-bold mb-3">{g.title}</h3>
            <div className="relative flex flex-wrap gap-1.5">
              {g.chips.map((c) => (
                <span key={c} className="chip">{c}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
