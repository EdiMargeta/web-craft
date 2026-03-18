'use client';
import { translations, Lang } from '@/lib/translations';

interface HeroProps {
  lang: Lang;
}

export default function Hero({ lang }: HeroProps) {
  const t = translations[lang].hero;

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden noise-overlay">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-dark-900">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-brand-700/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-500/5 rounded-full blur-3xl" />
      </div>

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 pt-28 pb-16 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left: Copy */}
        <div className="text-center lg:text-left">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-brand-500/10 border border-brand-500/30 text-brand-400 text-sm font-medium px-4 py-2 rounded-full mb-8 fade-up">
            <span className="w-2 h-2 bg-brand-500 rounded-full animate-pulse" />
            {t.badge}
          </div>

          {/* Headline */}
          <h1 className="font-display text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.1] mb-6 fade-up fade-up-delay-1">
            {t.headline}{' '}
            <span className="text-gradient italic">{t.headlineAccent}</span>
          </h1>

          {/* Subheadline */}
          <p className="text-white/60 text-lg lg:text-xl leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0 fade-up fade-up-delay-2">
            {t.subheadline}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start fade-up fade-up-delay-3">
            <button
              onClick={scrollToContact}
              className="btn-shine group relative bg-brand-500 hover:bg-brand-600 text-white px-8 py-4 rounded-full text-base font-semibold transition-all duration-200 glow-orange"
            >
              <span className="flex items-center justify-center gap-2">
                {t.cta}
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </button>
          </div>

          <p className="text-white/30 text-sm mt-4 fade-up fade-up-delay-4">{t.ctaSub}</p>

          {/* Stats */}
          <div className="flex gap-8 justify-center lg:justify-start mt-12 fade-up fade-up-delay-4">
            {[
              { n: '50+', l: lang === 'hr' ? 'stranica izrađeno' : 'sites built' },
              { n: '40%', l: lang === 'hr' ? 'više rezervacija' : 'more bookings' },
              { n: '5 dana', l: lang === 'hr' ? 'prosječna isporuka' : 'avg. delivery' },
            ].map((s) => (
              <div key={s.n} className="text-center lg:text-left">
                <div className="font-display text-2xl font-bold text-brand-400">{s.n}</div>
                <div className="text-white/40 text-xs mt-0.5">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Device mockup */}
        <div className="relative flex justify-center lg:justify-end">
          <div className="relative device-shadow">
            {/* Laptop frame */}
            <div className="relative">
              {/* Screen */}
              <div className="w-[340px] md:w-[420px] bg-dark-700 rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
                {/* Browser bar */}
                <div className="bg-dark-800 px-4 py-3 flex items-center gap-2 border-b border-white/5">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
                  </div>
                  <div className="flex-1 bg-dark-600 rounded-md px-3 py-1 text-xs text-white/30 ml-2">
                    restaurantkonoba.hr
                  </div>
                </div>

                {/* Mock website content */}
                <div className="bg-gradient-to-br from-stone-900 to-stone-800 h-64 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  {/* Fake hero */}
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="h-2 bg-white/80 rounded w-3/4 mb-2" />
                    <div className="h-1.5 bg-white/50 rounded w-1/2 mb-4" />
                    <div className="inline-block bg-brand-500 rounded-full px-4 py-1.5">
                      <div className="h-1.5 bg-white/90 rounded w-20" />
                    </div>
                  </div>
                  {/* Background pattern */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-4 right-4 text-6xl">🍽️</div>
                  </div>
                  {/* Animated ping */}
                  <div className="absolute top-4 left-4">
                    <span className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-500" />
                    </span>
                  </div>
                </div>

                {/* Mock nav links */}
                <div className="bg-dark-800 px-6 py-4 flex items-center justify-between">
                  <div className="h-1.5 bg-brand-500/80 rounded w-16" />
                  <div className="flex gap-3">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="h-1 bg-white/20 rounded w-8" />
                    ))}
                  </div>
                </div>

                {/* Mock content rows */}
                <div className="bg-dark-700 px-6 py-4 space-y-3">
                  {[['3/4', '1/2'], ['2/3', '1/3'], ['4/5', '2/5']].map(([a, b], i) => (
                    <div key={i} className="flex gap-3 items-center">
                      <div className="w-8 h-8 bg-brand-500/20 rounded-lg flex-shrink-0" />
                      <div className="flex-1 space-y-1.5">
                        <div className={`h-1.5 bg-white/20 rounded w-${a}`} />
                        <div className={`h-1 bg-white/10 rounded w-${b}`} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating phone mockup */}
              <div className="absolute -right-6 -bottom-6 w-24 bg-dark-700 rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
                <div className="bg-dark-800 px-2 py-1.5 flex justify-center">
                  <div className="w-8 h-1 bg-white/20 rounded-full" />
                </div>
                <div className="bg-gradient-to-b from-stone-800 to-stone-900 h-16 relative">
                  <div className="absolute bottom-2 left-2 right-2">
                    <div className="h-1 bg-white/60 rounded w-full mb-1" />
                    <div className="h-0.5 bg-white/30 rounded w-2/3" />
                  </div>
                </div>
                <div className="bg-dark-800 px-2 py-2 space-y-1">
                  <div className="h-1 bg-white/15 rounded" />
                  <div className="h-1 bg-white/10 rounded w-2/3" />
                  <div className="mt-1.5 h-4 bg-brand-500/50 rounded-full" />
                </div>
              </div>

              {/* Badge: +40% bookings */}
              <div className="absolute -left-6 top-16 bg-dark-800 border border-green-500/30 rounded-xl px-3 py-2 shadow-xl">
                <div className="flex items-center gap-2">
                  <div className="text-green-400 text-lg">📈</div>
                  <div>
                    <div className="text-green-400 font-bold text-sm">+40%</div>
                    <div className="text-white/40 text-[10px]">
                      {lang === 'hr' ? 'rezervacija' : 'bookings'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Badge: 5 days */}
              <div className="absolute -left-4 bottom-20 bg-dark-800 border border-brand-500/30 rounded-xl px-3 py-2 shadow-xl">
                <div className="flex items-center gap-2">
                  <div className="text-brand-400 text-lg">⚡</div>
                  <div>
                    <div className="text-brand-400 font-bold text-sm">5 {lang === 'hr' ? 'dana' : 'days'}</div>
                    <div className="text-white/40 text-[10px]">
                      {lang === 'hr' ? 'isporuka' : 'delivery'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="relative z-10 flex flex-col items-center pb-8 text-white/30 text-xs gap-2">
        <span>{t.scroll}</span>
        <div className="w-px h-8 bg-gradient-to-b from-white/20 to-transparent animate-bounce" />
      </div>
    </section>
  );
}
