import React from 'react';
import { MenuItem } from '../data/nutrigoData';

interface MenuIllustrationProps {
  variant: MenuItem['illustrationVariant'];
  name: string;
}

const PALETTES: Record<
  MenuItem['illustrationVariant'],
  { bg: string; bowl: string; accent1: string; accent2: string; accent3: string }
> = {
  'chicken-quinoa': {
    bg: '#ECFDF5',
    bowl: '#FFFFFF',
    accent1: '#D97706',
    accent2: '#10B981',
    accent3: '#F59E0B',
  },
  'pepes-dori': {
    bg: '#F0FDF4',
    bowl: '#FFFFFF',
    accent1: '#047857',
    accent2: '#EAB308',
    accent3: '#991B1B',
  },
  'tempe-steak': {
    bg: '#FFFBEB',
    bowl: '#FFFFFF',
    accent1: '#92400E',
    accent2: '#16A34A',
    accent3: '#EA580C',
  },
  'salmon-shirataki': {
    bg: '#F0F9FF',
    bowl: '#FFFFFF',
    accent1: '#FB7185',
    accent2: '#059669',
    accent3: '#E2E8F0',
  },
  'beef-bulgogi': {
    bg: '#FEF2F2',
    bowl: '#FFFFFF',
    accent1: '#7F1D1D',
    accent2: '#15803D',
    accent3: '#FACC15',
  },
  'gado-quinoa': {
    bg: '#ECFDF5',
    bowl: '#FFFFFF',
    accent1: '#B45309',
    accent2: '#10B981',
    accent3: '#FDE047',
  },
  'omelette-avocado': {
    bg: '#F7FEE7',
    bowl: '#FFFFFF',
    accent1: '#FBBF24',
    accent2: '#4D7C0F',
    accent3: '#A16207',
  },
  'sambal-matah': {
    bg: '#FFF7ED',
    bowl: '#FFFFFF',
    accent1: '#DC2626',
    accent2: '#10B981',
    accent3: '#F1F5F9',
  },
};

export const MenuIllustration: React.FC<MenuIllustrationProps> = ({ variant, name }) => {
  const p = PALETTES[variant];

  return (
    <div
      className="relative w-full aspect-[4/3] overflow-hidden flex items-center justify-center border-b border-slate-200"
      style={{ backgroundColor: p.bg }}
      aria-label={`Ilustrasi hidangan ${name}`}
    >
      <svg
        viewBox="0 0 280 210"
        className="w-full h-full max-w-[260px]"
        role="img"
        aria-hidden="true"
      >
        {/* Subtle table grid lines */}
        <circle cx="140" cy="108" r="78" fill="#0F172A" fillOpacity="0.04" />
        {/* Outer ceramic plate */}
        <circle
          cx="140"
          cy="104"
          r="72"
          fill={p.bowl}
          stroke="#CBD5E1"
          strokeWidth="1.5"
        />
        <circle
          cx="140"
          cy="104"
          r="60"
          fill="none"
          stroke="#E2E8F0"
          strokeWidth="1"
          strokeDasharray="3 4"
        />

        {/* Grain / Base bed */}
        <path
          d="M 86 106 A 54 54 0 0 0 194 106 Q 168 122 140 112 Q 110 120 86 106 Z"
          fill="#F1F5F9"
          stroke="#E2E8F0"
          strokeWidth="1"
        />

        {/* Greens & Veggies */}
        <circle cx="106" cy="88" r="18" fill={p.accent2} fillOpacity="0.88" />
        <circle cx="121" cy="76" r="14" fill={p.accent2} fillOpacity="0.72" />
        <circle cx="96" cy="100" r="11" fill="#047857" fillOpacity="0.85" />

        {/* Main protein centerpiece */}
        <rect
          x="132"
          y="72"
          width="48"
          height="32"
          rx="12"
          transform="rotate(-8 156 88)"
          fill={p.accent1}
        />
        <line
          x1="141"
          y1="79"
          x2="171"
          y2="75"
          stroke="#FFFFFF"
          strokeOpacity="0.45"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="143"
          y1="88"
          x2="173"
          y2="84"
          stroke="#FFFFFF"
          strokeOpacity="0.45"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="145"
          y1="97"
          x2="175"
          y2="93"
          stroke="#FFFFFF"
          strokeOpacity="0.35"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Secondary macro garnish */}
        <circle cx="166" cy="126" r="13" fill={p.accent3} fillOpacity="0.92" />
        <circle cx="144" cy="132" r="9" fill={p.accent3} fillOpacity="0.75" />
        <circle cx="114" cy="122" r="10" fill={p.accent2} fillOpacity="0.6" />

        {/* Micro seeds / herbs */}
        <circle cx="136" cy="112" r="2.2" fill="#0F172A" fillOpacity="0.35" />
        <circle cx="148" cy="117" r="2" fill="#0F172A" fillOpacity="0.35" />
        <circle cx="126" cy="105" r="2" fill="#0F172A" fillOpacity="0.35" />
        <circle cx="158" cy="109" r="2.2" fill="#0F172A" fillOpacity="0.35" />
      </svg>
    </div>
  );
};
