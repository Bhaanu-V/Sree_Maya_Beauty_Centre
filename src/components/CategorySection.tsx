import { ArrowRight } from 'lucide-react';
import type { Category } from '../types';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { Tilt3DCard } from './Tilt3DCard';

interface CategorySectionProps {
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (categorySlug: string) => void;
}

export function CategorySection({
  categories,
  selectedCategory,
  onSelectCategory,
}: CategorySectionProps) {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="categories"
      ref={ref}
      className={`reveal-section ${isVisible ? 'is-visible' : ''} bg-[#F7F1E8] py-20 sm:py-24 border-b border-[#151515]/10`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#791D38] mb-3">
              Curated Departments
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#151515]">
              Shop by Categories
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#151515]/75 max-w-md leading-relaxed">
            Browse our seven core beauty and gift-ready departments available for retail shoppers
            and wholesale buyers.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((category) => {
            const isActive = selectedCategory === category.slug;
            return (
              <Tilt3DCard key={category.id} maxTilt={5}>
                <article
                  className={`group bg-white border transition-all duration-300 flex flex-col h-full hover:shadow-xl ${
                    isActive
                      ? 'border-[#791D38] ring-1 ring-[#791D38]'
                      : 'border-[#151515]/12 hover:border-[#C5A45B]'
                  }`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#EFE5D6]">
                    <img
                      src={category.image}
                      alt={category.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#151515]/45 via-transparent to-transparent opacity-70"
                    />
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between card-3d-pop">
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[#151515]">
                        {category.name}
                      </h3>
                      <p className="mt-2 text-sm text-[#151515]/70 leading-relaxed">
                        {category.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#151515]/10">
                      <button
                        type="button"
                        onClick={() => onSelectCategory(category.slug)}
                        className="inline-flex items-center gap-2 min-h-11 text-xs font-semibold tracking-[0.18em] uppercase text-[#151515] group-hover:text-[#791D38] transition-colors cursor-pointer"
                      >
                        <span>Explore {category.name}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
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
