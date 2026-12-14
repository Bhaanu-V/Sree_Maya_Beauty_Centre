import { RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import type { Brand, Category } from '../types';

export type SortOption = 'default' | 'name-asc' | 'name-desc';

interface ProductFiltersProps {
  categories: Category[];
  brands: Brand[];
  searchQuery: string;
  selectedCategory: string;
  selectedBrand: string;
  onlyNewArrivals: boolean;
  sortBy: SortOption;
  totalCount: number;
  filteredCount: number;
  onSearchChange: (value: string) => void;
  onCategoryChange: (slug: string) => void;
  onBrandChange: (slug: string) => void;
  onToggleNewArrivals: (value: boolean) => void;
  onSortChange: (sort: SortOption) => void;
  onClearFilters: () => void;
}

export function ProductFilters({
  categories,
  brands,
  searchQuery,
  selectedCategory,
  selectedBrand,
  onlyNewArrivals,
  sortBy,
  totalCount,
  filteredCount,
  onSearchChange,
  onCategoryChange,
  onBrandChange,
  onToggleNewArrivals,
  onSortChange,
  onClearFilters,
}: ProductFiltersProps) {
  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    selectedCategory !== 'all' ||
    selectedBrand !== 'all' ||
    onlyNewArrivals ||
    sortBy !== 'default';

  return (
    <div className="bg-white border border-[#151515]/12 p-5 sm:p-6 mb-10 space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
        <div className="lg:col-span-4">
          <label
            htmlFor="catalogue-search"
            className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#151515]/75 mb-2"
          >
            Search Products
          </label>
          <div className="relative">
            <Search
              className="h-4 w-4 text-[#151515]/50 absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              id="catalogue-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by product name or brand..."
              className="w-full bg-[#F7F1E8]/60 border border-[#151515]/20 text-sm text-[#151515] pl-10 pr-4 py-2.5 focus:outline-none focus:border-[#791D38]"
            />
          </div>
        </div>

        <div className="lg:col-span-3">
          <label
            htmlFor="catalogue-category"
            className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#151515]/75 mb-2"
          >
            Category
          </label>
          <select
            id="catalogue-category"
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="w-full bg-[#F7F1E8]/60 border border-[#151515]/20 text-sm text-[#151515] px-3.5 py-2.5 focus:outline-none focus:border-[#791D38]"
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.slug}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-3">
          <label
            htmlFor="catalogue-brand"
            className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#151515]/75 mb-2"
          >
            Brand
          </label>
          <select
            id="catalogue-brand"
            value={selectedBrand}
            onChange={(e) => onBrandChange(e.target.value)}
            className="w-full bg-[#F7F1E8]/60 border border-[#151515]/20 text-sm text-[#151515] px-3.5 py-2.5 focus:outline-none focus:border-[#791D38]"
          >
            <option value="all">All Brands</option>
            {brands.map((brand) => (
              <option key={brand.id} value={brand.slug}>
                {brand.name}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-2">
          <label
            htmlFor="catalogue-sort"
            className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#151515]/75 mb-2"
          >
            Sort
          </label>
          <select
            id="catalogue-sort"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="w-full bg-[#F7F1E8]/60 border border-[#151515]/20 text-sm text-[#151515] px-3.5 py-2.5 focus:outline-none focus:border-[#791D38]"
          >
            <option value="default">Featured Order</option>
            <option value="name-asc">Name: A to Z</option>
            <option value="name-desc">Name: Z to A</option>
          </select>
        </div>
      </div>

      {/* Category quick filter chips + results bar */}
      <div className="pt-4 border-t border-[#151515]/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#151515]/60 mr-1">
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            Quick Filter:
          </span>

          <button
            type="button"
            onClick={() => onCategoryChange('all')}
            className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
              selectedCategory === 'all' && !onlyNewArrivals
                ? 'bg-[#151515] text-white border-[#151515]'
                : 'bg-[#F7F1E8]/60 text-[#151515] border-[#151515]/15 hover:border-[#C5A45B]'
            }`}
          >
            All
          </button>

          <button
            type="button"
            onClick={() => onToggleNewArrivals(!onlyNewArrivals)}
            className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
              onlyNewArrivals
                ? 'bg-[#791D38] text-white border-[#791D38]'
                : 'bg-[#E9B8C5]/25 text-[#791D38] border-[#791D38]/25 hover:border-[#791D38]'
            }`}
          >
            New Arrivals
          </button>

          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onCategoryChange(cat.slug)}
              className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
                selectedCategory === cat.slug
                  ? 'bg-[#151515] text-white border-[#151515]'
                  : 'bg-white text-[#151515]/80 border-[#151515]/15 hover:border-[#C5A45B]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between lg:justify-end gap-4 shrink-0">
          <span className="text-xs text-[#151515]/70">
            Showing <strong className="text-[#151515]">{filteredCount}</strong> of {totalCount}{' '}
            items
          </span>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onClearFilters}
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#791D38] hover:text-[#151515] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear Filters</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
