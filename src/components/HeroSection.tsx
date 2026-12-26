import { ArrowDownRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { imageAssets } from '../config/images';
import { WhatsAppButton } from './WhatsAppButton';
import { HeroGiftStage3D } from './HeroGiftStage3D';

interface HeroSectionProps {
  onExploreClick: () => void;
}

export function HeroSection({ onExploreClick }: HeroSectionProps) {
  return (
    <section
      id="top"
      aria-label={`${siteConfig.name} showcase`}
      className="relative min-h-[78vh] lg:min-h-[86vh] flex items-center bg-[#151515] text-white overflow-hidden"
    >
      <img
        src={imageAssets.hero.url}
        alt={imageAssets.hero.alt}
        fetchPriority="high"
        decoding="sync"
        className="absolute inset-0 h-full w-full object-cover object-center scale-[1.01]"
      />

      {/* Carefully balanced editorial dark gradient overlay for contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#151515]/92 via-[#151515]/78 to-[#151515]/55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#151515]/80 via-transparent to-[#151515]/30"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 max-w-2xl">
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="h-px w-10 bg-[#C5A45B]" aria-hidden="true" />
              <span className="text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-[#C5A45B]">
                {siteConfig.city}, {siteConfig.state} &bull; Gift Shop &amp; Beauty
              </span>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.03] text-white">
              {siteConfig.heroHeadline}
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#F7F1E8]/90 leading-relaxed max-w-xl font-light">
              {siteConfig.heroSubtext}
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                type="button"
                onClick={onExploreClick}
                className="inline-flex items-center justify-center gap-2.5 bg-[#C5A45B] text-[#151515] hover:bg-[#D7BA7A] px-7 py-3.5 min-h-11 text-xs font-semibold tracking-[0.18em] uppercase transition-all duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A45B]"
              >
                <span>Explore Collection</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <WhatsAppButton
                label="Contact Us"
                variant="outline-light"
                className="px-7 py-3.5 min-h-11"
              />
            </div>

            <div className="mt-12 pt-8 border-t border-white/15 grid grid-cols-2 sm:grid-cols-3 gap-6 max-w-lg">
              <div>
                <p className="font-display text-2xl text-[#C5A45B] font-medium">7</p>
                <p className="text-[11px] tracking-[0.18em] uppercase text-white/75 mt-1">
                  Curated Categories
                </p>
              </div>
              <div>
                <p className="font-display text-2xl text-[#C5A45B] font-medium">360°</p>
                <p className="text-[11px] tracking-[0.18em] uppercase text-white/75 mt-1">
                  3D Gift Showcase
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-display text-2xl text-[#C5A45B] font-medium">Trichy</p>
                <p className="text-[11px] tracking-[0.18em] uppercase text-white/75 mt-1">
                  In-Store &amp; WhatsApp
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroGiftStage3D />
          </div>
        </div>
      </div>
    </section>
  );
}
