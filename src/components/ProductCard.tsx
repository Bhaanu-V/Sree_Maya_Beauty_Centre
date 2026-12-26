import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import type { Product } from '../types';
import { buildProductEnquiryUrl } from '../utils/whatsapp';
import { Tilt3DCard } from './Tilt3DCard';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const enquiryHref = buildProductEnquiryUrl(product.name, product.brand);

  return (
    <Tilt3DCard maxTilt={5}>
      <article className="group bg-white border border-[#151515]/12 hover:border-[#C5A45B] hover:shadow-xl transition-all duration-300 flex flex-col h-full">
        <div className="relative aspect-[4/4] overflow-hidden bg-[#EFE5D6]">
          <img
            src={product.image}
            alt={product.imageAlt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            {product.isNewArrival && (
              <span className="bg-[#791D38] text-white text-[10px] font-semibold tracking-[0.16em] uppercase px-2.5 py-1">
                New Arrival
              </span>
            )}
            {product.isSample && (
              <span className="bg-[#151515]/85 text-[#F7F1E8] text-[10px] font-medium tracking-[0.14em] uppercase px-2.5 py-1">
                Sample Item
              </span>
            )}
          </div>
        </div>

        <div className="p-6 flex flex-col flex-1 justify-between card-3d-pop">
          <div>
            <div className="flex items-center justify-between gap-2 text-[11px] tracking-[0.16em] uppercase mb-2">
              <Link
                to={`/brands/${product.brandSlug}`}
                className="font-semibold text-[#791D38] hover:text-[#151515] transition-colors"
              >
                {product.brand}
              </Link>
              <span className="text-[#151515]/55">{product.category}</span>
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#151515] leading-snug">
              {product.name}
            </h3>

            <p className="mt-2.5 text-sm text-[#151515]/70 leading-relaxed line-clamp-3">
              {product.description}
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-[#151515]/10">
            <a
              href={enquiryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 min-h-11 bg-[#151515] text-white hover:bg-[#791D38] px-4 py-3 text-xs font-semibold tracking-[0.16em] uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A45B]"
            >
              <MessageCircle className="h-4 w-4 text-[#C5A45B]" aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>
        </div>
      </article>
    </Tilt3DCard>
  );
}
