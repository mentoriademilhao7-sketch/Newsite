import { useRef, useState, type MouseEvent } from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, type ServiceItem } from '../lib/site';
import { RevealOnScroll } from './RevealOnScroll';

interface ServiceCardProps {
  service: ServiceItem;
  delayMs: number;
}

export function ServiceCard({ service, delayMs }: ServiceCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0, active: false });

  function handleMouseMove(e: MouseEvent<HTMLElement>) {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setSpotlight({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  }

  return (
    <RevealOnScroll delayMs={delayMs} className="h-full">
      <article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
        className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0D121C]/80 p-7 backdrop-blur-xl shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#2A4E8E]/60 sm:p-8"
      >
        <div
          aria-hidden="true"
          style={{
            opacity: spotlight.active ? 1 : 0,
            background: `radial-gradient(380px circle at ${spotlight.x}px ${spotlight.y}px, rgba(30, 58, 110, 0.38), transparent 65%)`,
          }}
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        />

        <div className="relative z-10">
          <div className="flex items-baseline justify-between border-b border-white/10 pb-4">
            <span className="font-display text-3xl font-bold tracking-tight text-[#5E88D4]">
              {service.numeral}
            </span>
            <span className="text-xs font-medium tracking-wide text-[#94A3B8]">
              {service.focus}
            </span>
          </div>
          <h3 className="mt-6 font-display text-2xl font-bold leading-snug tracking-tight text-white">
            {service.title}
          </h3>
          <p className="mt-3 text-sm leading-[1.7] tracking-[0.01em] text-[#CBD5E1]">
            {service.description}
          </p>
        </div>

        <div className="relative z-10 mt-8 pt-2">
          <a
            href={buildWhatsAppUrl(service.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-[#1E3A6E]/30 px-5 py-3 text-sm font-semibold text-white transition-all duration-200 group-hover:border-[#2A4E8E] group-hover:bg-[#1E3A6E]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>Falar no WhatsApp</span>
          </a>
        </div>
      </article>
    </RevealOnScroll>
  );
}
