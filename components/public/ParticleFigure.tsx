'use client'

import { useEffect, useRef } from 'react'
import { Box } from '@mui/material'
import { tokens } from '@/styles/tokens'

/**
 * ParticleFigure — a sparse particle cloud that resolves into a stylized
 * "developer at a desk" silhouette (Antigravity-style low density).
 *
 * Behaviour:
 *   - In view  -> particles ease toward their target positions (assembled).
 *   - Out of view / pointer-away -> particles drift apart into a loose cloud.
 *   - Pointer near the canvas tightens the assembly (interactive pull).
 *
 * Source shape is sampled from an internal SVG path (no external art needed).
 * Raw canvas, no deps. Respects prefers-reduced-motion (renders assembled,
 * static). Decorative (aria-hidden).
 */

// A stylized seated developer: head, shoulders/torso, an arm reaching to a
// laptop wedge in front. Designed as filled silhouette paths in a 0..1000 box.
// Kept simple — the sparseness reads as "developer", detail is intentionally low.
const FIGURE_PATHS = [
  // head
  'M500 150 m-70,0 a70,70 0 1,0 140,0 a70,70 0 1,0 -140,0',
  // neck + shoulders + torso (trapezoid hoodie shape)
  'M430 230 L570 230 L640 360 L660 560 L340 560 L360 360 Z',
  // left upper arm / forearm reaching down-forward
  'M360 380 L320 470 L300 560 L360 560 L390 470 Z',
  // right arm reaching toward laptop
  'M640 380 L690 470 L710 540 L660 560 L610 470 Z',
  // laptop base (wedge in front)
  'M300 600 L700 600 L760 680 L240 680 Z',
  // laptop screen (raised behind base)
  'M340 600 L660 600 L640 510 L360 510 Z',
]

interface P {
  x: number; y: number       // current
  tx: number; ty: number     // target (on shape)
  hx: number; hy: number     // home (dispersed cloud)
  vx: number; vy: number
  accent: boolean
  r: number
}

export default function ParticleFigure({
  className,
  density = 1,
}: {
  className?: string
  density?: number
}) {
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

    // ---- sample target points from the figure paths ----
    const VB = 1000
    let points: { x: number; y: number }[] = []

    const buildPoints = () => {
      points = []
      // Use Path2D + isPointInPath sampling on a virtual 0..VB grid.
      const path2ds = FIGURE_PATHS.map((d) => new Path2D(d))
      const step = 14 / density            // smaller step -> denser
      ctx.save()
      // scale virtual coords: we test in VB space using a temp transform
      const scale = 1                       // sample in VB space directly
      for (let y = 0; y < VB; y += step) {
        for (let x = 0; x < VB; x += step) {
          for (const p of path2ds) {
            if (ctx.isPointInPath(p, x * scale, y * scale)) {
              // jitter a touch so it doesn't look like a grid
              points.push({
                x: x + (Math.random() - 0.5) * step,
                y: y + (Math.random() - 0.5) * step,
              })
              break
            }
          }
        }
      }
      ctx.restore()
    }
    buildPoints()

    // ---- particles ----
    let W = 0, H = 0
    let particles: P[] = []

    const layout = () => {
      const rect = wrap.getBoundingClientRect()
      W = rect.width
      H = rect.height
      canvas.width = Math.floor(W * dpr)
      canvas.height = Math.floor(H * dpr)
      canvas.style.width = W + 'px'
      canvas.style.height = H + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      // map VB-space figure into the canvas (contain, centred, slight right bias)
      const s = Math.min(W, H) / VB * 0.92
      const offX = (W - VB * s) / 2
      const offY = (H - VB * s) / 2

      const accentEvery = 22
      particles = points.map((pt, i) => {
        const tx = offX + pt.x * s
        const ty = offY + pt.y * s
        return {
          x: Math.random() * W, y: Math.random() * H,
          tx, ty,
          hx: tx + (Math.random() - 0.5) * W * 0.9,
          hy: ty + (Math.random() - 0.5) * H * 0.9,
          vx: 0, vy: 0,
          accent: i % accentEvery === 0,
          r: 0.8 + Math.random() * 1.1,
        }
      })
    }
    layout()

    // ---- interaction / visibility state ----
    let assembled = 0          // 0 = dispersed, 1 = assembled
    let inView = false
    let pointer = { x: -9999, y: -9999, active: false }

    const io = new IntersectionObserver(
      ([e]) => { inView = e.isIntersecting },
      { threshold: 0.25 },
    )
    io.observe(wrap)

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = e.clientX - rect.left
      pointer.y = e.clientY - rect.top
      pointer.active = true
    }
    const onLeave = () => { pointer.active = false; pointer.x = -9999; pointer.y = -9999 }
    wrap.addEventListener('pointermove', onMove, { passive: true })
    wrap.addEventListener('pointerleave', onLeave)

    const ro = new ResizeObserver(layout)
    ro.observe(wrap)

    let visible = !document.hidden
    const onVis = () => { visible = !document.hidden }
    document.addEventListener('visibilitychange', onVis)

    // ---- render loop ----
    let raf = 0
    const tick = () => {
      raf = requestAnimationFrame(tick)
      if (!visible) return

      // target assembly level: assembled when in view; pointer tightens further
      const goal = inView ? (pointer.active ? 1 : 0.86) : 0.12
      assembled += (goal - assembled) * 0.05

      ctx.clearRect(0, 0, W, H)

      for (const p of particles) {
        // blend between home(cloud) and target(figure) by assembled
        const gx = p.hx + (p.tx - p.hx) * assembled
        const gy = p.hy + (p.ty - p.hy) * assembled

        // spring toward goal
        p.vx += (gx - p.x) * 0.02
        p.vy += (gy - p.y) * 0.02

        // gentle pointer repulsion for life
        if (pointer.active) {
          const dx = p.x - pointer.x
          const dy = p.y - pointer.y
          const d2 = dx * dx + dy * dy
          if (d2 < 9000) {
            const f = (9000 - d2) / 9000
            p.vx += (dx / Math.sqrt(d2 + 1)) * f * 0.6
            p.vy += (dy / Math.sqrt(d2 + 1)) * f * 0.6
          }
        }

        p.vx *= 0.86
        p.vy *= 0.86
        p.x += p.vx
        p.y += p.vy

        const alpha = 0.25 + assembled * 0.55
        if (p.accent) {
          ctx.fillStyle = `rgba(234,88,12,${Math.min(1, alpha + 0.1)})`
        } else {
          ctx.fillStyle = `rgba(17,24,39,${alpha})`
        }
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    if (reduce) {
      // static assembled frame
      assembled = 1
      for (const p of particles) { p.x = p.tx; p.y = p.ty }
      ctx.clearRect(0, 0, W, H)
      for (const p of particles) {
        ctx.fillStyle = p.accent ? 'rgba(234,88,12,0.9)' : 'rgba(17,24,39,0.7)'
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill()
      }
    } else {
      tick()
    }

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      wrap.removeEventListener('pointermove', onMove)
      wrap.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [density])

  return (
    <Box
      ref={wrapRef}
      className={className}
      aria-hidden
      sx={{ width: '100%', height: '100%', position: 'relative', minHeight: 320 }}
    >
      <canvas ref={canvasRef} style={{ display: 'block', width: '100%', height: '100%' }} />
    </Box>
  )
}
