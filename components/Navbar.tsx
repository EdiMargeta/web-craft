'use client';
import { useState, useEffect } from 'react';
import { translations, Lang } from '@/lib/translations';

interface NavbarProps {
  lang: Lang;
  setLang: (l: Lang) => void;
}

export default function Navbar({ lang, setLang }: NavbarProps) {
  const t = translations[lang].nav;
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-dark-900/95 backdrop-blur-md border-b border-white/5 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2 group"
        >
          <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">
            W
          </div>
          <span className="font-display font-bold text-white text-xl">
            WebCraft<span className="text-brand-500">HR</span>
          </span>
        </button>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() => scrollTo('services')}
            className="text-white/70 hover:text-white text-sm font-medium transition-colors"
          >
            {t.services}
          </button>
          <button
            onClick={() => scrollTo('pricing')}
            className="text-white/70 hover:text-white text-sm font-medium transition-colors"
          >
            {t.pricing}
          </button>
          <button
            onClick={() => scrollTo('contact')}
            className="text-white/70 hover:text-white text-sm font-medium transition-colors"
          >
            {t.contact}
          </button>
        </div>

        {/* Right side */}
        <div className="hidden md:flex items-center gap-4">
          {/* Language switcher */}
          <div className="flex items-center gap-1 bg-white/5 border border-white/10 rounded-full p-1">
            <button
              onClick={() => setLang('hr')}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                lang === 'hr'
                  ? 'bg-brand-500 text-white'
                  : 'text-white/50 hover:text-white'
              }`}
            >
              HR
            </button>
            <button
              onClick={() => setLang('en')}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                lang === 'en'
                  ? 'bg-brand-500 text-white'
                  : 'text-white/50 hover:text-white'
              }`}
            >
              EN
            </button>
          </div>

          <button
            onClick={() => scrollTo('contact')}
            className="btn-shine bg-brand-500 hover:bg-brand-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-colors"
          >
            {t.cta}
          </button>
        </div>

        {/* Mobile menu toggle */}
        <div className="flex md:hidden items-center gap-3">
          <div className="flex items-center gap-1 bg-white/5 border border-white/10 rounded-full p-1">
            <button
              onClick={() => setLang('hr')}
              className={`px-2.5 py-0.5 rounded-full text-xs font-semibold transition-all ${
                lang === 'hr' ? 'bg-brand-500 text-white' : 'text-white/50'
              }`}
            >
              HR
            </button>
            <button
              onClick={() => setLang('en')}
              className={`px-2.5 py-0.5 rounded-full text-xs font-semibold transition-all ${
                lang === 'en' ? 'bg-brand-500 text-white' : 'text-white/50'
              }`}
            >
              EN
            </button>
          </div>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-white p-2"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-dark-800/98 backdrop-blur-md border-t border-white/5 px-4 py-4 flex flex-col gap-3">
          <button onClick={() => scrollTo('services')} className="text-white/80 text-left py-2 text-sm font-medium">
            {t.services}
          </button>
          <button onClick={() => scrollTo('pricing')} className="text-white/80 text-left py-2 text-sm font-medium">
            {t.pricing}
          </button>
          <button onClick={() => scrollTo('contact')} className="text-white/80 text-left py-2 text-sm font-medium">
            {t.contact}
          </button>
          <button
            onClick={() => scrollTo('contact')}
            className="btn-shine bg-brand-500 text-white py-3 rounded-full text-sm font-semibold mt-1"
          >
            {t.cta}
          </button>
        </div>
      )}
    </nav>
  );
}
