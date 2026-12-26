import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Search, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { siteConfig } from '../config/siteConfig';

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSelectNewArrivals: () => void;
}

const navLinks = [
  { label: 'Home', sectionId: 'top' },
  { label: 'Categories', sectionId: 'categories' },
  { label: 'Brands', sectionId: 'brands' },
  { label: 'New Arrivals', sectionId: 'catalogue', isNewArrivals: true },
  { label: 'About Us', sectionId: 'about' },
  { label: 'Contact', sectionId: 'contact' },
];

export function Navbar({
  searchQuery,
  onSearchChange,
  onSelectNewArrivals,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (sectionId: string, isNewArrivals?: boolean) => {
    setMobileMenuOpen(false);
    if (isNewArrivals) {
      onSelectNewArrivals();
    }

    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      return;
    }

    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setSearchOpen(false);
    if (location.pathname !== '/') {
      navigate('/#catalogue');
      return;
    }
    const target = document.getElementById('catalogue');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#151515]/95 backdrop-blur-md text-white border-b border-[#C5A45B]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          <Link
            to="/"
            onClick={() => handleNavClick('top')}
            aria-label={`${siteConfig.name} home`}
            className="shrink-0 min-h-11 inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A45B]"
          >
            <BrandLogo size="md" tone="light" />
          </Link>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
            {navLinks.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.sectionId, item.isNewArrivals)}
                className="text-xs font-medium tracking-[0.16em] uppercase text-[#F7F1E8]/90 hover:text-[#C5A45B] transition-colors cursor-pointer py-1"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center">
              {searchOpen ? (
                <form onSubmit={handleSearchSubmit} className="flex items-center">
                  <label htmlFor="navbar-search" className="sr-only">
                    Search products
                  </label>
                  <input
                    id="navbar-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search products..."
                    autoFocus
                    className="w-48 lg:w-56 bg-[#222222] border border-[#C5A45B]/50 text-white placeholder:text-white/50 text-xs px-3 py-2 focus:outline-none focus:border-[#C5A45B]"
                  />
                  <button
                    type="button"
                    onClick={() => setSearchOpen(false)}
                    aria-label="Close search"
                    className="p-2 text-white/75 hover:text-[#C5A45B] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </form>
              ) : (
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  aria-label="Open product search"
                  className="inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase text-white/90 hover:text-[#C5A45B] transition-colors px-2.5 py-2 cursor-pointer"
                >
                  <Search className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden xl:inline">Search</span>
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden p-2 text-white hover:text-[#C5A45B] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#151515] border-t border-[#C5A45B]/20 px-4 py-5 space-y-4">
          <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
            <label htmlFor="mobile-navbar-search" className="sr-only">
              Search products
            </label>
            <input
              id="mobile-navbar-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search cosmetics, skincare, tools..."
              className="flex-1 bg-[#222222] border border-[#C5A45B]/40 text-white placeholder:text-white/50 text-sm px-3.5 py-2.5 focus:outline-none focus:border-[#C5A45B]"
            />
            <button
              type="submit"
              className="bg-[#C5A45B] text-[#151515] px-4 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase"
            >
              Find
            </button>
          </form>

          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-white/10">
            {navLinks.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.sectionId, item.isNewArrivals)}
                className="text-left py-3.5 text-xs font-medium tracking-[0.18em] uppercase text-[#F7F1E8] hover:text-[#C5A45B] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
