import { tokens } from '@/styles/tokens'

const ITEMS = [
  'Next.js', '·', 'React', '·', 'TypeScript', '·', 'Supabase', '·',
  'Node.js', '·', 'PostgreSQL', '·', 'Figma', '·', 'TailwindCSS', '·',
  'REST APIs', '·', 'Full-Stack', '·', 'UI Design', '·', 'Deployment', '·',
]

export default function MarqueeTicker() {
  const repeated = [...ITEMS, ...ITEMS]
  return (
    <div style={{
      backgroundColor: tokens.surface,
      borderTop:    `1px solid ${tokens.border}`,
      borderBottom: `1px solid ${tokens.border}`,
      overflow: 'hidden',
      padding: '14px 0',
    }}>
      <div className="marquee-track">
        {repeated.map((item, i) => (
          <span key={i} style={{
            fontFamily: '"Geist", var(--font-geist-sans), sans-serif',
            fontSize: '13px',
            fontWeight: item === '·' ? 400 : 500,
            color: item === '·' ? tokens.textDisabled : tokens.textSecondary,
            padding: '0 22px',
            whiteSpace: 'nowrap',
            letterSpacing: '0.02em',
          }}>
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
