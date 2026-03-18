'use client';
import { translations, Lang } from '@/lib/translations';

interface BeforeAfterProps {
  lang: Lang;
}

export default function BeforeAfter({ lang }: BeforeAfterProps) {
  const t = translations[lang].beforeAfter;

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-24 bg-dark-900 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-1/2 h-full bg-red-950/5" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-green-950/5" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-white mb-4">
            {t.title}
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">{t.subtitle}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-4 lg:gap-0 relative max-w-5xl mx-auto">
          {/* BEFORE */}
          <div className="bg-dark-800 border border-red-500/20 rounded-2xl lg:rounded-r-none p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-red-500/40" />

            <div className="inline-block bg-red-500/20 border border-red-500/30 text-red-400 text-xs font-bold tracking-widest px-3 py-1.5 rounded-full mb-6">
              {t.before.label}
            </div>

            {/* Old website mockup */}
            <div className="bg-gray-200 rounded-lg overflow-hidden mb-6 border-2 border-gray-400/30">
              <div className="bg-gray-400 px-3 py-2 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-gray-600" />
                <div className="flex-1 bg-gray-300 rounded text-[10px] text-gray-500 px-2 py-0.5 text-center">
                  restaurantXYZ.hr
                </div>
              </div>
              <div className="bg-gray-100 p-4">
                {/* Ugly old-style layout */}
                <div className="bg-navy-800 bg-blue-900 text-center py-4 px-2 mb-3 rounded">
                  <div className="font-bold text-yellow-400 text-sm">DOBRODOŠLI U NAŠ RESTORAN</div>
                  <div className="text-white/60 text-[10px] mt-1">Tradicija od 1995.</div>
                </div>
                <table className="w-full text-[9px] text-gray-600 border border-gray-300">
                  <tbody>
                    <tr className="border-b border-gray-300">
                      <td className="p-1 border-r border-gray-300 bg-gray-200">Radno v.</td>
                      <td className="p-1">Pon-Ned 10-23</td>
                    </tr>
                    <tr>
                      <td className="p-1 border-r border-gray-300 bg-gray-200">Tel</td>
                      <td className="p-1">051 123 456</td>
                    </tr>
                  </tbody>
                </table>
                <div className="text-center mt-2">
                  <span className="text-blue-600 underline text-[9px]">Klikni ovdje za jelovnik</span>
                </div>
                <div className="mt-2 bg-yellow-100 border border-yellow-400 text-[8px] text-center p-1 text-yellow-800">
                  ⚠️ Ova stranica je optimizirana za Internet Explorer 6
                </div>
              </div>
            </div>

            <ul className="space-y-3">
              {t.before.points.map((point, i) => (
                <li key={i} className="flex items-center gap-3 text-white/60 text-sm">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-red-500/20 flex items-center justify-center text-red-400 text-xs">
                    ✕
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>

          {/* Divider */}
          <div className="hidden lg:flex absolute left-1/2 top-0 bottom-0 -translate-x-1/2 flex-col items-center justify-center z-10 gap-3">
            <div className="w-px h-full split-line" />
            <div className="absolute bg-dark-900 border border-brand-500/40 rounded-full w-10 h-10 flex items-center justify-center text-brand-400 font-bold text-xs shadow-xl">
              →
            </div>
          </div>

          {/* AFTER */}
          <div className="bg-dark-800 border border-green-500/20 rounded-2xl lg:rounded-l-none p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-green-500/40" />

            <div className="inline-block bg-green-500/20 border border-green-500/30 text-green-400 text-xs font-bold tracking-widest px-3 py-1.5 rounded-full mb-6">
              {t.after.label}
            </div>

            {/* Modern website mockup */}
            <div className="bg-stone-900 rounded-lg overflow-hidden mb-6 border border-white/10">
              <div className="bg-dark-800 px-3 py-2 flex items-center gap-2">
                <div className="flex gap-1">
                  <div className="w-2 h-2 rounded-full bg-red-400/60" />
                  <div className="w-2 h-2 rounded-full bg-yellow-400/60" />
                  <div className="w-2 h-2 rounded-full bg-green-400/60" />
                </div>
                <div className="flex-1 bg-dark-700 rounded text-[10px] text-white/30 px-2 py-0.5 text-center">
                  restaurantkonoba.hr
                </div>
              </div>
              <div className="relative h-28 bg-gradient-to-br from-stone-800 to-stone-900 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute text-5xl top-2 right-4 opacity-30">🍝</div>
                <div className="absolute bottom-3 left-3">
                  <div className="h-2 bg-white rounded w-28 mb-1.5" />
                  <div className="h-1 bg-white/50 rounded w-20 mb-2.5" />
                  <div className="bg-brand-500 rounded-full px-3 py-1 inline-block">
                    <div className="h-1 bg-white rounded w-14" />
                  </div>
                </div>
              </div>
              <div className="bg-dark-800 px-3 py-2 flex justify-between items-center">
                <div className="h-1.5 bg-brand-400 rounded w-12" />
                <div className="flex gap-2">
                  <div className="h-1 bg-white/20 rounded w-8" />
                  <div className="h-1 bg-white/20 rounded w-8" />
                  <div className="h-1 bg-white/20 rounded w-8" />
                </div>
              </div>
            </div>

            <ul className="space-y-3">
              {t.after.points.map((point, i) => (
                <li key={i} className="flex items-center gap-3 text-white/80 text-sm">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 text-xs">
                    ✓
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* CTA below */}
        <div className="text-center mt-12">
          <button
            onClick={scrollToContact}
            className="btn-shine bg-brand-500 hover:bg-brand-600 text-white px-8 py-4 rounded-full font-semibold text-base transition-all glow-orange"
          >
            {lang === 'hr' ? 'Hoću ovakvu stranicu! →' : 'I want a site like this! →'}
          </button>
        </div>
      </div>
    </section>
  );
}
