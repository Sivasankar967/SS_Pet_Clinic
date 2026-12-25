import React from 'react';
import { Species } from '../../types';

export const BrandCrest: React.FC<{ className?: string; light?: boolean }> = ({
  className = 'w-9 h-9',
  light = false,
}) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <rect
      width="64"
      height="64"
      rx="18"
      fill={light ? '#F7F3EC' : '#16241F'}
    />
    <circle cx="20" cy="24" r="5.2" fill="#C86135" />
    <circle cx="32" cy="17" r="5.2" fill="#C9973B" />
    <circle cx="44" cy="24" r="5.2" fill="#3B6655" />
    <path
      d="M21 38c0-5.8 4.9-9.5 11-9.5S43 32.2 43 38c0 5.5-4.3 9.5-11 9.5S21 43.5 21 38Z"
      fill={light ? '#16241F' : '#F7F3EC'}
    />
    <path
      d="M28 38.5c1.3 1.4 2.7 2.1 4 2.1s2.7-.7 4-2.1"
      stroke="#1F6B88"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  </svg>
);

export const SpeciesIllustration: React.FC<{
  species: Species;
  className?: string;
}> = ({ species, className = 'w-full h-full' }) => {
  if (species === 'dog') {
    return (
      <svg viewBox="0 0 320 260" fill="none" className={className} aria-label="Stylized Indie Dog illustration">
        <circle cx="160" cy="135" r="102" fill="#F3E1D6" />
        <ellipse cx="160" cy="218" rx="74" ry="12" fill="#16241F" fillOpacity="0.09" />
        {/* Tail */}
        <path d="M225 182c26-8 34-36 22-56" stroke="#C86135" strokeWidth="18" strokeLinecap="round" />
        {/* Body */}
        <rect x="108" y="138" width="114" height="68" rx="34" fill="#D97C4E" />
        {/* Chest cream */}
        <ellipse cx="136" cy="168" rx="22" ry="26" fill="#F7EFE5" />
        {/* Legs */}
        <rect x="118" y="182" width="18" height="36" rx="9" fill="#C86135" />
        <rect x="148" y="184" width="18" height="34" rx="9" fill="#E39368" />
        <rect x="188" y="182" width="18" height="36" rx="9" fill="#C86135" />
        {/* Head */}
        <circle cx="122" cy="110" r="38" fill="#E39368" />
        {/* Floppy Ears */}
        <path d="M90 92c-16 8-20 34-10 48 6 8 18 4 20-12" fill="#A64B24" />
        <path d="M150 86c16 8 22 30 12 44-6 8-17 3-19-12" fill="#A64B24" />
        {/* Snout */}
        <ellipse cx="104" cy="122" rx="18" ry="14" fill="#FAF4EC" />
        <circle cx="96" cy="118" r="5" fill="#16241F" />
        <path d="M96 125c2 4 7 4 10 0" stroke="#16241F" strokeWidth="2.4" strokeLinecap="round" />
        {/* Eyes */}
        <circle cx="112" cy="103" r="5" fill="#16241F" />
        <circle cx="110.5" cy="101.5" r="1.8" fill="#FFFFFF" />
        <circle cx="136" cy="103" r="5" fill="#16241F" />
        <circle cx="134.5" cy="101.5" r="1.8" fill="#FFFFFF" />
        {/* Collar */}
        <path d="M100 144c18 10 38 8 52-4" stroke="#1F6B88" strokeWidth="8" strokeLinecap="round" />
        <circle cx="118" cy="154" r="6" fill="#C9973B" />
      </svg>
    );
  }

  if (species === 'cat') {
    return (
      <svg viewBox="0 0 320 260" fill="none" className={className} aria-label="Stylized Amber Cat illustration">
        <circle cx="160" cy="135" r="102" fill="#DDE8E2" />
        <ellipse cx="160" cy="218" rx="70" ry="11" fill="#16241F" fillOpacity="0.09" />
        {/* Botanical Leaves */}
        <path d="M74 190c-8-34 8-62 32-74-2 28-10 56-32 74Z" fill="#3B6655" fillOpacity="0.28" />
        <path d="M244 188c10-30-6-58-28-70 2 28 10 52 28 70Z" fill="#3B6655" fillOpacity="0.28" />
        {/* Tail */}
        <path d="M196 196c36 0 48-28 36-54-6-12-18-8-18 4" stroke="#D48B56" strokeWidth="14" strokeLinecap="round" />
        {/* Seated Body */}
        <ellipse cx="160" cy="170" rx="44" ry="48" fill="#E39D68" />
        <ellipse cx="160" cy="182" rx="22" ry="30" fill="#FAF4EC" />
        {/* Paws */}
        <ellipse cx="144" cy="212" rx="12" ry="8" fill="#FAF4EC" />
        <ellipse cx="176" cy="212" rx="12" ry="8" fill="#FAF4EC" />
        {/* Head */}
        <circle cx="160" cy="108" r="36" fill="#E8A978" />
        {/* Pointed Ears */}
        <path d="M130 92l6-34 22 22-28 12Z" fill="#D48B56" />
        <path d="M137 87l4-18 11 12-15 6Z" fill="#F2C6B2" />
        <path d="M190 92l-6-34-22 22 28 12Z" fill="#D48B56" />
        <path d="M183 87l-4-18-11 12 15 6Z" fill="#F2C6B2" />
        {/* Forehead calico patch */}
        <path d="M140 82c10-10 30-10 40 0-8 10-32 10-40 0Z" fill="#4A3A32" fillOpacity="0.65" />
        {/* Emerald Eyes */}
        <ellipse cx="146" cy="108" rx="6" ry="7" fill="#2E6B52" />
        <ellipse cx="146" cy="108" rx="2.5" ry="5.5" fill="#16241F" />
        <circle cx="144" cy="105" r="1.8" fill="#FFFFFF" />
        <ellipse cx="174" cy="108" rx="6" ry="7" fill="#2E6B52" />
        <ellipse cx="174" cy="108" rx="2.5" ry="5.5" fill="#16241F" />
        <circle cx="172" cy="105" r="1.8" fill="#FFFFFF" />
        {/* Nose & Whiskers */}
        <path d="M156 119l4 4 4-4h-8Z" fill="#C86135" />
        <path d="M136 118h-20M136 124h-18M184 118h20M184 124h18" stroke="#16241F" strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.55" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 320 260" fill="none" className={className} aria-label="Stylized Ringneck Parakeet illustration">
      <circle cx="160" cy="135" r="102" fill="#D9EBF1" />
      {/* Brass Perch */}
      <path d="M68 188h184" stroke="#C9973B" strokeWidth="7" strokeLinecap="round" />
      {/* Tail feathers */}
      <path d="M192 162l56 44-16 8-48-44 8-8Z" fill="#1F6B88" />
      <path d="M196 156l62 30-10 10-58-30 6-10Z" fill="#2E8B6E" />
      {/* Body */}
      <ellipse cx="156" cy="144" rx="34" ry="48" transform="rotate(-14 156 144)" fill="#3CA37A" />
      {/* Wing */}
      <path d="M148 122c28 2 44 26 36 52-24 2-46-18-36-52Z" fill="#1F6B88" />
      <path d="M152 128c18 4 28 18 24 36-14-2-28-14-24-36Z" fill="#52B98D" />
      {/* Head */}
      <circle cx="144" cy="92" r="26" fill="#44B284" />
      {/* Ringneck collar */}
      <path d="M126 108c14 10 28 10 38 2" stroke="#C86135" strokeWidth="4.5" strokeLinecap="round" />
      {/* Beak */}
      <path d="M118 88c-16 0-22 10-18 20 8-4 14-8 20-8l-2-12Z" fill="#C86135" />
      {/* Eye */}
      <circle cx="136" cy="88" r="5.5" fill="#FFFFFF" />
      <circle cx="135" cy="88" r="3" fill="#16241F" />
      <circle cx="134" cy="86.5" r="1.1" fill="#FFFFFF" />
      {/* Feet on perch */}
      <path d="M148 184v10M162 184v10" stroke="#C9973B" strokeWidth="4" strokeLinecap="round" />
      {/* Floating feather accent */}
      <path d="M226 86c14-14 28-14 34-6-10 12-22 18-34 6Z" fill="#C9973B" fillOpacity="0.65" />
    </svg>
  );
};

export const ProductArtBadge: React.FC<{
  category: string;
  accentHex: string;
}> = ({ category, accentHex }) => {
  return (
    <div
      className="relative w-full h-full flex items-center justify-center overflow-hidden rounded-2xl"
      style={{ backgroundColor: `${accentHex}14` }}
    >
      <svg viewBox="0 0 180 140" className="w-40 h-32" aria-hidden="true">
        <ellipse cx="90" cy="116" rx="46" ry="8" fill="#16241F" fillOpacity="0.08" />
        {category === 'Dogs' || category === 'Treats' ? (
          <>
            <rect x="54" y="24" width="72" height="90" rx="14" fill="#FFFFFF" stroke={accentHex} strokeWidth="2.5" />
            <rect x="54" y="42" width="72" height="32" fill={accentHex} />
            <circle cx="90" cy="58" r="10" fill="#F7F3EC" />
            <path d="M68 88h44M74 98h32" stroke="#16241F" strokeOpacity="0.2" strokeWidth="4" strokeLinecap="round" />
          </>
        ) : category === 'Grooming' ? (
          <>
            <rect x="66" y="38" width="48" height="76" rx="14" fill="#FFFFFF" stroke={accentHex} strokeWidth="2.5" />
            <rect x="78" y="22" width="24" height="16" rx="5" fill={accentHex} />
            <rect x="66" y="64" width="48" height="24" fill={`${accentHex}26`} />
            <circle cx="90" cy="76" r="6" fill={accentHex} />
          </>
        ) : category === 'Cats' ? (
          <>
            <ellipse cx="90" cy="96" rx="44" ry="18" fill="#FFFFFF" stroke={accentHex} strokeWidth="2.5" />
            <path d="M62 78c0-20 12-34 28-34s28 14 28 34" fill={`${accentHex}22`} stroke={accentHex} strokeWidth="2.5" />
            <path d="M90 34v32" stroke={accentHex} strokeWidth="4" strokeLinecap="round" />
            <circle cx="90" cy="28" r="4" fill="#C9973B" />
          </>
        ) : category === 'Birds' ? (
          <>
            <path d="M40 94L140 62" stroke="#C9973B" strokeWidth="10" strokeLinecap="round" />
            <circle cx="72" cy="54" r="18" fill={accentHex} fillOpacity="0.82" />
            <circle cx="110" cy="44" r="14" fill="#3CA37A" fillOpacity="0.8" />
            <circle cx="90" cy="98" r="16" fill="#F5EBD4" stroke={accentHex} strokeWidth="2" />
          </>
        ) : (
          <>
            <rect x="58" y="42" width="64" height="68" rx="16" fill="#FFFFFF" stroke={accentHex} strokeWidth="2.5" />
            <rect x="72" y="26" width="36" height="16" rx="6" fill={accentHex} />
            <path d="M90 62v28M76 76h28" stroke={accentHex} strokeWidth="6" strokeLinecap="round" />
          </>
        )}
      </svg>
    </div>
  );
};

export const QRPassportSVG: React.FC<{ code: string }> = ({ code }) => {
  // Deterministic pseudo-QR grid from passport string
  const seed = code.split('').reduce((a, ch) => a + ch.charCodeAt(0), 0);
  const cells: JSX.Element[] = [];
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const isCorner = (r < 3 && c < 3) || (r < 3 && c > 5) || (r > 5 && c < 3);
      const val = isCorner || ((r * 13 + c * 7 + seed) % 3 === 0);
      if (val) {
        cells.push(
          <rect
            key={`${r}-${c}`}
            x={c * 8 + 4}
            y={r * 8 + 4}
            width="6.5"
            height="6.5"
            rx="1.2"
            fill="#16241F"
          />,
        );
      }
    }
  }
  return (
    <svg viewBox="0 0 80 80" className="w-20 h-20 bg-white rounded-xl p-1 border border-ink/10" aria-label={`Passport QR ${code}`}>
      {cells}
    </svg>
  );
};
