'use client';
import { useState } from 'react';
import { Lang } from '@/lib/translations';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Ticker from '@/components/Ticker';
import Benefits from '@/components/Benefits';
import Services from '@/components/Services';
import BeforeAfter from '@/components/BeforeAfter';
import Industries from '@/components/Industries';
import Pricing from '@/components/Pricing';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import StickyCTA from '@/components/StickyCTA';
import ExitIntent from '@/components/ExitIntent';

export default function Home() {
  const [lang, setLang] = useState<Lang>('hr');

  return (
    <main className="min-h-screen bg-dark-900">
      <Navbar lang={lang} setLang={setLang} />
      <Hero lang={lang} />
      <Ticker lang={lang} />
      <Benefits lang={lang} />
      <Services lang={lang} />
      <BeforeAfter lang={lang} />
      <Industries lang={lang} />
      <Pricing lang={lang} />
      <Testimonials lang={lang} />
      <Contact lang={lang} />
      <Footer lang={lang} />

      {/* Conversion boosters */}
      <WhatsAppButton lang={lang} />
      <StickyCTA lang={lang} />
      <ExitIntent lang={lang} />
    </main>
  );
}
