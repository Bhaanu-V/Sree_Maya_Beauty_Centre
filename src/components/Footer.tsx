import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { categories } from '../data/categories';
import { buildGeneralEnquiryUrl, buildGoogleMapsUrl, buildTelUrl } from '../utils/whatsapp';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onSelectCategory?: (categorySlug: string) => void;
}

export function Footer({ onSelectCategory }: FooterProps) {
  const location = useLocation();
  const navigate = useNavigate();

  const goToSection = (sectionId: string) => {
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      return;
    }
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCategoryClick = (slug: string) => {
    if (onSelectCategory && location.pathname === '/') {
      onSelectCategory(slug);
      return;
    }
    navigate(`/?category=${encodeURIComponent(slug)}#catalogue`);
  };

  return (
    <footer className="bg-[#151515] text-[#F7F1E8] border-t border-[#C5A45B]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <Link to="/" onClick={() => goToSection('top')} className="inline-block">
              <BrandLogo size="lg" tone="light" />
            </Link>
            <p className="mt-4 font-display italic text-lg text-[#C5A45B]">
              &ldquo;{siteConfig.tagline}&rdquo;
            </p>
            <p className="mt-3 text-sm text-[#F7F1E8]/70 leading-relaxed max-w-sm">
              {siteConfig.businessType} in {siteConfig.city}, {siteConfig.state}. Explore makeup,
              skincare, haircare, styling tools, grooming and beauty accessories in store.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sree Maya Beauty Centre Instagram"
                className="h-10 w-10 border border-[#C5A45B]/45 flex items-center justify-center text-[#C5A45B] hover:bg-[#C5A45B] hover:text-[#151515] transition-colors"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={buildGeneralEnquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sree Maya Beauty Centre WhatsApp"
                className="h-10 w-10 border border-[#C5A45B]/45 flex items-center justify-center text-[#C5A45B] hover:bg-[#C5A45B] hover:text-[#151515] transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={buildTelUrl()}
                aria-label="Call Sree Maya Beauty Centre"
                className="h-10 w-10 border border-[#C5A45B]/45 flex items-center justify-center text-[#C5A45B] hover:bg-[#C5A45B] hover:text-[#151515] transition-colors"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.22em] uppercase text-[#C5A45B] mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F7F1E8]/75">
              <li>
                <button
                  type="button"
                  onClick={() => goToSection('top')}
                  className="hover:text-[#C5A45B] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goToSection('categories')}
                  className="hover:text-[#C5A45B] transition-colors cursor-pointer"
                >
                  Categories
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goToSection('brands')}
                  className="hover:text-[#C5A45B] transition-colors cursor-pointer"
                >
                  Brands
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goToSection('catalogue')}
                  className="hover:text-[#C5A45B] transition-colors cursor-pointer"
                >
                  Catalogue
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goToSection('about')}
                  className="hover:text-[#C5A45B] transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goToSection('contact')}
                  className="hover:text-[#C5A45B] transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.22em] uppercase text-[#C5A45B] mb-4">
              Product Categories
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F7F1E8]/75">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => handleCategoryClick(cat.slug)}
                    className="hover:text-[#C5A45B] transition-colors cursor-pointer text-left"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.22em] uppercase text-[#C5A45B] mb-4">
              Visit &amp; Contact
            </h3>
            <ul className="space-y-3 text-sm text-[#F7F1E8]/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#C5A45B] shrink-0 mt-1" aria-hidden="true" />
                <a
                  href={buildGoogleMapsUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C5A45B] transition-colors"
                >
                  {siteConfig.addressLine1}, {siteConfig.addressLine2}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#C5A45B] shrink-0" aria-hidden="true" />
                <a href={buildTelUrl()} className="hover:text-[#C5A45B] transition-colors">
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 text-[#C5A45B] shrink-0" aria-hidden="true" />
                <a
                  href={buildGeneralEnquiryUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C5A45B] transition-colors"
                >
                  WhatsApp Enquiry
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Instagram className="h-4 w-4 text-[#C5A45B] shrink-0" aria-hidden="true" />
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C5A45B] transition-colors break-all"
                >
                  {siteConfig.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F7F1E8]/55">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p>
            Physical Retail &amp; Wholesale Store &bull; {siteConfig.city}, {siteConfig.state}
          </p>
        </div>
      </div>
    </footer>
  );
}
