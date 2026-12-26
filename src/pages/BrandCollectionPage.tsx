import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ShieldAlert } from 'lucide-react';
import { brands } from '../data/brands';
import { products } from '../data/products';
import { siteConfig } from '../config/siteConfig';
import { AnnouncementBar } from '../components/AnnouncementBar';
import { Navbar } from '../components/Navbar';
import { ProductCard } from '../components/ProductCard';
import { Footer } from '../components/Footer';
import { FloatingWhatsAppButton, WhatsAppButton } from '../components/WhatsAppButton';

export function BrandCollectionPage() {
  const { brandSlug } = useParams<{ brandSlug: string }>();
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [brandSlug]);

  const brand = brands.find((b) => b.slug === brandSlug);
  const brandProducts = products.filter((p) => {
    if (p.brandSlug !== brandSlug) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.trim().toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    );
  });

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F1E8] text-[#151515] animate-page-enter">
      <AnnouncementBar />
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSelectNewArrivals={() => {}}
      />

      <main className="flex-1">
        {!brand ? (
          <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
            <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#791D38] mb-3">
              Brand Not Found
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#151515]">
              This Brand Collection Was Not Found
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[#151515]/75">
              Explore all brands or return to our store catalogue.
            </p>
            <Link
              to="/#brands"
              className="mt-8 inline-flex items-center gap-2 bg-[#151515] text-white hover:bg-[#791D38] px-6 py-3 text-xs font-semibold tracking-[0.16em] uppercase transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to All Brands</span>
            </Link>
          </section>
        ) : (
          <>
            <section className="bg-[#151515] text-white py-16 sm:py-20 border-b border-[#C5A45B]/30">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <Link
                  to="/#brands"
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-[#C5A45B] hover:text-white transition-colors mb-8"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>All Brand Collections</span>
                </Link>

                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                  <div className="max-w-2xl">
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#E9B8C5]">
                        Brand Collection
                      </span>
                      {brand.status !== 'confirmed' && (
                        <span className="text-[10px] font-semibold tracking-[0.16em] uppercase px-2.5 py-1 border border-[#C5A45B]/60 text-[#C5A45B]">
                          {brand.statusNote}
                        </span>
                      )}
                    </div>

                    <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-white">
                      {brand.name}
                    </h1>
                    <p className="mt-3 text-sm font-medium tracking-[0.14em] uppercase text-[#C5A45B]">
                      {brand.tagline}
                    </p>
                    <p className="mt-4 text-base text-[#F7F1E8]/80 leading-relaxed">
                      {brand.description}
                    </p>
                  </div>

                  <div className="shrink-0">
                    <WhatsAppButton
                      label={`Enquire About ${brand.name}`}
                      message={`Hello ${siteConfig.name}, I would like to enquire about ${brand.name} products available at your store.`}
                      variant="gold"
                    />
                  </div>
                </div>
              </div>
            </section>

            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
              {brand.status !== 'confirmed' && (
                <div className="mb-8 flex items-start gap-3 bg-[#EFE5D6] border border-[#C5A45B]/50 px-4 py-3.5 text-xs text-[#151515]/85">
                  <ShieldAlert
                    className="h-4 w-4 text-[#791D38] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="leading-relaxed">
                    <strong className="font-semibold">{brand.statusNote}:</strong> Items below are
                    sample/provisional entries for layout demonstration until {siteConfig.name}
                    Centre confirms exact brand inventory.
                  </p>
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#151515]">
                  {brand.name} Products ({brandProducts.length})
                </h2>

                <div className="flex items-center gap-3">
                  <label htmlFor="brand-page-search" className="sr-only">
                    Filter products within {brand.name}
                  </label>
                  <input
                    id="brand-page-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={`Search ${brand.name} items...`}
                    className="bg-white border border-[#151515]/20 px-4 py-2 text-sm text-[#151515] focus:outline-none focus:border-[#791D38]"
                  />
                </div>
              </div>

              {brandProducts.length === 0 ? (
                <div className="bg-white border border-[#151515]/12 p-10 text-center">
                  <p className="text-sm text-[#151515]/75">
                    No sample products matched your search for {brand.name}.
                  </p>
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="mt-4 text-xs font-semibold tracking-[0.16em] uppercase text-[#791D38] hover:underline cursor-pointer"
                    >
                      Clear Search
                    </button>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {brandProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </main>

      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}
