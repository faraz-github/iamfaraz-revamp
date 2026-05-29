'use client'

import Link from 'next/link'
import { Button, IconButton, Box } from '@mui/material'
import type { ButtonProps, IconButtonProps, BoxProps } from '@mui/material'

/**
 * Client wrappers for MUI components that navigate via next/link.
 *
 * Next.js 16 / React 19 forbid passing a function (such as next/link's `Link`)
 * as a prop from a Server Component to a Client Component. MUI's
 * `component={Link}` does exactly that, which crashes async Server Component
 * pages with "Functions cannot be passed directly to Client Components".
 *
 * Keeping the `component={Link}` assignment inside these client components
 * confines it to the client boundary, so server pages can link safely by
 * passing only serialisable props (href, variant, sx, children, …).
 */

export function LinkButton(props: ButtonProps<typeof Link>) {
  return <Button component={Link} {...props} />
}

export function LinkIconButton(props: IconButtonProps<typeof Link>) {
  return <IconButton component={Link} {...props} />
}

export function LinkBox(props: BoxProps<typeof Link>) {
  return <Box component={Link} {...props} />
}
