/**
 * Design tokens — sourced from DESIGN.md (Auralis system).
 * Plain data only: NO 'use client'. Safe to import from both server and
 * client components. (Reading properties off a 'use client' module from a
 * server component is illegal in the App Router — hence this split.)
 *
 * Light, warm cream surface. Near-black accent. Orange reserved for tertiary
 * contrast. Geist across all text. Flat 0px radius. Glass surfaces with thin
 * gradient borders.
 */
export const tokens = {
  background:    '#FFF7ED',
  surface:       '#FFFFFF',
  surfaceDark:   '#1C1C1E',
  surfaceTint:   'rgba(255,255,255,0.55)',
  surfaceTint2:  'rgba(255,255,255,0.75)',

  textPrimary:   '#111827',
  textSecondary: '#4B5563',
  textMuted:     '#6B7280',
  textDisabled:  '#9CA3AF',
  textOnDark:    '#FFFFFF',

  primary:       '#111827',
  tertiary:      '#EA580C',
  tertiaryDeep:  '#E11D48',
  tertiaryDim:   'rgba(234,88,12,0.08)',

  border:        'rgba(17,24,39,0.08)',
  borderStrong:  'rgba(17,24,39,0.16)',
  borderGlass:   'rgba(255,255,255,0.9)',

  success: '#16A34A',
  error:   '#DC2626',
  warning: '#CA8A04',
  info:    '#0EA5E9',

  shadowSoft:    '0 2px 3px -1px rgba(0,0,0,0.10), 0 0 0 1px rgba(25,28,33,0.08)',
  shadowGlow:    '-15px 0 30px -10px rgba(255,255,255,0.9)',
} as const

export const fontStack =
  '"Geist", var(--font-geist-sans), -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
