'use client';
import { translations, Lang } from '@/lib/translations';

interface FooterProps {
  lang: Lang;
}

export default function Footer({ lang }: FooterProps) {
  const t = translations[lang].footer;

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-dark-800 border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                W
              </div>
              <span className="font-display font-bold text-white text-xl">
                WebCraft<span className="text-brand-500">HR</span>
              </span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed">{t.tagline}</p>
          </div>

          {/* Quick links */}
          <div>
            <div className="text-white/60 text-xs font-semibold tracking-widest uppercase mb-4">
              {lang === 'hr' ? 'Navigacija' : 'Navigation'}
            </div>
            <div className="space-y-2">
              {[
                { id: 'benefits', label: lang === 'hr' ? 'Prednosti' : 'Benefits' },
                { id: 'services', label: lang === 'hr' ? 'Usluge' : 'Services' },
                { id: 'pricing', label: lang === 'hr' ? 'Cijene' : 'Pricing' },
                { id: 'contact', label: lang === 'hr' ? 'Kontakt' : 'Contact' },
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className="block text-white/40 hover:text-white text-sm transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <div className="text-white/60 text-xs font-semibold tracking-widest uppercase mb-4">
              {lang === 'hr' ? 'Kontakt' : 'Contact'}
            </div>
            <div className="space-y-2">
              <a
                href="mailto:info@webcraft.hr"
                className="block text-white/40 hover:text-white text-sm transition-colors"
              >
                info@webcraft.hr
              </a>
              <a
                href="https://wa.me/385XXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-white/40 hover:text-green-400 text-sm transition-colors"
              >
                WhatsApp: +385 XX XXX XXXX
              </a>
              <p className="text-white/30 text-sm">Rijeka, Hrvatska 🇭🇷</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-xs">{t.rights}</p>
          <div className="flex gap-4">
            {t.links.map((link) => (
              <button key={link} className="text-white/25 hover:text-white/50 text-xs transition-colors">
                {link}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
