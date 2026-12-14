import { Clock, MapPin, Navigation, Phone, ShieldAlert } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { buildGoogleMapsUrl, buildTelUrl } from '../utils/whatsapp';
import { WhatsAppButton } from './WhatsAppButton';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export function StoreLocation() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="visit-store"
      ref={ref}
      className={`reveal-section ${isVisible ? 'is-visible' : ''} bg-[#F7F1E8] py-20 sm:py-24 border-b border-[#151515]/10`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between bg-white border border-[#151515]/12 p-8 sm:p-10">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#791D38] mb-3">
                Visit Our Store
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#151515]">
                {siteConfig.name}
              </h2>
              <p className="mt-2 text-sm font-medium tracking-[0.12em] uppercase text-[#C5A45B]">
                {siteConfig.city}, {siteConfig.state}, {siteConfig.country}
              </p>

              {!siteConfig.isContactConfirmed && (
                <div className="mt-6 flex items-start gap-3 bg-[#EFE5D6] border border-[#C5A45B]/50 p-4 text-xs text-[#151515]/85">
                  <ShieldAlert className="h-4 w-4 text-[#791D38] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="leading-relaxed">
                    <strong className="font-semibold">Placeholder Store Details:</strong> Update{' '}
                    <code className="bg-white/70 px-1 py-0.5">src/config/siteConfig.ts</code> with
                    the verified street address, opening hours, phone number, and WhatsApp number.
                  </p>
                </div>
              )}

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-3.5">
                  <div className="h-10 w-10 bg-[#151515] text-[#C5A45B] flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#151515]">
                      Store Address
                    </h3>
                    <p className="mt-1.5 text-sm text-[#151515]/75 leading-relaxed">
                      {siteConfig.addressLine1}
                      <br />
                      {siteConfig.addressLine2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="h-10 w-10 bg-[#151515] text-[#C5A45B] flex items-center justify-center shrink-0">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#151515]">
                      Opening Hours
                    </h3>
                    <p className="mt-1.5 text-sm text-[#151515]/75 leading-relaxed">
                      {siteConfig.openingHours}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 sm:col-span-2">
                  <div className="h-10 w-10 bg-[#151515] text-[#C5A45B] flex items-center justify-center shrink-0">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#151515]">
                      Phone Enquiry
                    </h3>
                    <p className="mt-1.5 text-sm text-[#151515]/75">
                      {siteConfig.phoneDisplay}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-9 pt-7 border-t border-[#151515]/10 flex flex-wrap gap-3">
              <a
                href={buildGoogleMapsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#151515] text-white hover:bg-[#791D38] px-5 py-3 text-xs font-semibold tracking-[0.16em] uppercase transition-colors"
              >
                <Navigation className="h-4 w-4 text-[#C5A45B]" aria-hidden="true" />
                <span>Google Maps Directions</span>
              </a>

              <a
                href={buildTelUrl()}
                className="inline-flex items-center justify-center gap-2 border border-[#151515] text-[#151515] hover:bg-[#151515] hover:text-white px-5 py-3 text-xs font-semibold tracking-[0.16em] uppercase transition-colors"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Store</span>
              </a>

              <WhatsAppButton label="WhatsApp Store" variant="gold" />
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#151515] text-white p-8 sm:p-10 flex flex-col justify-between border border-[#C5A45B]/35">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#C5A45B] mb-3">
                Tiruchirappalli Storefront
              </p>
              <h3 className="font-display text-3xl font-semibold text-white">
                In-Store Experience &amp; Wholesale Desk
              </h3>
              <p className="mt-4 text-sm text-[#F7F1E8]/80 leading-relaxed">
                Whether you are selecting everyday personal care items or sourcing wholesale
                beauty products for salons and retail counters, visit Sree Maya Beauty Centre in
                Trichy or connect with us directly before your visit.
              </p>
            </div>

            <div className="mt-8 border border-[#C5A45B]/30 bg-[#1E1E1E] p-6">
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#E9B8C5]">
                Quick Location Pin
              </p>
              <p className="mt-2 font-display text-xl text-white">
                {siteConfig.mapsDestination}
              </p>
              <a
                href={buildGoogleMapsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#C5A45B] hover:text-white transition-colors"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>Open in Google Maps</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
