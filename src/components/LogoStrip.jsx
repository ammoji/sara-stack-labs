/**
 * Trusted-by client logo strip.
 *
 * These are PLACEHOLDER logos — swap them with real client logos as you sign
 * projects. Each item is rendered as an inline SVG wordmark, so you can either:
 *   1. Replace `name` with the real client name (text-only), or
 *   2. Replace the entire entry with an <img src="/clients/your-client.png" />
 *      after dropping a PNG/SVG into `public/clients/`.
 *
 * Until you have ~3 real logos, keep this section visible — it signals scale.
 * Once you have real ones, REMOVE this comment block and the placeholder array.
 */

const logos = [
  { name: 'Northbloom', mark: 'circle' },
  { name: 'Stackwise', mark: 'square' },
  { name: 'Forge Labs', mark: 'triangle' },
  { name: 'Veriflow', mark: 'lines' },
  { name: 'Helio', mark: 'dot' },
  { name: 'Atlas Co', mark: 'ring' },
];

function Mark({ type }) {
  switch (type) {
    case 'circle':
      return (
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
          <circle cx="7" cy="7" r="6" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="7" cy="7" r="2.2" fill="currentColor" />
        </svg>
      );
    case 'square':
      return (
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
          <rect x="1.5" y="1.5" width="11" height="11" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <rect x="5" y="5" width="4" height="4" fill="currentColor" />
        </svg>
      );
    case 'triangle':
      return (
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
          <path d="M7 1.5 L12.5 12 L1.5 12 Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case 'lines':
      return (
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
          <line x1="2" y1="4" x2="12" y2="4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="2" y1="7" x2="9" y2="7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="2" y1="10" x2="11" y2="10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'dot':
      return (
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
          <circle cx="7" cy="7" r="3.5" fill="currentColor" />
        </svg>
      );
    case 'ring':
      return (
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
          <circle cx="7" cy="7" r="5.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
        </svg>
      );
    default:
      return null;
  }
}

export default function LogoStrip() {
  return (
    <section aria-labelledby="trusted-by" className="reveal">
      <div className="max-w-container mx-auto px-6 py-12 md:py-16">
        <p
          id="trusted-by"
          className="text-center text-[11px] uppercase tracking-[0.22em] font-semibold text-white/40 mb-8"
        >
          Trusted by founders &amp; teams at
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 text-white/40">
          {logos.map((l) => (
            <div
              key={l.name}
              className="group flex items-center gap-2.5 transition-colors hover:text-white/75"
              data-placeholder
              title="Placeholder client — replace in src/components/LogoStrip.jsx"
            >
              <span className="text-white/35 group-hover:text-accent-cyan transition-colors">
                <Mark type={l.mark} />
              </span>
              <span className="text-[15px] font-semibold tracking-tight">{l.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
