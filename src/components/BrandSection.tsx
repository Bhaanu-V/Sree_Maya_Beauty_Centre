import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, ShieldAlert } from 'lucide-react';
import type { Brand, Product } from '../types';
import { siteConfig } from '../config/siteConfig';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { Tilt3DCard } from './Tilt3DCard';

interface BrandSectionProps {
  brands: Brand[];
  products: Product[];
  selectedBrandSlug: string;
  onFilterBrandInCatalogue: (brandSlug: string) => void;
}

export function BrandSection({
  brands,
  products,
  selectedBrandSlug,
  onFilterBrandInCatalogue,
}: BrandSectionProps) {
  const [brandQuery, setBrandQuery] = useState('');
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  const filteredBrands = useMemo(() => {
    const q = brandQuery.trim().toLowerCase();
    if (!q) return brands;
    return brands.filter(
      (b) =>
        b.name.toLowerCase().includes(q) ||
        b.tagline.toLowerCase().includes(q) ||
        b.featuredCategories.some((c) => c.toLowerCase().includes(q))
    );
  }, [brands, brandQuery]);

  return (
    <section
      id="brands"
      ref={ref}
      className={`reveal-section ${isVisible ? 'is-visible' : ''} bg-[#151515] text-white py-20 sm:py-24`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#C5A45B] mb-3">
              Brand Directory
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white">
              Browse by Brand
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#F7F1E8]/75 max-w-2xl leading-relaxed">
              Select a brand to view its dedicated collection page or filter our catalogue directly.
            </p>
          </div>

          <div className="w-full lg:w-80">
            <label htmlFor="brand-directory-search" className="sr-only">
              Search brands
            </label>
            <div className="relative">
              <Search
                className="h-4 w-4 text-[#C5A45B] absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="brand-directory-search"
                type="search"
                value={brandQuery}
                onChange={(e) => setBrandQuery(e.target.value)}
                placeholder="Search brands..."
                className="w-full bg-[#212121] border border-[#C5A45B]/40 text-white placeholder:text-white/50 text-sm pl-10 pr-4 py-3 focus:outline-none focus:border-[#C5A45B]"
              />
            </div>
          </div>
        </div>

        <div className="mb-8 flex items-start gap-3 bg-[#201C16] border border-[#C5A45B]/30 px-4 py-3.5 text-xs text-[#F7F1E8]/85">
          <ShieldAlert className="h-4 w-4 text-[#C5A45B] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong className="text-[#C5A45B] font-semibold">Store Verification Notice:</strong>{' '}
            VGR is included as a provisional example pending store verification. Other listed
            brands are clearly labeled sample placeholders ready to be replaced with {siteConfig.name}&apos;s
            confirmed brand list.
          </p>
        </div>

        {filteredBrands.length === 0 ? (
          <div className="border border-white/15 p-10 text-center">
            <p className="text-sm text-white/75">
              No brands match &ldquo;{brandQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setBrandQuery('')}
              className="mt-4 text-xs font-semibold tracking-[0.18em] uppercase text-[#C5A45B] hover:underline cursor-pointer"
            >
              Reset Brand Search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBrands.map((brand) => {
              const count = products.filter((p) => p.brandSlug === brand.slug).length;
              const isSelected = selectedBrandSlug === brand.slug;

              return (
                <Tilt3DCard key={brand.id} maxTilt={4}>
                  <article
                    className={`flex flex-col justify-between h-full p-7 border transition-all duration-200 hover:shadow-xl ${
                      isSelected
                        ? 'bg-[#211B1D] border-[#C5A45B]'
                        : 'bg-[#1C1C1C] border-white/12 hover:border-[#C5A45B]/70'
                    }`}
                  >
                    <div className="card-3d-pop">
                      <div className="flex items-start justify-between gap-3 mb-4">
                        {brand.logoUrl ? (
                          <img
                            src={brand.logoUrl}
                            alt={`${brand.name} logo`}
                            loading="lazy"
                            decoding="async"
                            className="h-10 object-contain"
                          />
                        ) : (
                          <div className="border border-[#C5A45B]/45 px-3.5 py-2 bg-[#151515]">
                            <span className="font-display text-xl tracking-[0.14em] uppercase text-[#C5A45B] font-semibold">
                              {brand.name}
                            </span>
                          </div>
                        )}

                        {brand.status !== 'confirmed' && (
                          <span
                            className={`text-[10px] font-medium tracking-[0.14em] uppercase px-2.5 py-1 border ${
                              brand.status === 'provisional'
                                ? 'border-[#C5A45B]/50 text-[#C5A45B]'
                                : 'border-white/25 text-white/70'
                            }`}
                          >
                            {brand.status === 'provisional' ? 'Provisional' : 'Sample'}
                          </span>
                        )}
                      </div>

                      <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#E9B8C5]">
                        {brand.tagline}
                      </p>
                      <p className="mt-3 text-sm text-[#F7F1E8]/75 leading-relaxed">
                        {brand.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {brand.featuredCategories.map((cat) => (
                          <span
                            key={cat}
                            className="text-[11px] bg-white/5 border border-white/10 px-2.5 py-1 text-white/80"
                          >
                            {cat}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                      <Link
                        to={`/brands/${brand.slug}`}
                        className="inline-flex items-center gap-2 min-h-11 text-xs font-semibold tracking-[0.16em] uppercase text-[#C5A45B] hover:text-white transition-colors"
                      >
                        <span>Brand Collection ({count})</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>

                      <button
                        type="button"
                        onClick={() => onFilterBrandInCatalogue(brand.slug)}
                        className="min-h-11 text-[11px] font-medium tracking-[0.14em] uppercase text-white/75 hover:text-[#E9B8C5] underline underline-offset-4 cursor-pointer"
                      >
                        Filter Below
                      </button>
                    </div>
                  </article>
                </Tilt3DCard>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
