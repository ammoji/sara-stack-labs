// Replace the placeholder URLs below with your real profile URLs.
const links = [
  {
    label: 'SaraStackLabs@gmail.com',
    href: 'mailto:SaraStackLabs@gmail.com',
    primary: true,
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
  {
    label: '+91 85278 80902',
    href: 'tel:+918527880902',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/your-linkedin-handle',
    placeholder: true,
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 1 1 8.3 6.5a1.78 1.78 0 0 1-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0 0 13 14.19a.66.66 0 0 0 0 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 0 1 2.7-1.4c1.55 0 3.36.86 3.36 3.66z" />
      </svg>
    ),
  },
  {
    label: 'GitHub',
    href: 'https://github.com/ammoji',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 .5C5.6.5.5 5.6.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.4-2.3 1.2-3.2-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2 1-.3 2-.4 3-.4s2 .1 3 .4c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.2 0 4.5-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.6 18.4.5 12 .5z" />
      </svg>
    ),
  },
  {
    label: 'Upwork',
    href: 'https://www.upwork.com/freelancers/your-upwork-handle',
    placeholder: true,
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.6 6.5c-2.4 0-4.3 1.6-5.1 4-1.2-1.8-2.1-4-2.6-6H8.4v6.6c0 1.3-1 2.3-2.3 2.3s-2.3-1-2.3-2.3V4.5H1.2v6.6c0 2.6 2.1 4.7 4.8 4.7 2.6 0 4.8-2.1 4.8-4.7v-1.1c.5 1 1.1 2 1.8 2.9l-1.5 7.1h2.5l1.1-5.2c1 .6 2.1 1 3.4 1 2.9 0 5.2-2.4 5.2-5.4-.1-3-2.4-5.4-5.3-5.4zm0 8.3c-1 0-2-.4-2.8-1.2l.2-1c.1-.4.5-1.1.6-1.4.5-1.1 1.3-1.7 2.1-1.7 1.5 0 2.7 1.2 2.7 2.7-.1 1.4-1.3 2.6-2.8 2.6z" />
      </svg>
    ),
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section reveal">
      <div
        className="relative overflow-hidden rounded-3xl border border-white/[0.18] p-10 md:p-14 text-center"
        style={{ background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.14), rgba(31, 81, 50, 0.20))' }}
      >
        <span className="eyebrow">Contact</span>
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-3.5">Let's build something together.</h2>
        <p className="text-white/65 max-w-[480px] mx-auto mb-8">
          Whether it's a new app, a Firebase migration, a payment integration, or a stubborn build issue — drop me a line and I'll get back within 24 hours.
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith('mailto') ? undefined : '_blank'}
              rel={l.href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
              className={`btn ${l.primary ? 'btn-primary' : 'btn-secondary'}`}
              data-placeholder={l.placeholder || undefined}
            >
              {l.icon}
              {l.label}
            </a>
          ))}
        </div>

        <div className="mt-10 pt-7 border-t border-white/[0.08] text-sm text-white/55 flex flex-col sm:flex-row sm:items-center sm:justify-center gap-2 sm:gap-6">
          <span className="inline-flex items-center gap-2">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>Sara Stack Labs · 1268, Sector 2, Ballabgarh, Faridabad, Haryana 121004, India</span>
          </span>
        </div>

        <p className="mt-7 text-xs text-white/40">
          Edit <span className="font-mono text-white/55">href</span> attributes on the LinkedIn / GitHub / Upwork buttons in{' '}
          <span className="font-mono text-white/55">src/components/Contact.jsx</span> to add your real profile URLs.
        </p>
      </div>
    </section>
  );
}
