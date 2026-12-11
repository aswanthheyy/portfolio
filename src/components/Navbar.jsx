import { useEffect, useState } from 'react';
import { Menu, ShieldCheck, X } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';

export default function Navbar({ activeSection }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-[#1F2028] bg-[#060608]/92 backdrop-blur-md'
          : 'border-b border-transparent bg-[#060608]/75 backdrop-blur-sm'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#top"
          className="group inline-flex items-center gap-2.5 rounded-lg px-1 py-1 text-sm font-semibold tracking-tight text-[#F5F5F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#1F2028] bg-[#0F1014] text-red-500 transition-colors group-hover:border-red-500/45">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="font-serif text-lg font-medium tracking-tight">
            {PERSONAL_INFO.name}
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`rounded-lg px-3.5 py-2 text-sm transition-colors ${
                  isActive
                    ? 'bg-[#14151A] font-medium text-red-400'
                    : 'text-[#A1A1AA] hover:bg-[#0F1014] hover:text-[#F5F5F7]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Right CTA + Mobile Menu Button */}
        <div className="flex items-center gap-2.5">
          <a
            href="#contact"
            className="hidden rounded-lg border border-red-500/40 bg-red-600/10 px-4 py-2 text-xs font-medium text-red-300 transition-colors hover:border-red-500 hover:bg-red-600 hover:text-white sm:inline-flex"
          >
            Contact
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1F2028] bg-[#0F1014] text-[#E4E4E7] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav"
          className="border-t border-[#1F2028] bg-[#060608]/98 px-4 pt-3 pb-6 backdrop-blur-md md:hidden"
        >
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3.5 py-2.5 text-sm transition-colors ${
                    isActive
                      ? 'bg-[#14151A] font-medium text-red-400'
                      : 'text-[#A1A1AA] hover:bg-[#0F1014] hover:text-[#F5F5F7]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
