import { siteConfig } from '../config/siteConfig';

interface BrandLogoProps {
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
  tone?: 'light' | 'dark';
}

export function BrandLogo({
  showWordmark = true,
  size = 'md',
  tone = 'light',
}: BrandLogoProps) {
  const dimensions =
    size === 'sm' ? 'h-9 w-9' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10';

  const titleClass = tone === 'light' ? 'text-white' : 'text-[#151515]';
  const subClass = tone === 'light' ? 'text-[#C5A45B]' : 'text-[#791D38]';

  return (
    <span className="group inline-flex items-center gap-3 select-none">
      {siteConfig.customLogoUrl ? (
        <img
          src={siteConfig.customLogoUrl}
          alt={`${siteConfig.name} official logo`}
          width={48}
          height={48}
          className={`${dimensions} rounded-lg object-cover border border-[#C5A45B]/50 transition-transform duration-700 group-hover:rotate-[360deg]`}
        />
      ) : (
        <svg
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className={`${dimensions} shrink-0 transition-transform duration-700 ease-out group-hover:rotate-[360deg]`}
        >
          <rect
            width="36"
            height="36"
            rx="9"
            fill="#151515"
            stroke="#C5A45B"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          <path
            d="M11.6 12.8L16.8 23.2M24.4 12.8L19.2 23.2M12.3 11H23.7"
            stroke="#46A6EA"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <circle cx="10" cy="11" r="2.5" fill="#46A6EA" />
          <circle cx="26" cy="11" r="2.5" fill="#FF6B2C" />
          <circle cx="18" cy="25" r="2.5" fill="#F0F2F5" />
        </svg>
      )}

      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-brand text-lg sm:text-xl font-extrabold tracking-[0.12em] uppercase ${titleClass}`}
          >
            {siteConfig.name}
          </span>
          <span
            className={`text-[9px] sm:text-[10px] font-medium tracking-[0.26em] uppercase mt-1 ${subClass}`}
          >
            Gift &amp; Beauty Studio
          </span>
        </span>
      )}
    </span>
  );
}
