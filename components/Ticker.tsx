'use client';
import { translations, Lang } from '@/lib/translations';

interface TickerProps {
  lang: Lang;
}

export default function Ticker({ lang }: TickerProps) {
  const items = translations[lang].ticker.items;
  const doubled = [...items, ...items]; // For seamless loop

  return (
    <div className="bg-brand-500/10 border-y border-brand-500/20 py-3 overflow-hidden relative">
      <div className="ticker-track flex whitespace-nowrap">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center text-brand-300 text-sm font-medium px-8"
          >
            {item}
            <span className="ml-8 text-brand-500/40">•</span>
          </span>
        ))}
      </div>
    </div>
  );
}
