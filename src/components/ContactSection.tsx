import { useState, type FormEvent } from 'react';
import { Instagram, MessageCircle, Phone, Send } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { buildTelUrl, buildWhatsAppUrl } from '../utils/whatsapp';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export function ContactSection() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();
  const [customerName, setCustomerName] = useState('');
  const [enquiryType, setEnquiryType] = useState('Retail Product Enquiry');
  const [enquiryNote, setEnquiryNote] = useState('');

  const handleQuickWhatsAppSubmit = (e: FormEvent) => {
    e.preventDefault();
    const parts = [
      `Hello ${siteConfig.name},`,
      customerName.trim() ? `My name is ${customerName.trim()}.` : '',
      `Enquiry type: ${enquiryType}.`,
      enquiryNote.trim() ? `Details: ${enquiryNote.trim()}` : 'Please share more details.',
    ].filter(Boolean);

    const url = buildWhatsAppUrl(parts.join(' '));
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contact"
      ref={ref}
      className={`reveal-section ${isVisible ? 'is-visible' : ''} bg-white py-20 sm:py-24`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#791D38] mb-3">
              Connect With Us
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#151515]">
              Direct Store Contact
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#151515]/75 leading-relaxed">
              Have a question about a cosmetic shade, hair styling tool, or wholesale order? Reach
              our Trichy store directly via WhatsApp, phone, or Instagram.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={buildWhatsAppUrl(
                  `Hello ${siteConfig.name}, I would like to connect with your store.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 border border-[#151515]/12 hover:border-[#C5A45B] transition-colors bg-[#F7F1E8]/50"
              >
                <span className="h-10 w-10 bg-[#151515] text-[#C5A45B] flex items-center justify-center shrink-0">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#151515]">
                    WhatsApp Desk
                  </p>
                  <p className="text-xs text-[#151515]/70 mt-0.5">
                    Message us for product details &amp; wholesale enquiries
                  </p>
                </div>
              </a>

              <a
                href={buildTelUrl()}
                className="flex items-center gap-4 p-4 border border-[#151515]/12 hover:border-[#C5A45B] transition-colors bg-[#F7F1E8]/50"
              >
                <span className="h-10 w-10 bg-[#151515] text-[#C5A45B] flex items-center justify-center shrink-0">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#151515]">
                    Call Our Store
                  </p>
                  <p className="text-xs text-[#151515]/70 mt-0.5">{siteConfig.phoneDisplay}</p>
                </div>
              </a>

              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 border border-[#151515]/12 hover:border-[#C5A45B] transition-colors bg-[#F7F1E8]/50"
              >
                <span className="h-10 w-10 bg-[#791D38] text-white flex items-center justify-center shrink-0">
                  <Instagram className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#151515]">
                    Official Website &amp; Social
                  </p>
                  <p className="text-xs text-[#151515]/70 mt-0.5">
                    insyraa.com &bull; {siteConfig.instagramHandle}
                  </p>
                </div>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#F7F1E8] border border-[#151515]/12 p-7 sm:p-10">
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#151515]">
              Send a Quick WhatsApp Message
            </h3>
            <p className="mt-2 text-sm text-[#151515]/70">
              Compose your retail or wholesale enquiry below and open it directly in WhatsApp.
            </p>

            <form onSubmit={handleQuickWhatsAppSubmit} className="mt-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#151515]/80 mb-2"
                  >
                    Your Name (Optional)
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full bg-white border border-[#151515]/20 px-4 py-3 text-sm text-[#151515] focus:outline-none focus:border-[#791D38]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-type"
                    className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#151515]/80 mb-2"
                  >
                    Enquiry Type
                  </label>
                  <select
                    id="contact-type"
                    value={enquiryType}
                    onChange={(e) => setEnquiryType(e.target.value)}
                    className="w-full bg-white border border-[#151515]/20 px-4 py-3 text-sm text-[#151515] focus:outline-none focus:border-[#791D38]"
                  >
                    <option value="Retail Product Enquiry">Retail Product Enquiry</option>
                    <option value="Wholesale Enquiry">Wholesale Enquiry</option>
                    <option value="Brand or Product Check">Brand or Product Check</option>
                    <option value="Store Directions & Timings">Store Directions &amp; Timings</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#151515]/80 mb-2"
                >
                  Product or Enquiry Details
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={enquiryNote}
                  onChange={(e) => setEnquiryNote(e.target.value)}
                  placeholder="Let us know which products, categories, or brands you are looking for..."
                  className="w-full bg-white border border-[#151515]/20 px-4 py-3 text-sm text-[#151515] focus:outline-none focus:border-[#791D38]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2.5 bg-[#151515] text-white hover:bg-[#791D38] px-7 py-3.5 text-xs font-semibold tracking-[0.18em] uppercase transition-colors cursor-pointer"
              >
                <Send className="h-4 w-4 text-[#C5A45B]" aria-hidden="true" />
                <span>Continue to WhatsApp</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
