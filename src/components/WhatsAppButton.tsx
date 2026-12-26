import { MessageCircle } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { buildGeneralEnquiryUrl, buildWhatsAppUrl } from '../utils/whatsapp';

interface WhatsAppButtonProps {
  label?: string;
  message?: string;
  variant?: 'gold' | 'dark' | 'burgundy' | 'outline-light' | 'outline-dark';
  className?: string;
  fullWidth?: boolean;
}

export function WhatsAppButton({
  label = 'Enquire on WhatsApp',
  message,
  variant = 'dark',
  className = '',
  fullWidth = false,
}: WhatsAppButtonProps) {
  const href = message ? buildWhatsAppUrl(message) : buildGeneralEnquiryUrl();

  const variantClasses: Record<NonNullable<WhatsAppButtonProps['variant']>, string> = {
    gold: 'bg-[#C5A45B] text-[#151515] hover:bg-[#D7BA7A] border border-[#C5A45B]',
    dark: 'bg-[#151515] text-white hover:bg-[#791D38] border border-[#151515] hover:border-[#791D38]',
    burgundy: 'bg-[#791D38] text-white hover:bg-[#151515] border border-[#791D38] hover:border-[#151515]',
    'outline-light':
      'bg-transparent text-white border border-[#C5A45B] hover:bg-[#C5A45B] hover:text-[#151515]',
    'outline-dark':
      'bg-transparent text-[#151515] border border-[#151515] hover:bg-[#151515] hover:text-white',
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold tracking-[0.16em] uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A45B] ${
        variantClasses[variant]
      } ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}

export function FloatingWhatsAppButton() {
  return (
    <a
      href={buildGeneralEnquiryUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Enquire with ${siteConfig.name} on WhatsApp`}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 bg-[#151515] text-white border border-[#C5A45B]/70 px-4 py-3 shadow-lg hover:bg-[#791D38] hover:border-[#C5A45B] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A45B]"
    >
      <MessageCircle className="h-4 w-4 text-[#C5A45B]" aria-hidden="true" />
      <span className="hidden sm:inline text-[11px] font-semibold tracking-[0.16em] uppercase">
        WhatsApp Enquiry
      </span>
    </a>
  );
}
