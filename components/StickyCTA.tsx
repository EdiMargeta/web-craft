'use client';
import { useState, useEffect } from 'react';
import { translations, Lang } from '@/lib/translations';

interface StickyCTAProps {
  lang: Lang;
}

export default function StickyCTA({ lang }: StickyCTAProps) {
  const [visible, setVisible] = useState(false);
  const t = translations[lang].nav;

  useEffect(() => {
    const onScroll = () => {
      // Show after scrolling past the hero (approx 80vh)
      setVisible(window.scrollY > window.innerHeight * 0.8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  if (!visible) return null;

  return (
    <div className="sticky-cta fixed bottom-0 left-0 right-0 z-40 md:hidden">
      <div className="bg-dark-900/95 backdrop-blur-md border-t border-white/10 px-4 py-3 flex items-center justify-between gap-3">
        <div>
          <div className="text-white font-semibold text-sm">
            {lang === 'hr' ? 'Besplatni pregled web stranice' : 'Free website preview'}
          </div>
          <div className="text-white/40 text-xs">
            {lang === 'hr' ? 'Bez obveze • Odgovaramo u 24h' : 'No commitment • Reply in 24h'}
          </div>
        </div>
        <button
          onClick={scrollToContact}
          className="btn-shine flex-shrink-0 bg-brand-500 hover:bg-brand-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-colors"
        >
          {t.cta}
        </button>
      </div>
    </div>
  );
}
