'use client'

import { useEffect, useRef } from 'react'
import { Box } from '@mui/material'

/**
 * ParticleField — an interactive connected-node network ("constellation").
 *
 * Nodes drift slowly; nearby nodes are joined by thin lines whose opacity
 * fades with distance. The pointer attracts/energises nearby nodes and
 * strengthens their links, giving the lively, technical, interactive feel of
 * a live system diagram. A few nodes carry the tertiary (orange) accent.
 *
 * Occupies the right portion of the section, clearly visible. Raw canvas,
 * no deps. Respects prefers-reduced-motion (slow drift, no pointer energy).
 * Decorative (aria-hidden).
 */

const NODE_COUNT = 64
const LINK_DIST = 132          // px: connect nodes closer than this
const POINTER_RADIUS = 200     // px: pointer influence radius
const ACCENT_EVERY = 9

interface Node {
  x: number; y: number
  vx: number; vy: number
  accent: boolean
  r: number
}

export default function ParticleField({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let W = 0, H = 0

    // The network lives in the RIGHT region of the section. We define a field
    // rect and keep nodes bouncing inside it so it reads as a contained system
    // rather than smearing across the headline on the left.
    let field = { x: 0, y: 0, w: 0, h: 0 }

    const nodes: Node[] = Array.from({ length: NODE_COUNT }, (_, i) => ({
      x: Math.random(), y: Math.random(),      // normalised within field, set on layout
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      accent: i % ACCENT_EVERY === 0,
      r: 1.8 + Math.random() * 1.2,
    }))
    let placed = false

    const layout = () => {
      const rect = wrap.getBoundingClientRect()
      W = rect.width; H = rect.height
      canvas.width = Math.floor(W * dpr)
      canvas.height = Math.floor(H * dpr)
      canvas.style.width = W + 'px'
      canvas.style.height = H + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      // right ~46% of the section, vertically generous
      // On wide screens the network sits in the right ~46% (beside the text).
      // On narrow screens it fills the whole section as a background, with the
      // text fading the network behind it (mask, below) so words stay legible.
      const wide = W >= 900
      field = wide
        ? { x: W * 0.52, y: H * 0.12, w: W * 0.46, h: H * 0.76 }
        : { x: W * 0.04, y: H * 0.05, w: W * 0.92, h: H * 0.90 }
      if (!placed) {
        for (const n of nodes) {
          n.x = field.x + Math.random() * field.w
          n.y = field.y + Math.random() * field.h
        }
        placed = true
      }
    }
    layout()
    const ro = new ResizeObserver(layout)
    ro.observe(wrap)

    const pointer = { x: -9999, y: -9999, active: false }
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = e.clientX - rect.left
      pointer.y = e.clientY - rect.top
      pointer.active = true
    }
    const onLeave = () => { pointer.active = false; pointer.x = -9999; pointer.y = -9999 }
    // listen on the whole section so links react as the cursor approaches
    wrap.parentElement?.addEventListener('pointermove', onMove, { passive: true })
    wrap.parentElement?.addEventListener('pointerleave', onLeave)

    let visible = !document.hidden
    const onVis = () => { visible = !document.hidden }
    document.addEventListener('visibilitychange', onVis)
    let inView = true
    const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting }, { threshold: 0.05 })
    io.observe(wrap)

    let raf = 0

    const step = () => {
      // move nodes, bounce within field
      for (const n of nodes) {
        n.x += n.vx
        n.y += n.vy
        if (n.x < field.x) { n.x = field.x; n.vx *= -1 }
        if (n.x > field.x + field.w) { n.x = field.x + field.w; n.vx *= -1 }
        if (n.y < field.y) { n.y = field.y; n.vy *= -1 }
        if (n.y > field.y + field.h) { n.y = field.y + field.h; n.vy *= -1 }

        // pointer influence: gentle pull + energise
        if (pointer.active) {
          const dx = pointer.x - n.x
          const dy = pointer.y - n.y
          const d2 = dx * dx + dy * dy
          if (d2 < POINTER_RADIUS * POINTER_RADIUS) {
            const d = Math.sqrt(d2) || 1
            const f = (1 - d / POINTER_RADIUS) * 0.06
            n.vx += (dx / d) * f
            n.vy += (dy / d) * f
          }
        }
        // damping + keep a baseline drift
        n.vx = Math.max(-0.9, Math.min(0.9, n.vx * 0.99))
        n.vy = Math.max(-0.9, Math.min(0.9, n.vy * 0.99))
      }
    }

    const draw = () => {
      ctx.clearRect(0, 0, W, H)

      // On mobile the network is a full-section backdrop *behind* text, so dim
      // it; on desktop it sits beside the text and can be full strength.
      const intensity = W >= 900 ? 1 : 0.55

      // links
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d = Math.hypot(dx, dy)
          if (d < LINK_DIST) {
            let strength = 1 - d / LINK_DIST          // 0..1
            // brighten links near the pointer
            const mx = (a.x + b.x) / 2
            const my = (a.y + b.y) / 2
            const pd = Math.hypot(pointer.x - mx, pointer.y - my)
            const near = pointer.active && pd < POINTER_RADIUS ? (1 - pd / POINTER_RADIUS) : 0
            const alpha = strength * (0.18 + near * 0.5) * intensity
            const accent = a.accent || b.accent
            ctx.strokeStyle = accent
              ? `rgba(234,88,12,${Math.min(0.9, alpha + near * 0.2 * intensity)})`
              : `rgba(17,24,39,${alpha})`
            ctx.lineWidth = 0.8 + near * 0.8
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }

      // nodes
      for (const n of nodes) {
        const pd = pointer.active ? Math.hypot(pointer.x - n.x, pointer.y - n.y) : 9999
        const near = pd < POINTER_RADIUS ? (1 - pd / POINTER_RADIUS) : 0
        const baseA = (0.55 + near * 0.4) * intensity
        ctx.fillStyle = n.accent
          ? `rgba(234,88,12,${Math.min(1, (0.85 + near * 0.15) * intensity)})`
          : `rgba(17,24,39,${baseA})`
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r + near * 1.2, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    if (reduce) {
      step(); draw()
    } else {
      const tick = () => {
        raf = requestAnimationFrame(tick)
        if (!visible || !inView) return
        step()
        draw()
      }
      tick()
    }

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect(); io.disconnect()
      wrap.parentElement?.removeEventListener('pointermove', onMove)
      wrap.parentElement?.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  return (
    <Box
      ref={wrapRef}
      className={className}
      aria-hidden
      sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
    >
      <canvas ref={canvasRef} style={{ display: 'block', width: '100%', height: '100%' }} />
    </Box>
  )
}
