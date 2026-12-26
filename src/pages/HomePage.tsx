import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { categories } from '../data/categories';
import { featuredCollections } from '../data/collections';
import { brands } from '../data/brands';
import { products } from '../data/products';
import { AnnouncementBar } from '../components/AnnouncementBar';
import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { CategorySection } from '../components/CategorySection';
import { FeaturedCollections } from '../components/FeaturedCollections';
import { BrandSection } from '../components/BrandSection';
import { ProductSection } from '../components/ProductSection';
import { OfferBanner } from '../components/OfferBanner';
import { AboutSection } from '../components/AboutSection';
import { StoreLocation } from '../components/StoreLocation';
import { ContactSection } from '../components/ContactSection';
import { Footer } from '../components/Footer';
import { FloatingWhatsAppButton } from '../components/WhatsAppButton';
import type { SortOption } from '../components/ProductFilters';

export function HomePage() {
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [onlyNewArrivals, setOnlyNewArrivals] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('default');

  // Support URL query/hash navigation such as /?category=makeup#catalogue
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const catParam = params.get('category');
    const brandParam = params.get('brand');
    if (catParam) setSelectedCategory(catParam);
    if (brandParam) setSelectedBrand(brandParam);

    if (location.hash) {
      const id = location.hash.replace('#', '');
      window.setTimeout(() => {
        if (id === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    }
  }, [location.search, location.hash]);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectCategory = (categorySlug: string) => {
    setSelectedCategory(categorySlug);
    setOnlyNewArrivals(false);
    scrollToSection('catalogue');
  };

  const handleSelectCollection = (categorySlug?: string) => {
    if (categorySlug) {
      setSelectedCategory(categorySlug);
    } else {
      setSelectedCategory('all');
    }
    setSelectedBrand('all');
    setOnlyNewArrivals(false);
    scrollToSection('catalogue');
  };

  const handleFilterBrandInCatalogue = (brandSlug: string) => {
    setSelectedBrand(brandSlug);
    setSelectedCategory('all');
    setOnlyNewArrivals(false);
    scrollToSection('catalogue');
  };

  const handleSelectNewArrivals = () => {
    setOnlyNewArrivals(true);
    setSelectedCategory('all');
    setSelectedBrand('all');
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedBrand('all');
    setOnlyNewArrivals(false);
    setSortBy('default');
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = products.filter((product) => {
      if (selectedCategory !== 'all' && product.categorySlug !== selectedCategory) {
        return false;
      }
      if (selectedBrand !== 'all' && product.brandSlug !== selectedBrand) {
        return false;
      }
      if (onlyNewArrivals && !product.isNewArrival) {
        return false;
      }
      if (query) {
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesBrand = product.brand.toLowerCase().includes(query);
        const matchesCategory = product.category.toLowerCase().includes(query);
        const matchesDesc = product.description.toLowerCase().includes(query);
        if (!matchesName && !matchesBrand && !matchesCategory && !matchesDesc) {
          return false;
        }
      }
      return true;
    });

    if (sortBy === 'name-asc') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === 'name-desc') {
      return [...list].sort((a, b) => b.name.localeCompare(a.name));
    }
    return list;
  }, [searchQuery, selectedCategory, selectedBrand, onlyNewArrivals, sortBy]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F1E8] text-[#151515] animate-page-enter">
      <AnnouncementBar />
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        onSelectNewArrivals={handleSelectNewArrivals}
      />

      <main className="flex-1">
        <HeroSection onExploreClick={() => scrollToSection('categories')} />

        <CategorySection
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={handleSelectCategory}
        />

        <FeaturedCollections
          collections={featuredCollections}
          onSelectCollection={handleSelectCollection}
        />

        <BrandSection
          brands={brands}
          products={products}
          selectedBrandSlug={selectedBrand}
          onFilterBrandInCatalogue={handleFilterBrandInCatalogue}
        />

        <ProductSection
          products={filteredProducts}
          allProductsCount={products.length}
          categories={categories}
          brands={brands}
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          selectedBrand={selectedBrand}
          onlyNewArrivals={onlyNewArrivals}
          sortBy={sortBy}
          onSearchChange={setSearchQuery}
          onCategoryChange={setSelectedCategory}
          onBrandChange={setSelectedBrand}
          onToggleNewArrivals={setOnlyNewArrivals}
          onSortChange={setSortBy}
          onClearFilters={handleClearFilters}
        />

        <OfferBanner />
        <AboutSection />
        <StoreLocation />
        <ContactSection />
      </main>

      <Footer onSelectCategory={handleSelectCategory} />
      <FloatingWhatsAppButton />
    </div>
  );
}
