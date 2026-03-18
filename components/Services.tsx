'use client';
import { translations, Lang } from '@/lib/translations';

interface ServicesProps {
  lang: Lang;
}

export default function Services({ lang }: ServicesProps) {
  const t = translations[lang].services;

  return (
    <section id="services" className="py-24 bg-dark-800 relative overflow-hidden">
      {/* Orange accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block text-brand-400 text-sm font-semibold tracking-widest uppercase mb-4">
            — {lang === 'hr' ? 'Naše usluge' : 'Our services'} —
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-white mb-4">
            {t.title}
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">{t.subtitle}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.items.map((item, i) => (
            <div
              key={i}
              className="relative bg-dark-700 border border-white/5 rounded-2xl p-6 hover:border-brand-500/40 transition-all duration-300 group overflow-hidden"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-brand-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-brand-500/10 border border-brand-500/20 rounded-xl text-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="font-display text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
              </div>

              {/* Number watermark */}
              <div className="absolute bottom-4 right-4 font-display text-6xl font-bold text-white/3 select-none">
                {String(i + 1).padStart(2, '0')}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
