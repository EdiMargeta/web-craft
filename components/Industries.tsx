'use client';
import { useState } from 'react';
import { translations, Lang } from '@/lib/translations';

interface IndustriesProps {
  lang: Lang;
}

export default function Industries({ lang }: IndustriesProps) {
  const t = translations[lang].industries;
  const [active, setActive] = useState(0);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="industries" className="py-24 bg-dark-800">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-white mb-4">
            {t.title}
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">{t.subtitle}</p>
        </div>

        {/* Tab navigation */}
        <div className="flex flex-wrap gap-3 justify-center mb-10">
          {t.items.map((item, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                active === i
                  ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/25'
                  : 'bg-dark-700 border border-white/10 text-white/60 hover:border-brand-500/30 hover:text-white'
              }`}
            >
              <span>{item.icon}</span>
              <span>{item.title}</span>
            </button>
          ))}
        </div>

        {/* Active industry card */}
        <div className="max-w-4xl mx-auto">
          {t.items.map((item, i) => (
            <div
              key={i}
              className={`transition-all duration-300 ${active === i ? 'block' : 'hidden'}`}
            >
              <div className="bg-dark-700 border border-white/8 rounded-3xl p-8 lg:p-12 grid lg:grid-cols-2 gap-8 items-center">
                {/* Left */}
                <div>
                  <div className="text-6xl mb-6">{item.icon}</div>
                  <h3 className="font-display text-3xl font-bold text-white mb-4">
                    {item.title}
                  </h3>
                  <p className="text-white/60 text-base leading-relaxed mb-8">{item.desc}</p>
                  <button
                    onClick={scrollToContact}
                    className="btn-shine bg-brand-500 hover:bg-brand-600 text-white px-6 py-3 rounded-full font-semibold text-sm transition-all"
                  >
                    {lang === 'hr' ? `Napravi web za ${item.title.toLowerCase()} →` : `Build website for ${item.title.toLowerCase()} →`}
                  </button>
                </div>

                {/* Right: features */}
                <div className="grid grid-cols-2 gap-3">
                  {item.features.map((feature, j) => (
                    <div
                      key={j}
                      className="bg-dark-800 border border-white/5 rounded-xl p-4 flex items-center gap-3"
                    >
                      <span className="w-7 h-7 rounded-lg bg-brand-500/15 flex items-center justify-center flex-shrink-0">
                        <span className="text-brand-400 text-xs">✓</span>
                      </span>
                      <span className="text-white/70 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
