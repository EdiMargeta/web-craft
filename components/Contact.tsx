'use client';
import { useState } from 'react';
import { translations, Lang } from '@/lib/translations';

interface ContactProps {
  lang: Lang;
}

export default function Contact({ lang }: ContactProps) {
  const t = translations[lang].contact;
  const [form, setForm] = useState({ name: '', business: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, source: 'website-contact' }),
      });

      if (!res.ok) throw new Error('Failed');

      setStatus('success');
      setForm({ name: '', business: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  const inputClass =
    'w-full bg-dark-700 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/30 text-sm focus:outline-none focus:border-brand-500/60 focus:bg-dark-600 transition-all duration-200';

  return (
    <section id="contact" className="py-24 bg-dark-900 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-brand-500/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-500/40 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left: copy + steps */}
          <div>
            <div className="inline-block text-brand-400 text-sm font-semibold tracking-widest uppercase mb-4">
              — {lang === 'hr' ? 'Kontakt' : 'Contact'} —
            </div>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
              {t.title}
            </h2>
            <p className="text-white/50 text-lg leading-relaxed mb-10">{t.subtitle}</p>

            <div className="space-y-4">
              {[
                {
                  n: '01',
                  title: lang === 'hr' ? 'Primamo vaš upit' : 'We receive your inquiry',
                  desc: lang === 'hr' ? 'Odmah nam stiže obavijest na email' : 'We get notified instantly by email',
                },
                {
                  n: '02',
                  title: lang === 'hr' ? 'Izrađujemo pregled' : 'We build your preview',
                  desc: lang === 'hr' ? 'Prikazujemo kako bi vaša stranica mogla izgledati' : 'We show how your site could look',
                },
                {
                  n: '03',
                  title: lang === 'hr' ? 'Javimo se u 24h' : 'We contact you within 24h',
                  desc: lang === 'hr' ? 'WhatsApp ili email — kako vama odgovara' : 'WhatsApp or email — your choice',
                },
              ].map((step) => (
                <div key={step.n} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-500/15 border border-brand-500/30 flex items-center justify-center text-brand-400 font-bold text-xs">
                    {step.n}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{step.title}</div>
                    <div className="text-white/40 text-sm">{step.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp direct */}
            <div className="mt-10 glass-card rounded-2xl p-5 flex items-center gap-4">
              <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </div>
              <div>
                <div className="text-white font-semibold text-sm">
                  {lang === 'hr' ? 'Ili nas kontaktirajte direktno' : 'Or contact us directly'}
                </div>
                <a
                  href="https://wa.me/385XXXXXXXXX?text=Zanima%20me%20izrada%20web%20stranice"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-400 text-sm hover:text-green-300 transition-colors"
                >
                  WhatsApp: +385 XX XXX XXXX
                </a>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className="bg-dark-800 border border-white/8 rounded-3xl p-8">
            {status === 'success' ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-6">🎉</div>
                <h3 className="font-display text-2xl font-bold text-white mb-3">
                  {lang === 'hr' ? 'Hvala!' : 'Thank you!'}
                </h3>
                <p className="text-white/60 text-base leading-relaxed">{t.form.success}</p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-8 text-brand-400 text-sm hover:text-brand-300 underline"
                >
                  {lang === 'hr' ? 'Pošalji novi upit' : 'Send another inquiry'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-display text-xl font-bold text-white mb-6">
                  {lang === 'hr' ? 'Dobij besplatni pregled' : 'Get your free preview'}
                </h3>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white/50 text-xs font-medium mb-1.5 ml-1">
                      {t.form.name} *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={lang === 'hr' ? 'Ivan Horvat' : 'John Smith'}
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-white/50 text-xs font-medium mb-1.5 ml-1">
                      {t.form.business} *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={lang === 'hr' ? 'Restoran Konoba' : 'Restaurant Konoba'}
                      value={form.business}
                      onChange={(e) => setForm({ ...form, business: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-white/50 text-xs font-medium mb-1.5 ml-1">
                    {t.form.email} *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="ivan@restoran.hr"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-white/50 text-xs font-medium mb-1.5 ml-1">
                    {t.form.message}
                  </label>
                  <textarea
                    rows={4}
                    placeholder={t.form.message}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {status === 'error' && (
                  <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-xl px-4 py-3">
                    {t.form.error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="btn-shine w-full bg-brand-500 hover:bg-brand-600 disabled:opacity-60 disabled:cursor-not-allowed text-white py-4 rounded-xl font-semibold text-sm transition-all glow-orange"
                >
                  {status === 'submitting' ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      {t.form.submitting}
                    </span>
                  ) : (
                    t.form.submit
                  )}
                </button>

                <p className="text-white/25 text-xs text-center">
                  {lang === 'hr'
                    ? 'Bez obveze. Vaši podaci su sigurni i neće biti dijeljeni.'
                    : 'No commitment. Your data is safe and will never be shared.'}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
