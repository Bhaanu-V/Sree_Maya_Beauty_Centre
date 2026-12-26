import { ArrowUpRight } from 'lucide-react';
import type { FeaturedCollection } from '../types';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { Tilt3DCard } from './Tilt3DCard';

interface FeaturedCollectionsProps {
  collections: FeaturedCollection[];
  onSelectCollection: (categorySlug?: string) => void;
}

export function FeaturedCollections({
  collections,
  onSelectCollection,
}: FeaturedCollectionsProps) {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="collections"
      ref={ref}
      className={`reveal-section ${isVisible ? 'is-visible' : ''} bg-white py-20 sm:py-24 border-b border-[#151515]/10`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#791D38] mb-3">
              Editorial Selection
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#151515]">
              Featured Collections
            </h2>
          </div>
          <p className="text-sm text-[#151515]/70 max-w-md leading-relaxed">
            Explore curated gift and beauty themes across daily makeup, skincare routines, haircare
            nourishment, styling tools and grooming essentials.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {collections.map((item, idx) => {
            const spanClass = idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
            return (
              <Tilt3DCard key={item.id} maxTilt={4} className={spanClass}>
                <article className="group relative overflow-hidden bg-[#151515] min-h-[340px] sm:min-h-[380px] h-full flex items-end shadow-md hover:shadow-2xl transition-shadow duration-300">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-85"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#151515]/95 via-[#151515]/45 to-[#151515]/15"
                  />

                  <div className="relative z-10 p-7 sm:p-8 w-full card-3d-pop">
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <span className="text-[10px] font-semibold tracking-[0.26em] uppercase text-[#C5A45B]">
                        {item.subtitle}
                      </span>
                      {item.isSample && (
                        <span className="text-[10px] tracking-[0.14em] uppercase px-2 py-0.5 border border-white/25 text-white/80">
                          Sample
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#F7F1E8]/85 leading-relaxed max-w-md">
                      {item.description}
                    </p>

                    <button
                      type="button"
                      onClick={() => onSelectCollection(item.filterCategory)}
                      className="mt-5 inline-flex items-center gap-2 min-h-11 text-xs font-semibold tracking-[0.18em] uppercase text-[#C5A45B] hover:text-white transition-colors cursor-pointer"
                    >
                      <span>View Collection</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </Tilt3DCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
