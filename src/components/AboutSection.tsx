import { Check } from 'lucide-react';
import { imageAssets } from '../config/images';
import { siteConfig } from '../config/siteConfig';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

const storeHighlights = [
  'Wholesale and retail cosmetics & beauty supplies',
  'Makeup, skincare, haircare, grooming & accessories under one roof',
  'Personalised in-store guidance and direct WhatsApp enquiries',
];

export function AboutSection() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className={`reveal-section ${isVisible ? 'is-visible' : ''} bg-white py-20 sm:py-24 border-b border-[#151515]/10`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <div className="relative bg-[#EFE5D6] border border-[#C5A45B]/35 p-3 sm:p-4 card-3d-wrap">
              <div className="overflow-hidden aspect-[4/3] transition-transform duration-500 hover:scale-[1.01]">
                <img
                  src={imageAssets.about.url}
                  alt={imageAssets.about.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-[11px] tracking-[0.16em] uppercase text-[#151515]/65 px-1">
                <span>{siteConfig.name}</span>
                <span>{siteConfig.city}, {siteConfig.state}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#791D38] mb-3">
              About Us
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#151515] leading-tight">
              Your Beauty Destination in Trichy
            </h2>

            <p className="mt-6 text-base text-[#151515]/80 leading-relaxed">
              Welcome to {siteConfig.name}, your destination for curated gifts, beauty, skincare,
              haircare and cosmetics in {siteConfig.city}. We bring together gift-ready essentials
              and personal care products for customers looking to explore and discover pieces that
              suit their needs.
            </p>

            <p className="mt-4 text-base text-[#151515]/75 leading-relaxed">
              Serving both individual retail shoppers and wholesale buyers, our store offers a
              considered selection across makeup, skincare, haircare, hair styling tools, grooming
              products, beauty accessories, and bath and body care.
            </p>

            <ul className="mt-7 space-y-3">
              {storeHighlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#151515]/85">
                  <span className="mt-0.5 h-5 w-5 bg-[#151515] text-[#C5A45B] inline-flex items-center justify-center shrink-0">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 pt-6 border-t border-[#151515]/10">
              <p className="font-display italic text-xl text-[#791D38]">
                &ldquo;{siteConfig.tagline}&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
