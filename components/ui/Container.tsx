import type { CSSProperties, ElementType, ReactNode } from 'react'
import { Box } from '@mui/material'
import type { SxProps, Theme } from '@mui/material'

/**
 * Container — the single source of truth for the site's content measure.
 *
 * Every public section pipes its inner content through this so the left/right
 * edges line up perfectly across the nav, hero, and every section. The cap
 * (1280) and the responsive horizontal padding live here and nowhere else, so
 * the alignment can never drift again.
 *
 * Pattern: place page background colors / full-bleed effects on a wrapping
 * element, and put the *content* inside <Container>. Padding + maxWidth are on
 * the same (capped) box — which is what keeps edges consistent on wide screens.
 */
export const CONTENT_MAX_WIDTH = 1280
export const CONTENT_PX = { xs: 6, sm: 10, md: 16, lg: 20 }

interface ContainerProps {
  children: ReactNode
  /** extra sx merged onto the container (e.g. vertical padding, position) */
  sx?: SxProps<Theme>
  className?: string
  style?: CSSProperties
  component?: ElementType
}

export default function Container({
  children,
  sx,
  className,
  style,
  component = 'div',
}: ContainerProps) {
  return (
    <Box
      component={component}
      className={className}
      style={style}
      sx={{
        width: '100%',
        maxWidth: CONTENT_MAX_WIDTH,
        mx: 'auto',
        px: CONTENT_PX,
        ...sx,
      }}
    >
      {children}
    </Box>
  )
}
