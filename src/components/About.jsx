const facts = [
  {
    title: 'Mobile-first.',
    text: 'React Native + Expo, Android & iOS.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <line x1="12" y1="18" x2="12.01" y2="18" />
      </svg>
    ),
  },
  {
    title: 'Full-stack capable.',
    text: 'Firebase, REST APIs, Cloud Functions.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="7.5 4.21 12 6.81 16.5 4.21" />
        <polyline points="7.5 19.79 7.5 14.6 3 12" />
        <polyline points="21 12 16.5 14.6 16.5 19.79" />
      </svg>
    ),
  },
  {
    title: 'QA mindset.',
    text: 'Smoke, regression, UAT, bug tracking.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  },
  {
    title: 'Remote-ready.',
    text: 'Enterprise integrations and freelance projects.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    title: 'Based in India.',
    text: 'Ballabgarh, Faridabad — Haryana. Working with clients worldwide.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
];

export default function About() {
  return (
    <section id="about" className="section reveal">
      <div className="max-w-[720px] mb-14">
        <span className="eyebrow">About</span>
        <h2 className="h2">Software engineer focused on shipping practical products.</h2>
      </div>

      <div className="grid md:grid-cols-[1.4fr_1fr] gap-10 items-start">
        <div className="space-y-4 text-white/60 text-base leading-relaxed">
          <p>
            I'm <strong className="text-white font-semibold">Aman Sorout</strong>, the founder of <strong className="text-white font-semibold">Sara Stack Labs</strong> — a software studio focused on{' '}
            <strong className="text-white font-semibold">
              mobile app development, API integrations, enterprise systems support, QA testing, and cloud-based application setup
            </strong>
            . We take projects end-to-end — from authentication flows and payment gateways to build troubleshooting and UAT — for founders, agencies, and enterprise teams, on engagements ranging from quick fixes to multi-month product builds.
          </p>
          <p>
            Our day-to-day stack revolves around{' '}
            <strong className="text-white font-semibold">React Native, Expo, Firebase, and REST APIs</strong>, with deep working knowledge of EAS Build, Razorpay, push notifications, deep linking, and Firestore. On the enterprise side we've delivered integrations across ERP, ADP, SSO, FTP, and SOA flows.
          </p>
          <p>
            We enjoy solving real technical problems, improving user experience, and shipping things that actually work in production. If you need a mobile app built, a Firebase backend wired up, a payment gateway integrated, or a tricky build issue debugged — let's talk.
          </p>
        </div>

        <aside className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-7">
          <h3 className="text-xs font-bold tracking-[0.1em] uppercase text-white/45 mb-4">Quick facts</h3>
          <div className="space-y-0">
            {facts.map((f, i) => (
              <div
                key={f.title}
                className={`flex items-start gap-3 py-2.5 ${i > 0 ? 'border-t border-white/[0.08]' : ''}`}
              >
                <span className="text-accent-cyan flex-shrink-0 mt-0.5">{f.icon}</span>
                <div className="text-sm text-white/65">
                  <strong className="text-white font-semibold">{f.title}</strong> {f.text}
                </div>
              </div>
            ))}
            <div className="flex items-start gap-3 py-2.5 border-t border-white/[0.08]">
              <span className="text-accent-cyan flex-shrink-0 mt-0.5">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </span>
              <div className="text-sm text-white/65">
                <strong className="text-white font-semibold">Email.</strong>{' '}
                <a href="mailto:SaraStackLabs@gmail.com" className="text-accent-cyan hover:underline">
                  SaraStackLabs@gmail.com
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3 py-2.5 border-t border-white/[0.08]">
              <span className="text-accent-cyan flex-shrink-0 mt-0.5">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>
              <div className="text-sm text-white/65">
                <strong className="text-white font-semibold">Phone.</strong>{' '}
                <a href="tel:+918527880902" className="text-accent-cyan hover:underline">
                  +91 85278 80902
                </a>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
