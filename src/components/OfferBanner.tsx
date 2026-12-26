import { Gift } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { imageAssets } from '../config/images';
import { WhatsAppButton } from './WhatsAppButton';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export function OfferBanner() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();
  const { offerBanner } = siteConfig;

  return (
    <section
      aria-label="Latest beauty collections banner"
      ref={ref}
      className={`reveal-section ${isVisible ? 'is-visible' : ''} relative bg-[#791D38] text-white overflow-hidden`}
    >
      <img
        src={imageAssets.offerBanner.url}
        alt={imageAssets.offerBanner.alt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover opacity-30 mix-blend-luminosity"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#151515]/90 via-[#791D38]/85 to-[#151515]/85"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 border border-[#C5A45B]/40 p-8 sm:p-12 bg-[#151515]/45 backdrop-blur-xs">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#E9B8C5] mb-3">
              {offerBanner.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-tight">
              {offerBanner.headline}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#F7F1E8]/85 leading-relaxed">
              {offerBanner.description}
            </p>
          </div>

          <div className="shrink-0 flex items-center gap-4">
            <div
              aria-hidden="true"
              className="hidden sm:flex h-14 w-14 items-center justify-center border border-[#C5A45B]/55 bg-[#151515]/80 animate-spin-360-badge"
            >
              <Gift className="h-6 w-6 text-[#C5A45B]" />
            </div>
            <WhatsAppButton
              label={offerBanner.ctaLabel}
              message={offerBanner.enquiryMessage}
              variant="gold"
              className="px-7 py-4"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
