import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function AnnouncementBar() {
  const messages = siteConfig.announcements;
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (messages.length <= 1) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % messages.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [messages.length]);

  return (
    <div
      role="region"
      aria-label="Store announcements"
      className="bg-[#151515] text-[#F7F1E8] border-b border-[#C5A45B]/25 py-2 px-4"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center">
        <Sparkles className="h-3.5 w-3.5 text-[#C5A45B] shrink-0" aria-hidden="true" />
        <p className="text-[11px] sm:text-xs font-medium tracking-[0.16em] uppercase">
          {messages[activeIndex]}
        </p>
        <Sparkles className="h-3.5 w-3.5 text-[#C5A45B] shrink-0 hidden sm:inline" aria-hidden="true" />
      </div>
    </div>
  );
}
