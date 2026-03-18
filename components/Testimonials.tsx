'use client';
import { translations, Lang } from '@/lib/translations';

interface TestimonialsProps {
  lang: Lang;
}

export default function Testimonials({ lang }: TestimonialsProps) {
  const t = translations[lang].testimonials;
  const trust = translations[lang].trust;

  return (
    <section className="py-24 bg-dark-800 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-white mb-4">
            {t.title}
          </h2>
          <p className="text-white/50 text-lg">{t.subtitle}</p>
        </div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {t.items.map((item, i) => (
            <div
              key={i}
              className="glass-card rounded-2xl p-6 hover:border-brand-500/30 transition-all duration-300 flex flex-col"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: item.rating }).map((_, j) => (
                  <span key={j} className="text-brand-400">★</span>
                ))}
              </div>

              <blockquote className="text-white/70 text-sm leading-relaxed flex-grow mb-6">
                &ldquo;{item.text}&rdquo;
              </blockquote>

              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                {/* Avatar */}
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-400 to-brand-700 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  {item.name[0]}
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">{item.name}</div>
                  <div className="text-white/40 text-xs">{item.business}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust badges */}
        <div className="border-t border-white/5 pt-16">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trust.items.map((item, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl mb-3">{item.icon}</div>
                <div className="font-display text-lg font-bold text-white">{item.title}</div>
                <div className="text-white/40 text-sm mt-1">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
