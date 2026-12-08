import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnniversaryConfig } from '../config/anniversaryConfig';

interface NavbarProps {
  config: AnniversaryConfig;
  onOpenCustomizer: () => void;
}

const NAV_LINKS = [
  { href: '#gifts', label: 'Gifts' },
  { href: '#timeline', label: 'Timeline' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#letter', label: 'Letter' },
  { href: '#song', label: 'Our Song' },
];

export function Navbar({ config, onOpenCustomizer }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#DFC086]/15 bg-[#0B0608]/88 backdrop-blur-md">
      <div className="mx-auto flex h-14 sm:h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-xl sm:text-2xl font-semibold tracking-wide text-[#FBF7F2] whitespace-nowrap shrink-0 hover:text-[#DFC086] transition-colors"
        >
          {config.couple.partnerOne} &amp; {config.couple.partnerTwo}
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#FBF7F2]/75"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#DFC086] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCustomizer}
            className="hidden sm:inline-flex items-center justify-center rounded-lg border border-[#DFC086]/40 bg-[#5A0F20]/70 px-4 py-2 text-xs font-medium tracking-wide text-[#FBF7F2] hover:bg-[#7A1228] hover:border-[#DFC086] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFC086]"
          >
            Personalize
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#DFC086]/25 text-[#FBF7F2] hover:bg-[#1E0A11] transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#DFC086]/15 bg-[#12070B] px-4 py-4 space-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-[#FBF7F2]/85 hover:bg-[#240B14] hover:text-[#DFC086]"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenCustomizer();
            }}
            className="mt-2 w-full rounded-lg border border-[#DFC086]/45 bg-[#5A0F20] px-4 py-2.5 text-sm font-medium text-[#FBF7F2]"
          >
            Personalize Photos &amp; Letter
          </button>
        </div>
      )}
    </header>
  );
}
