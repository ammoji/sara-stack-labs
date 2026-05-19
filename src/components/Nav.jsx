import { useState } from 'react';

const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#services', label: 'Services' },
  { href: '#contact', label: 'Contact' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-bg/70 border-b border-white/[0.08]">
      <div className="max-w-container mx-auto flex items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-3 group" aria-label="Sara Stack Labs — Home">
          <svg
            width="36"
            height="36"
            viewBox="0 0 64 64"
            xmlns="http://www.w3.org/2000/svg"
            className="flex-shrink-0 transition-transform group-hover:scale-105"
            style={{ filter: 'drop-shadow(0 6px 16px rgba(16, 185, 129, 0.35))' }}
            aria-hidden="true"
          >
            <polygon
              points="32,4 58,18 58,46 32,60 6,46 6,18"
              fill="#1f5132"
              stroke="#1f5132"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <text
              x="32"
              y="42"
              fontFamily="Georgia, serif"
              fontSize="30"
              fontWeight="700"
              fill="white"
              textAnchor="middle"
            >
              S
            </text>
          </svg>
          <span className="flex flex-col leading-none">
            <span className="font-extrabold tracking-tight text-[15px]">Sara Stack Labs</span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-accent mt-1 font-semibold">Built for Scale</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-white/60 hover:text-white transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-white transition-all hover:-translate-y-0.5"
          style={{
            background: 'linear-gradient(135deg, #10b981, #1f5132)',
            boxShadow: '0 8px 22px rgba(16, 185, 129, 0.32)',
          }}
        >
          Hire Us
        </a>

        <button
          className="md:hidden p-2 text-white"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-bg-soft border-b border-white/[0.08]">
          <div className="max-w-container mx-auto px-6">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-white/70 border-b border-white/[0.06] last:border-b-0 hover:text-white"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
