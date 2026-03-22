export default function Footer() {
  return (
    <footer className="bg-[#38085E] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Wordmark */}
          <a href="/" className="text-xl font-bold select-none">
            <span className="text-white">tutero</span>
            <span className="text-[#AB5DDC]">.studio</span>
          </a>

          {/* Links */}
          <nav className="flex flex-wrap items-center justify-center gap-6 text-sm">
            {['Product', 'Pricing', 'About', 'Blog', 'Help'].map((link) => (
              <a
                key={link}
                href="#"
                className="text-white/60 hover:text-white transition-colors duration-200"
              >
                {link}
              </a>
            ))}
          </nav>

          {/* Tagline */}
          <p className="text-sm text-white/40 italic">
            Made for teachers, by people who get it.
          </p>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-center gap-4 text-xs text-white/30">
          <span>&copy; 2026 Tutero</span>
          <span className="hidden sm:inline">&middot;</span>
          <a href="#" className="hover:text-white/60 transition-colors">Privacy</a>
          <span className="hidden sm:inline">&middot;</span>
          <a href="#" className="hover:text-white/60 transition-colors">Terms</a>
        </div>
      </div>
    </footer>
  );
}
