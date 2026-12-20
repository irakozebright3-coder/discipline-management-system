import { cn } from '../lib/utils.js';

// The Discipline Management mark: a peach shield with a deep Inkberry balance
// scale, a pale rim and base. Dark-on-peach keeps the scale legible at 32px.
export function LogoMark({ className }) {
  return (
    <svg viewBox="0 0 64 64" className={cn('h-8 w-8 shrink-0', className)} role="img" aria-label="Discipline Management logo">
      <defs>
        <linearGradient id="dm-logo-peach" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFB7A5" />
          <stop offset="1" stopColor="#E8846F" />
        </linearGradient>
      </defs>
      <path d="M32 3l24 8v19c0 15.4-10.1 26.4-24 31C18.1 56.4 8 45.4 8 30V11z" fill="url(#dm-logo-peach)" />
      <path d="M32 3l24 8v19c0 15.4-10.1 26.4-24 31C18.1 56.4 8 45.4 8 30V11z" fill="none" stroke="#FFE3DC" strokeWidth="2.6" strokeLinejoin="round" />
      <line x1="17.5" y1="21.5" x2="46.5" y2="21.5" stroke="#1A0B2E" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="32" y1="21.5" x2="32" y2="40.5" stroke="#1A0B2E" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="32" cy="21.5" r="3" fill="#FFE3DC" stroke="#1A0B2E" strokeWidth="1.4" />
      <path d="M17.5 21.5l-4.8 8.4h9.6z" fill="#1A0B2E" />
      <path d="M46.5 21.5l-4.8 8.4h9.6z" fill="#1A0B2E" />
      <line x1="25" y1="44" x2="39" y2="44" stroke="#1A0B2E" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  );
}

export default function SdmsLogo({ className, light = false }) {
  return (
    <span className={cn('inline-flex items-center gap-2 text-lg font-bold tracking-tight', light ? 'text-white' : 'text-foreground', className)}>
      <LogoMark />
      <span>Discipline Management</span>
    </span>
  );
}
