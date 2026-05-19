const features = [
  'User authentication with mobile OTP login',
  'Firebase backend integration (Firestore + Auth)',
  'Product and restaurant listing screens',
  'Cart and checkout workflow',
  'Razorpay payment integration with test & production modes',
  'Push notifications',
  'Real-time data handling',
  'Admin-ready scalable structure',
];

const responsibilities = [
  'Frontend mobile app development',
  'Firebase setup & configuration',
  'Payment integration',
  'API debugging & auth flow implementation',
  'Build & deployment troubleshooting',
  'Testing & validation',
];

const techStack = [
  'React Native', 'Expo', 'Firebase', 'Firestore', 'Firebase Auth',
  'Razorpay', 'JavaScript', 'TypeScript',
];

function BulletList({ items }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-sm text-white/65">
          <span
            className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #10b981, #22d3ee)' }}
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section reveal">
      <div className="max-w-[720px] mb-14">
        <span className="eyebrow">Projects</span>
        <h2 className="h2">Recent work.</h2>
        <p className="lead">Selected projects that show the kind of problems I like to solve and the stack I use to ship them.</p>
      </div>

      <article className="bg-white/[0.04] border border-white/[0.08] rounded-3xl overflow-hidden">
        <div
          className="p-8 border-b border-white/[0.08]"
          style={{ background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.10), rgba(34, 211, 238, 0.05))' }}
        >
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-3.5 bg-accent/[0.15] border border-accent/30 text-[#6ee7b7]">
            Mobile App · Full-stack
          </span>
          <h3 className="text-[26px] font-extrabold tracking-tight mb-3">Grocery &amp; Food Delivery Mobile App</h3>
          <p className="text-white/65 max-w-[720px]">
            A modern mobile application focused on grocery and food-delivery workflows — built with React Native and a Firebase backend, designed with a scalable architecture and an admin-ready data model.
          </p>
        </div>

        <div className="p-8 grid md:grid-cols-[1.2fr_1fr] gap-10">
          <div>
            <h4 className="text-xs font-bold tracking-[0.14em] uppercase text-white/45 mb-3.5">Key features</h4>
            <BulletList items={features} />
          </div>
          <div>
            <h4 className="text-xs font-bold tracking-[0.14em] uppercase text-white/45 mb-3.5">Tech stack</h4>
            <div className="flex flex-wrap gap-2 mb-6">
              {techStack.map((t) => (
                <span key={t} className="px-3.5 py-2 rounded-xl text-[13px] font-medium bg-white/[0.04] border border-white/[0.08]">
                  {t}
                </span>
              ))}
            </div>
            <h4 className="text-xs font-bold tracking-[0.14em] uppercase text-white/45 mb-3.5">Responsibilities</h4>
            <BulletList items={responsibilities} />
          </div>
        </div>
      </article>
    </section>
  );
}
