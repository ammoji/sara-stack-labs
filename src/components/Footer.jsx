export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/[0.08] mt-16 py-10 text-xs text-white/45">
      <div className="max-w-container mx-auto px-6 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div className="space-y-1.5">
          <div className="font-semibold text-white/75">Sara Stack Labs</div>
          <div className="text-[11px] uppercase tracking-[0.18em] font-semibold text-accent">Built for Scale</div>
          <div className="pt-1">1268, Sector 2, Ballabgarh, Faridabad,</div>
          <div>Haryana 121004, India</div>
        </div>
        <div className="space-y-1.5 md:text-right">
          <div>
            <a href="mailto:SaraStackLabs@gmail.com" className="hover:text-white/80 transition-colors">SaraStackLabs@gmail.com</a>
          </div>
          <div>
            <a href="tel:+918527880902" className="hover:text-white/80 transition-colors">+91 85278 80902</a>
          </div>
          <div className="flex gap-3 md:justify-end pt-1">
            <a href="#about" className="hover:text-white/80 transition-colors">About</a>
            <span>·</span>
            <a href="#projects" className="hover:text-white/80 transition-colors">Projects</a>
            <span>·</span>
            <a href="#services" className="hover:text-white/80 transition-colors">Services</a>
            <span>·</span>
            <a href="#contact" className="hover:text-white/80 transition-colors">Contact</a>
          </div>
        </div>
      </div>
      <div className="max-w-container mx-auto px-6 pt-6 mt-6 border-t border-white/[0.06] text-center text-white/35">
        &copy; {year} Sara Stack Labs. Founded by Aman Sorout. Built with care.
      </div>
    </footer>
  );
}
