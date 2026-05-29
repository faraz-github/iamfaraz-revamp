'use client'

import { useEffect, useRef } from 'react'

/**
 * Dot-matrix particle field — full-bleed background per DESIGN spec.
 * - Raw WebGL (no three.js dep) — lighter and self-contained.
 * - Soft wave motion driven by value-noise in the fragment shader.
 * - Pointer-reactive drift (subtle).
 * - Graceful fallback: if WebGL is unsupported the canvas stays blank
 *   and the parent's warm cream bg shows through (DOM fallback per spec).
 */
export default function WebGLBackdrop({
  className = '',
  opacity = 0.55,
}: {
  className?: string
  opacity?: number
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const cleanupRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false })
    if (!gl) return // DOM fallback handles it

    const vsSource = `
      attribute vec2 a_position;
      void main() { gl_Position = vec4(a_position, 0.0, 1.0); }
    `

    const fsSource = `
      precision highp float;
      uniform float u_time;
      uniform vec2  u_resolution;
      uniform vec2  u_pointer;
      uniform float u_dpr;

      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
      }

      void main() {
        vec2 uv = gl_FragCoord.xy / u_resolution.xy;
        vec2 p  = uv * 2.0 - 1.0;
        p.x *= u_resolution.x / u_resolution.y;

        vec2 ptr = u_pointer * 0.06;

        float cell    = 26.0 / u_dpr;
        vec2  grid    = (gl_FragCoord.xy - ptr * 40.0) / cell;
        vec2  cellPos = fract(grid) - 0.5;
        vec2  cellId  = floor(grid);

        float wave =
            noise(cellId * 0.06 + u_time * 0.05) * 0.55 +
            noise(cellId * 0.13 - u_time * 0.03) * 0.45;
        cellPos += vec2(sin(wave * 6.2831), cos(wave * 6.2831)) * 0.18;

        float r       = length(cellPos);
        float dotSize = 0.07;
        float mask    = smoothstep(dotSize + 0.02, dotSize - 0.01, r);

        float depth = smoothstep(1.4, 0.2, length(p));
        float bright = 0.45 + 0.55 * hash(cellId);
        float a = mask * depth * bright * 0.55;

        gl_FragColor = vec4(vec3(0.07, 0.09, 0.16), a);
      }
    `

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!
      gl.shaderSource(s, src)
      gl.compileShader(s)
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { gl.deleteShader(s); return null }
      return s
    }

    const vs = compile(gl.VERTEX_SHADER, vsSource)
    const fs = compile(gl.FRAGMENT_SHADER, fsSource)
    if (!vs || !fs) return

    const program = gl.createProgram()!
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { gl.deleteProgram(program); return }
    gl.useProgram(program)

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
      -1, -1,  1, -1,  -1,  1,
      -1,  1,  1, -1,   1,  1,
    ]), gl.STATIC_DRAW)
    const aPos = gl.getAttribLocation(program, 'a_position')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

    const uTime = gl.getUniformLocation(program, 'u_time')
    const uRes  = gl.getUniformLocation(program, 'u_resolution')
    const uPtr  = gl.getUniformLocation(program, 'u_pointer')
    const uDpr  = gl.getUniformLocation(program, 'u_dpr')

    gl.enable(gl.BLEND)
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)

    let pointerX = 0, pointerY = 0, pointerTargetX = 0, pointerTargetY = 0
    const onPointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointerTargetX = ((e.clientX - rect.left) / rect.width)  * 2 - 1
      pointerTargetY = ((e.clientY - rect.top)  / rect.height) * -2 + 1
    }
    window.addEventListener('pointermove', onPointer, { passive: true })

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const resize = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight
      const W = Math.floor(w * dpr), H = Math.floor(h * dpr)
      if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H }
      gl.viewport(0, 0, W, H)
      gl.uniform2f(uRes, W, H)
      gl.uniform1f(uDpr, dpr)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    let raf = 0
    let visible = !document.hidden
    const onVisibility = () => { visible = !document.hidden }
    document.addEventListener('visibilitychange', onVisibility)

    const start = performance.now()
    const tick = () => {
      raf = requestAnimationFrame(tick)
      if (!visible) return
      pointerX += (pointerTargetX - pointerX) * 0.04
      pointerY += (pointerTargetY - pointerY) * 0.04
      gl.uniform1f(uTime, (performance.now() - start) / 1000)
      gl.uniform2f(uPtr, pointerX, pointerY)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.drawArrays(gl.TRIANGLES, 0, 6)
    }
    tick()

    cleanupRef.current = () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onPointer)
      document.removeEventListener('visibilitychange', onVisibility)
      ro.disconnect()
      gl.deleteProgram(program)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
      gl.deleteBuffer(buffer)
    }

    return () => { cleanupRef.current?.() }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={className}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        opacity,
      }}
    />
  )
}
