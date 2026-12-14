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
    size === 'sm' ? 'h-9 w-9' : size === 'lg' ? 'h-14 w-14' : 'h-11 w-11';

  const titleClass =
    tone === 'light' ? 'text-white' : 'text-[#151515]';
  const subClass =
    tone === 'light' ? 'text-[#C5A45B]' : 'text-[#791D38]';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      {siteConfig.customLogoUrl ? (
        <img
          src={siteConfig.customLogoUrl}
          alt={`${siteConfig.name} circular lotus logo`}
          className={`${dimensions} rounded-full object-cover border border-[#C5A45B]/60`}
        />
      ) : (
        <svg
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden="true"
          className={`${dimensions} shrink-0`}
        >
          <circle
            cx="60"
            cy="60"
            r="58"
            fill="#151515"
            stroke="#C5A45B"
            strokeWidth="2.5"
          />
          <circle
            cx="60"
            cy="60"
            r="51"
            stroke="#C5A45B"
            strokeWidth="0.75"
            strokeOpacity="0.5"
          />
          <g
            stroke="#C5A45B"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path
              d="M60 22C67 34 69 49 60 66C51 49 53 34 60 22Z"
              fill="#C5A45B"
              fillOpacity="0.18"
            />
            <path
              d="M58 65C43 56 36 42 40 29C49 36 55 49 58 65Z"
              fill="#C5A45B"
              fillOpacity="0.12"
            />
            <path
              d="M62 65C77 56 84 42 80 29C71 36 65 49 62 65Z"
              fill="#C5A45B"
              fillOpacity="0.12"
            />
            <path d="M56 69C38 68 25 58 24 44C36 46 47 54 56 69Z" />
            <path d="M64 69C82 68 95 58 96 44C84 46 73 54 64 69Z" />
            <path d="M32 76C42 71 78 71 88 76" />
            <path d="M40 83C52 80 68 80 80 83" strokeOpacity="0.75" />
            <circle cx="60" cy="15.5" r="1.8" fill="#C5A45B" stroke="none" />
          </g>
        </svg>
      )}

      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display text-lg sm:text-xl font-semibold tracking-[0.12em] uppercase ${titleClass}`}
          >
            Sree Maya
          </span>
          <span
            className={`text-[10px] sm:text-[11px] font-medium tracking-[0.26em] uppercase mt-1 ${subClass}`}
          >
            Beauty Centre
          </span>
        </span>
      )}
    </span>
  );
}
