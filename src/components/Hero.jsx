const stats = [
  { num: 'React Native', label: 'Mobile development' },
  { num: 'Firebase', label: 'Backend & auth' },
  { num: 'API + QA', label: 'Integration & testing' },
];

export default function Hero() {
  return (
    <section className="pt-20 pb-16">
      <div className="max-w-container mx-auto px-6">
        <span className="reveal inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/[0.18] bg-accent/[0.08] text-sm text-white/70 mb-6">
          <span className="pulse-dot" />
          Sara Stack Labs · Built for Scale · Taking on new projects
        </span>

        <h1 className="reveal text-[clamp(36px,6.5vw,64px)] font-extrabold tracking-[-0.03em] leading-[1.05] mb-5 max-w-[920px]">
          Hi, I'm Aman.
          <br />
          <span className="gradient-text">We build mobile apps that ship — and scale.</span>
        </h1>

        <p className="reveal text-[clamp(16px,1.6vw,19px)] text-white/60 max-w-[640px] mb-9">
          At <span className="text-white font-semibold">Sara Stack Labs</span>, we build scalable mobile apps with React Native and Expo, integrate Firebase backends and payment gateways, and ship reliable cloud-connected products — for founders, agencies, and enterprise teams, on projects ranging from quick fixes to multi-month product builds.
        </p>

        <div className="reveal flex flex-wrap gap-3">
          <a href="#contact" className="btn btn-primary">
            Start a project
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </a>
          <a href="#projects" className="btn btn-secondary">View work</a>
        </div>

        <div className="reveal grid grid-cols-1 sm:grid-cols-3 gap-4 mt-16 max-w-[600px]">
          {stats.map((s) => (
            <div key={s.num} className="p-5 rounded-2xl bg-white/[0.04] border border-white/[0.08]">
              <div
                className="text-[22px] font-extrabold tracking-tight bg-clip-text text-transparent"
                style={{ backgroundImage: 'linear-gradient(135deg, #34d399, #22d3ee)' }}
              >
                {s.num}
              </div>
              <div className="text-xs text-white/60 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
