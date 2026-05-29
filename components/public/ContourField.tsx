'use client'

import { useEffect, useMemo, useRef } from 'react'
import { Box } from '@mui/material'
import { tokens } from '@/styles/tokens'

/**
 * ContourField — Auralis flowing topographic contour lines (Direction C).
 * Drifts slowly and continuously like slow-moving terrain; one line is the
 * tertiary accent. Pure SVG animated via rAF; respects prefers-reduced-motion;
 * pauses when tab hidden; self-contained, decorative (aria-hidden).
 *
 * Parameterized so the same component renders BOTH:
 *   - the small contained mobile backdrop, and
 *   - a tall, full-bleed desktop field that fills 100vh.
 */

const POINTS = 7

interface ContourFieldProps {
  className?: string
  showAccent?: boolean
  /** number of contour lines */
  lineCount?: number
  /** svg viewBox width / height */
  width?: number
  height?: number
  /** which line carries the accent (defaults to centre) */
  accentIndex?: number
  /** how svg fills its container: 'fit' keeps aspect (mobile), 'fill' stretches to box (desktop full-bleed) */
  fit?: 'fit' | 'fill'
  /** vertical fraction of height the line-stack occupies (1 = edge to edge). */
  spread?: number
}

function makeSeeds(lineCount: number) {
  return Array.from({ length: lineCount }, (_, li) =>
    Array.from({ length: POINTS }, (_, pi) => ({
      phase: (li * 0.7 + pi * 1.3) % (Math.PI * 2),
      speed: 0.16 + ((li * 7 + pi * 3) % 10) / 60,
      amp: 14 + ((li * 5 + pi * 11) % 16),
    })),
  )
}

export default function ContourField({
  className,
  showAccent = true,
  lineCount = 11,
  width = 460,
  height = 460,
  accentIndex,
  fit = 'fit',
  spread = 1.0,
}: ContourFieldProps) {
  const pathsRef = useRef<(SVGPathElement | null)[]>([])
  const dotRef = useRef<SVGCircleElement | null>(null)

  const cfg = useMemo(() => {
    const ACCENT = accentIndex ?? Math.floor(lineCount / 2)
    const MARGIN_X = -width * 0.09
    const STEP_X = (width - MARGIN_X * 2) / (POINTS - 1)
    const stackH = height * spread
    const LINE_GAP = stackH / (lineCount + 1)
    const BASE_Y = (height - stackH) / 2 + LINE_GAP
    const seeds = makeSeeds(lineCount)
    return { ACCENT, MARGIN_X, STEP_X, LINE_GAP, BASE_Y, seeds }
  }, [lineCount, width, height, accentIndex, spread])

  const buildPath = useMemo(() => {
    return (lineIndex: number, t: number): string => {
      const { MARGIN_X, STEP_X, LINE_GAP, BASE_Y, seeds } = cfg
      const baseY = BASE_Y + lineIndex * LINE_GAP
      const pts: [number, number][] = []
      for (let pi = 0; pi < POINTS; pi++) {
        const x = MARGIN_X + pi * STEP_X
        const s = seeds[lineIndex][pi]
        const y = baseY + Math.sin(t * s.speed + s.phase) * s.amp
        pts.push([x, y])
      }
      let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`
      for (let i = 0; i < pts.length - 1; i++) {
        const p0 = pts[i - 1] ?? pts[i]
        const p1 = pts[i]
        const p2 = pts[i + 1]
        const p3 = pts[i + 2] ?? p2
        const c1x = p1[0] + (p2[0] - p0[0]) / 6
        const c1y = p1[1] + (p2[1] - p0[1]) / 6
        const c2x = p2[0] - (p3[0] - p1[0]) / 6
        const c2y = p2[1] - (p3[1] - p1[1]) / 6
        d += ` C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`
      }
      return d
    }
  }, [cfg])

  const lineOpacity = useMemo(() => {
    return (i: number): number => {
      const dist = Math.abs(i - cfg.ACCENT)
      return Math.max(0.14, 0.6 - dist * 0.055)
    }
  }, [cfg])

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let visible = !document.hidden
    const onVis = () => { visible = !document.hidden }
    document.addEventListener('visibilitychange', onVis)
    const start = performance.now()

    const render = (t: number) => {
      for (let i = 0; i < lineCount; i++) {
        const el = pathsRef.current[i]
        if (el) el.setAttribute('d', buildPath(i, t))
      }
      const dot = dotRef.current
      if (dot) {
        const { ACCENT, BASE_Y, LINE_GAP, seeds } = cfg
        const seed = seeds[ACCENT][Math.round((POINTS - 1) * 0.5)]
        const cx = width * 0.5
        const baseY = BASE_Y + ACCENT * LINE_GAP
        const cy = baseY + Math.sin(t * seed.speed + seed.phase) * seed.amp
        dot.setAttribute('cx', cx.toFixed(1))
        dot.setAttribute('cy', cy.toFixed(1))
      }
    }

    if (reduce) {
      render(0)
      return () => document.removeEventListener('visibilitychange', onVis)
    }
    const loop = () => {
      raf = requestAnimationFrame(loop)
      if (!visible) return
      render((performance.now() - start) / 1000)
    }
    loop()
    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [cfg, buildPath, lineCount, width])

  const isFill = fit === 'fill'

  return (
    <Box
      className={className}
      aria-hidden
      sx={
        isFill
          ? { width: '100%', height: '100%', position: 'relative' }
          : { width: '100%', maxWidth: 480, mx: 'auto', position: 'relative' }
      }
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        height={isFill ? '100%' : undefined}
        preserveAspectRatio={isFill ? 'none' : 'xMidYMid meet'}
        style={{ display: 'block', overflow: 'visible' }}
      >
        {Array.from({ length: lineCount }, (_, i) => {
          const accent = showAccent && i === cfg.ACCENT
          return (
            <path
              key={i}
              ref={(el) => { pathsRef.current[i] = el }}
              d={buildPath(i, 0)}
              fill="none"
              stroke={accent ? tokens.tertiary : tokens.textPrimary}
              strokeWidth={accent ? 1.6 : 0.85}
              strokeLinecap="round"
              opacity={accent ? 0.95 : lineOpacity(i)}
              vectorEffect={isFill ? 'non-scaling-stroke' : undefined}
            />
          )
        })}
        {showAccent && <circle ref={dotRef} r={3.5} fill={tokens.tertiary} />}
      </svg>
    </Box>
  )
}
