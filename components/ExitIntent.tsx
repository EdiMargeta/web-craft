'use client';
import { useState, useEffect, useRef } from 'react';
import { translations, Lang } from '@/lib/translations';

interface ExitIntentProps {
  lang: Lang;
}

export default function ExitIntent({ lang }: ExitIntentProps) {
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const triggered = useRef(false);
  const t = translations[lang].exitIntent;

  useEffect(() => {
    const dismissed = sessionStorage.getItem('exit-intent-dismissed');
    if (dismissed) return;

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !triggered.current) {
        triggered.current = true;
        setShow(true);
      }
    };

    const timer = setTimeout(() => {
      if (!triggered.current) {
        triggered.current = true;
        setShow(true);
      }
    }, 45000);

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
      clearTimeout(timer);
    };
  }, []);

  const dismiss = () => {
    setShow(false);
    sessionStorage.setItem('exit-intent-dismissed', '1');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    // Fire and forget — don't block the UX on success/failure
    fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: '',
        business: '',
        email,
        message: '',
        source: 'exit-intent',
      }),
    }).catch(() => {});

    setSubmitted(true);
    sessionStorage.setItem('exit-intent-dismissed', '1');
    setTimeout(() => setShow(false), 3000);
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={dismiss} />

      <div className="relative bg-dark-800 border border-white/10 rounded-3xl p-8 max-w-md w-full shadow-2xl animate-fade-in">
        <button
          onClick={dismiss}
          className="absolute top-4 right-4 text-white/30 hover:text-white transition-colors text-xl"
        >
          ✕
        </button>

        {submitted ? (
          <div className="text-center py-6">
            <div className="text-5xl mb-4">🎉</div>
            <h3 className="font-display text-2xl font-bold text-white mb-2">
              {lang === 'hr' ? 'Odlično!' : 'Excellent!'}
            </h3>
            <p className="text-white/60 text-sm">
              {lang === 'hr'
                ? 'Javit ćemo vam se uskoro s vašim besplatnim pregledom!'
                : "We'll reach out soon with your free preview!"}
            </p>
          </div>
        ) : (
          <>
            <div className="text-center mb-6">
              <div className="text-5xl mb-4">🚀</div>
              <h3 className="font-display text-3xl font-bold text-white mb-2">{t.title}</h3>
              <p className="text-brand-400 font-semibold text-base mb-3">{t.subtitle}</p>
              <p className="text-white/50 text-sm">{t.desc}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="email"
                required
                placeholder={lang === 'hr' ? 'vaš@email.com' : 'your@email.com'}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-dark-700 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/30 text-sm focus:outline-none focus:border-brand-500/60 transition-all"
              />
              <button
                type="submit"
                className="btn-shine w-full bg-brand-500 hover:bg-brand-600 text-white py-4 rounded-xl font-semibold text-sm transition-all glow-orange"
              >
                {t.cta}
              </button>
            </form>

            <button
              onClick={dismiss}
              className="w-full text-center text-white/25 hover:text-white/50 text-xs mt-4 transition-colors"
            >
              {t.dismiss}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
