import { siteConfig } from '../config/siteConfig';

/**
 * Sanitizes phone/WhatsApp digits and builds a safe https://wa.me URL.
 */
export function buildWhatsAppUrl(message: string): string {
  const digits = siteConfig.whatsappNumber.replace(/\D/g, '');
  const encodedText = encodeURIComponent(message.trim());
  return `https://wa.me/${digits}?text=${encodedText}`;
}

export function buildProductEnquiryUrl(productName: string, brandName: string): string {
  const message = `Hello ${siteConfig.name}, I am interested in ${productName} from ${brandName}. Please share more details.`;
  return buildWhatsAppUrl(message);
}

export function buildGeneralEnquiryUrl(): string {
  return buildWhatsAppUrl(
    `Hello ${siteConfig.name}, I would like to enquire about your curated gifts and beauty collection.`
  );
}

export function buildTelUrl(): string {
  const sanitized = siteConfig.phoneHref.replace(/[^\d+]/g, '');
  return `tel:${sanitized}`;
}

export function buildGoogleMapsUrl(): string {
  const query = encodeURIComponent(siteConfig.mapsDestination);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

export function isSafeExternalUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}
