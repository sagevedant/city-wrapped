type MotifProps = {
  pattern: number;
  className?: string;
};

/**
 * A small library of editorial line-art motifs, one per city story.
 * Colours come from CSS custom properties so each card and slide can re-theme them.
 */
export function Motif({ pattern, className }: MotifProps) {
  const k = ((pattern % 21) + 21) % 21;
  const common = {
    viewBox: '0 0 200 200',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    'aria-hidden': true,
    className,
  };

  switch (k) {
    case 0: // Goa — sun and surf
      return (
        <svg {...common}>
          <circle cx="128" cy="62" r="30" fill="var(--accent)" />
          <path d="M18 112c18-14 34-14 52 0s34 14 52 0 34-14 52 0" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
          <path d="M18 138c18-14 34-14 52 0s34 14 52 0 34-14 52 0" stroke="var(--accent2)" strokeWidth="6" strokeLinecap="round" />
          <path d="M18 164c18-14 34-14 52 0s34 14 52 0 34-14 52 0" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
          <path d="M34 186h132" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case 1: // Varanasi — ghats and spires
      return (
        <svg {...common}>
          <circle cx="140" cy="46" r="23" fill="var(--accent)" />
          <path d="M78 104V54M100 104V34M122 104V62" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
          <path d="M100 34l22 8-22 8" fill="var(--accent2)" />
          <path d="M70 106h60" stroke="var(--accent2)" strokeWidth="6" strokeLinecap="round" />
          <path d="M20 176h160M36 158h128M52 140h96M68 122h64" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );
    case 2: // Ayodhya — temple arch and flag
      return (
        <svg {...common}>
          <path d="M100 36V16" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
          <path d="M100 20l25 8-25 8z" fill="var(--accent2)" />
          <path d="M44 176V94a56 56 0 0 1 112 0v82" stroke="currentColor" strokeWidth="6" />
          <path d="M68 176v-64a32 32 0 0 1 64 0v64" stroke="var(--accent)" strokeWidth="7" />
          <circle cx="100" cy="156" r="8" fill="var(--accent2)" />
          <path d="M22 176h156" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case 3: // Nainital — hills and lake
      return (
        <svg {...common}>
          <circle cx="144" cy="46" r="21" fill="var(--accent)" />
          <path d="M12 144 68 58l36 52 20-28 64 62" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" />
          <path d="m50 126 18-24 16 22" stroke="var(--accent2)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M26 164c14-10 26-10 40 0s26 10 40 0 26-10 40 0 20 8 34 0" stroke="var(--accent2)" strokeWidth="5" strokeLinecap="round" />
          <path d="M44 184c12-8 22-8 34 0s22 8 34 0 22-8 34 0" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 4: // Gurugram — office blocks
      return (
        <svg {...common}>
          <rect x="28" y="88" width="42" height="94" stroke="currentColor" strokeWidth="5" />
          <rect x="80" y="42" width="48" height="140" stroke="currentColor" strokeWidth="5" />
          <rect x="138" y="110" width="36" height="72" stroke="currentColor" strokeWidth="5" />
          <path d="M42 104v12M58 104v12M42 132v12M58 132v12M42 160v12M58 160v12" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
          <path d="M94 58v16M106 58v16M118 58v16M94 88v16M106 88v16M118 88v16M94 118v16M106 118v16M118 118v16" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" />
          <circle cx="158" cy="70" r="18" fill="var(--accent2)" />
        </svg>
      );
    case 5: // Puri — temple wheel
      return (
        <svg {...common}>
          <circle cx="100" cy="92" r="44" stroke="currentColor" strokeWidth="6" />
          <path d="M100 48v88M56 92h88M69 61l62 62M131 61l-62 62" stroke="currentColor" strokeWidth="4" />
          <circle cx="100" cy="92" r="11" fill="var(--accent)" />
          <path d="M100 30l-12 18h24z" fill="var(--accent2)" />
          <path d="M30 178h140M50 160h100" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case 6: // Bhubaneswar — temple and tech nodes
      return (
        <svg {...common}>
          <path d="M40 178V106l34-68 34 68v72" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" />
          <path d="M56 122h36M56 144h36" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
          <circle cx="148" cy="64" r="10" fill="var(--accent2)" />
          <circle cx="170" cy="112" r="8" fill="var(--accent)" />
          <circle cx="146" cy="158" r="6" fill="currentColor" />
          <path d="M148 74v28l22 10M146 122l-2 30" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" />
          <path d="M20 184h160" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case 7: // Kolkata — bridge and river
      return (
        <svg {...common}>
          <circle cx="154" cy="46" r="20" fill="var(--accent)" />
          <path d="M26 132h148" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
          <path d="M48 132c0-46 104-46 104 0" stroke="currentColor" strokeWidth="6" />
          <path d="M60 132V98M100 132V78M140 132V98" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
          <path d="M38 160c16-10 28-10 44 0s28 10 44 0 28-10 44 0" stroke="var(--accent2)" strokeWidth="5" strokeLinecap="round" />
          <path d="M50 182c12-8 22-8 34 0s22 8 34 0 22-8 34 0" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 8: // Morbi — ceramic tiles
      return (
        <svg {...common}>
          <path d="M100 20 168 74 100 128 32 74z" fill="var(--accent)" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" />
          <path d="M100 46 135 74 100 102 65 74z" stroke="var(--accent2)" strokeWidth="6" strokeLinejoin="round" />
          <path d="M32 122l68 54 68-54" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" />
          <path d="M54 152l46 36 46-36" stroke="var(--accent2)" strokeWidth="5" strokeLinejoin="round" />
        </svg>
      );
    case 9: // Ajmer — dome and crescent
      return (
        <svg {...common}>
          <path d="M100 20c12 5 14 18 2 24" stroke="var(--accent2)" strokeWidth="5" strokeLinecap="round" />
          <path d="M100 38c-10 10-14 22-14 34h28c0-12-4-24-14-34z" fill="var(--accent)" />
          <path d="M44 178V112a56 56 0 0 1 112 0v66" stroke="currentColor" strokeWidth="6" />
          <path d="M68 178v-44a32 32 0 0 1 64 0v44" stroke="var(--accent2)" strokeWidth="5" />
          <path d="M22 178h156" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case 10: // London — clock tower and river
      return (
        <svg {...common}>
          <path d="M70 180V62h30v118" stroke="currentColor" strokeWidth="6" />
          <path d="m70 62 15-36 15 36" fill="var(--accent)" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" />
          <circle cx="85" cy="98" r="13" stroke="var(--accent2)" strokeWidth="5" />
          <path d="M85 90v8l6 4" stroke="var(--accent2)" strokeWidth="4" strokeLinecap="round" />
          <path d="M130 180v-62h24v62" stroke="currentColor" strokeWidth="6" />
          <path d="M38 180h126" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
          <path d="M26 154c16-10 28-10 44 0s28 10 44 0 28-10 44 0" stroke="var(--accent2)" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case 11: // New York — skyline
      return (
        <svg {...common}>
          <circle cx="50" cy="50" r="22" fill="var(--accent)" />
          <rect x="32" y="96" width="30" height="86" stroke="currentColor" strokeWidth="5" />
          <rect x="70" y="48" width="38" height="134" stroke="currentColor" strokeWidth="5" />
          <path d="M89 48V22" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
          <rect x="116" y="108" width="28" height="74" stroke="currentColor" strokeWidth="5" />
          <rect x="150" y="78" width="24" height="104" stroke="currentColor" strokeWidth="5" />
          <path d="M81 66h5M81 84h5M81 102h5M81 120h5M92 66h5M92 84h5M92 102h5M92 120h5" stroke="var(--accent2)" strokeWidth="4" strokeLinecap="round" />
          <path d="M20 182h162" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case 12: // Las Vegas — neon dice
      return (
        <svg {...common}>
          <path d="M100 20v30M100 150v30M20 100h30M150 100h30M44 44l20 20M136 136l20 20M156 44l-20 20M64 136l-20 20" stroke="var(--accent2)" strokeWidth="5" strokeLinecap="round" />
          <g transform="rotate(-8 100 100)">
            <rect x="64" y="64" width="72" height="72" rx="15" stroke="currentColor" strokeWidth="6" />
            <circle cx="83" cy="83" r="6" fill="var(--accent)" />
            <circle cx="117" cy="83" r="6" fill="currentColor" />
            <circle cx="100" cy="100" r="6" fill="var(--accent)" />
            <circle cx="83" cy="117" r="6" fill="currentColor" />
            <circle cx="117" cy="117" r="6" fill="var(--accent)" />
          </g>
        </svg>
      );
    case 14: // Long stay — crescent moon and key
      return (
        <svg {...common}>
          <path d="M40 30a30 30 0 1 0 28 48 24 24 0 1 1-28-48z" fill="var(--accent)" />
          <circle cx="58" cy="132" r="30" stroke="currentColor" strokeWidth="6" />
          <circle cx="58" cy="132" r="10" fill="var(--accent2)" />
          <path d="M88 132h88M150 132v22M168 132v16" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
          <path d="M30 186h140" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case 16: // Hill stations — pines
      return (
        <svg {...common}>
          <circle cx="154" cy="42" r="20" fill="var(--accent)" />
          <path d="M48 26 22 78h52zM48 62 16 122h64z" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" />
          <path d="M48 174V122" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
          <path d="M116 62 92 106h48z" fill="var(--accent2)" />
          <path d="M116 94 84 146h64z" stroke="var(--accent2)" strokeWidth="6" strokeLinejoin="round" />
          <path d="M116 176v-30" stroke="var(--accent2)" strokeWidth="6" strokeLinecap="round" />
          <path d="M18 184h164" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case 17: // Global briefing — globe
      return (
        <svg {...common}>
          <circle cx="100" cy="100" r="62" stroke="currentColor" strokeWidth="6" />
          <ellipse cx="100" cy="100" rx="28" ry="62" stroke="currentColor" strokeWidth="5" />
          <path d="M38 100h124M48 68h104M48 132h104" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
          <circle cx="156" cy="40" r="14" fill="var(--accent)" />
          <circle cx="48" cy="156" r="9" fill="var(--accent2)" />
        </svg>
      );
    case 18: // Sunday effect — sunrise over water
      return (
        <svg {...common}>
          <path d="M24 138h152" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
          <path d="M56 138a44 44 0 0 1 88 0z" fill="var(--accent)" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" />
          <path d="M100 58V32M52 76 38 60M148 76l14-16M30 104H10M170 104h20" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
          <path d="M48 164c12-8 22-8 34 0s22 8 34 0 22-8 34 0" stroke="var(--accent2)" strokeWidth="6" strokeLinecap="round" />
          <path d="M60 184c10-7 18-7 28 0s18 7 28 0 18-7 28 0" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case 19: // Cupid vs cricket — heart with a cricket seam
      return (
        <svg {...common}>
          <path d="M100 168C44 128 26 94 48 68c20-24 44-10 52 12 8-22 32-36 52-12 22 26 4 60-52 100z" fill="var(--accent)" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" />
          <path d="M100 88v68" stroke="var(--accent2)" strokeWidth="5" strokeDasharray="5 10" strokeLinecap="round" />
          <path d="M28 30l10 10M40 30l-10 10" stroke="var(--accent2)" strokeWidth="5" strokeLinecap="round" />
          <path d="M162 34l8 8M170 34l-8 8" stroke="var(--accent2)" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case 20: // Beach derby — parasol and waves
      return (
        <svg {...common}>
          <circle cx="148" cy="42" r="20" fill="var(--accent)" />
          <path d="M40 106a60 60 0 0 1 120 0z" fill="var(--accent2)" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" />
          <path d="M100 106v58a14 14 0 0 1-28 0" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
          <path d="M100 46v60M68 60l12 46M132 60l-12 46" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
          <path d="M20 176c16-10 28-10 44 0s28 10 44 0 28-10 44 0 20 8 34 0" stroke="var(--accent)" strokeWidth="6" strokeLinecap="round" />
          <path d="M36 192c14-8 24-8 38 0s24 8 38 0 24-8 38 0" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    default: // Arches
      return (
        <svg {...common}>
          <circle cx="146" cy="44" r="20" fill="var(--accent)" />
          <path d="M30 176V98h42v78M79 176V78h42v98M128 176V98h42v78" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" />
          <path d="M30 98a21 21 0 0 1 42 0M79 78a21 21 0 0 1 42 0M128 98a21 21 0 0 1 42 0" stroke="var(--accent2)" strokeWidth="5" />
          <path d="M51 122v34M100 102v52M149 122v34" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" />
          <path d="M20 176h160" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
  }
}
