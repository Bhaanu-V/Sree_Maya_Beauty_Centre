import { Info } from 'lucide-react';
import type { Brand, Category, Product } from '../types';
import { siteConfig } from '../config/siteConfig';
import { ProductCard } from './ProductCard';
import { ProductFilters, type SortOption } from './ProductFilters';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

interface ProductSectionProps {
  products: Product[];
  allProductsCount: number;
  categories: Category[];
  brands: Brand[];
  searchQuery: string;
  selectedCategory: string;
  selectedBrand: string;
  onlyNewArrivals: boolean;
  sortBy: SortOption;
  onSearchChange: (value: string) => void;
  onCategoryChange: (slug: string) => void;
  onBrandChange: (slug: string) => void;
  onToggleNewArrivals: (value: boolean) => void;
  onSortChange: (sort: SortOption) => void;
  onClearFilters: () => void;
}

export function ProductSection({
  products,
  allProductsCount,
  categories,
  brands,
  searchQuery,
  selectedCategory,
  selectedBrand,
  onlyNewArrivals,
  sortBy,
  onSearchChange,
  onCategoryChange,
  onBrandChange,
  onToggleNewArrivals,
  onSortChange,
  onClearFilters,
}: ProductSectionProps) {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="catalogue"
      ref={ref}
      className={`reveal-section ${isVisible ? 'is-visible' : ''} bg-[#F7F1E8] py-20 sm:py-24`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#791D38] mb-3">
              Store Catalogue
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#151515]">
              Explore Our Products
            </h2>
          </div>
          <p className="text-sm text-[#151515]/75 max-w-md leading-relaxed">
            Discover beauty, skincare, haircare and grooming products. Click WhatsApp Enquiry on
            any item to check details directly with our Trichy store team.
          </p>
        </div>

        <div className="mb-8 flex items-start gap-3 bg-[#EFE5D6] border border-[#C5A45B]/45 px-4 py-3.5 text-xs text-[#151515]/85">
          <Info className="h-4 w-4 text-[#791D38] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong className="font-semibold text-[#151515]">Sample Catalogue Notice:</strong>{' '}
            Products shown below are sample placeholder entries demonstrating catalogue layout
            and WhatsApp enquiry features. Replace <code className="bg-white/70 px-1.5 py-0.5">src/data/products.ts</code>{' '}
            with verified {siteConfig.name} store items.
          </p>
        </div>

        <ProductFilters
          categories={categories}
          brands={brands}
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          selectedBrand={selectedBrand}
          onlyNewArrivals={onlyNewArrivals}
          sortBy={sortBy}
          totalCount={allProductsCount}
          filteredCount={products.length}
          onSearchChange={onSearchChange}
          onCategoryChange={onCategoryChange}
          onBrandChange={onBrandChange}
          onToggleNewArrivals={onToggleNewArrivals}
          onSortChange={onSortChange}
          onClearFilters={onClearFilters}
        />

        {products.length === 0 ? (
          <div className="bg-white border border-[#151515]/12 p-12 text-center">
            <h3 className="font-display text-2xl font-semibold text-[#151515]">
              No matching products found
            </h3>
            <p className="mt-2 text-sm text-[#151515]/70 max-w-md mx-auto">
              Try clearing your filters or searching with a different keyword, or message us on
              WhatsApp to ask about specific items in store.
            </p>
            <button
              type="button"
              onClick={onClearFilters}
              className="mt-6 bg-[#151515] text-white hover:bg-[#791D38] px-6 py-3 text-xs font-semibold tracking-[0.16em] uppercase transition-colors cursor-pointer"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
