import type { CSSProperties, ReactNode, JSX } from 'react'

/**
 * GlassShell — implements the Auralis "gradient border shell" technique:
 *   - Outer wrapper paints a 1px hairline gradient
 *   - Inner element is the real surface, glass-tinted with backdrop-blur
 */
export default function GlassShell({
  children,
  className = '',
  style,
  bodyStyle,
  light = false,
  as: Tag = 'div',
}: {
  children: ReactNode
  className?: string
  style?: CSSProperties
  bodyStyle?: CSSProperties
  light?: boolean
  as?: keyof JSX.IntrinsicElements
}) {
  return (
    <Tag
      className={`glass-shell${light ? ' glass-shell-light' : ''} ${className}`.trim()}
      style={style}
    >
      <div className="glass-body" style={bodyStyle}>
        {children}
      </div>
    </Tag>
  )
}
