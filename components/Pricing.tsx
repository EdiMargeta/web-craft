'use client';
import { translations, Lang } from '@/lib/translations';

interface PricingProps {
  lang: Lang;
}

export default function Pricing({ lang }: PricingProps) {
  const t = translations[lang].pricing;

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="pricing" className="py-24 bg-dark-900 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-brand-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-white mb-4">
            {t.title}
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">{t.subtitle}</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {t.plans.map((plan, i) => {
            const isMiddle = i === 1;
            return (
              <div
                key={i}
                className={`relative rounded-3xl p-8 flex flex-col transition-transform duration-300 hover:-translate-y-1 ${
                  isMiddle
                    ? 'bg-gradient-to-b from-brand-500 to-brand-700 border border-brand-400/30 shadow-2xl shadow-brand-500/30 scale-105'
                    : 'glass-card hover:border-brand-500/20'
                }`}
              >
                {isMiddle && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-brand-600 text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full shadow-lg">
                    {t.popular}
                  </div>
                )}

                <div className="mb-6">
                  <h3
                    className={`font-display text-2xl font-bold mb-1 ${
                      isMiddle ? 'text-white' : 'text-white'
                    }`}
                  >
                    {plan.name}
                  </h3>
                  <p className={`text-sm ${isMiddle ? 'text-white/70' : 'text-white/40'}`}>
                    {plan.desc}
                  </p>
                </div>

                <div className="mb-8">
                  <div className="flex items-end gap-1">
                    <span className={`font-display text-5xl font-bold ${isMiddle ? 'text-white' : 'text-white'}`}>
                      €{plan.price}
                    </span>
                    <span className={`text-sm mb-2 ${isMiddle ? 'text-white/60' : 'text-white/30'}`}>
                      / {lang === 'hr' ? 'projekt' : 'project'}
                    </span>
                  </div>
                </div>

                <ul className="space-y-3 flex-grow mb-8">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm">
                      <span
                        className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs mt-0.5 ${
                          isMiddle ? 'bg-white/20 text-white' : 'bg-brand-500/20 text-brand-400'
                        }`}
                      >
                        ✓
                      </span>
                      <span className={isMiddle ? 'text-white/90' : 'text-white/70'}>{feature}</span>
                    </li>
                  ))}
                  {plan.notIncluded.map((feature, j) => (
                    <li key={`no-${j}`} className="flex items-start gap-3 text-sm opacity-40">
                      <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs mt-0.5 bg-white/5 text-white/40">
                        ✕
                      </span>
                      <span className="text-white/40">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={scrollToContact}
                  className={`w-full py-3.5 rounded-full font-semibold text-sm transition-all ${
                    isMiddle
                      ? 'bg-white text-brand-600 hover:bg-white/90'
                      : 'btn-shine bg-brand-500/20 border border-brand-500/40 text-brand-300 hover:bg-brand-500 hover:text-white'
                  }`}
                >
                  {t.cta}
                </button>
              </div>
            );
          })}
        </div>

        <p className="text-center text-white/30 text-sm mt-8">{t.note}</p>
      </div>
    </section>
  );
}
