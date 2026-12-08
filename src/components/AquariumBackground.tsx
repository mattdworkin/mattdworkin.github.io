"use client"

import { useEffect, useRef } from "react"

type Kind = "fish" | "shark" | "ray"

type Swimmer = {
  kind: Kind
  length: number
  alpha: number
  speed: number
  direction: 1 | -1
  x: number // px
  y: number // fraction of viewport height
  phase: number
  swayRate: number
  bobRate: number
  bobAmount: number
  margin: number
  // Offsets (px) of each body; a lone swimmer has one, a school has several.
  members: { dx: number; dy: number; phase: number }[]
}

type Spec = { kind: Kind; depth: number; school?: number }

// The page is already near-black, so a darker fill would be invisible at these
// opacities. A muted slate just above the background reads as a soft shadow.
const SILHOUETTE_COLOR = "rgb(84, 128, 172)"
const MIN_ALPHA = 0.04
const MAX_ALPHA = 0.1

const MAX_DPR = 1.5
// Drawing below display resolution lets the upscale soften edges for free.
const RENDER_SCALE = 0.5
// The drift is slow enough that ~30fps is indistinguishable from 60.
const MIN_FRAME_MS = 28
const MAX_DELTA_MS = 100
const RESIZE_DEBOUNCE_MS = 150
const MOBILE_WIDTH = 768

// depth: 0 = far (small, faint, slow), 1 = near. Listed far to near (draw order).
const DESKTOP_SPECS: Spec[] = [
  { kind: "fish", depth: 0.05 },
  { kind: "fish", depth: 0.1, school: 6 },
  { kind: "ray", depth: 0.15 },
  { kind: "shark", depth: 0.25 },
  { kind: "fish", depth: 0.35 },
  { kind: "fish", depth: 0.4, school: 5 },
  { kind: "ray", depth: 0.5 },
  { kind: "fish", depth: 0.6 },
  { kind: "fish", depth: 0.75 },
  { kind: "ray", depth: 0.85 },
  { kind: "fish", depth: 0.9 },
  { kind: "shark", depth: 1 },
]

const MOBILE_SPECS: Spec[] = [
  { kind: "fish", depth: 0.1 },
  { kind: "ray", depth: 0.3 },
  { kind: "fish", depth: 0.45 },
  { kind: "fish", depth: 0.65 },
  { kind: "shark", depth: 0.75 },
  { kind: "ray", depth: 0.9 },
]

const LENGTH_RANGE: Record<Kind, [number, number]> = {
  fish: [36, 92],
  shark: [150, 340],
  ray: [100, 220],
}

// Outlines are closed cubic bezier paths in unit space, facing +x with the nose
// near x = 0.5 and the tail at x = -0.5. First row is the start point; each
// following row is [c1x, c1y, c2x, c2y, x, y]. One outline per creature keeps
// translucent fills from doubling up where fins meet the body.
const OUTLINES: Record<Kind, number[][]> = {
  fish: [
    [0.5, 0.01],
    [0.42, -0.07, 0.3, -0.125, 0.16, -0.145],
    [0.1, -0.2, 0, -0.225, -0.08, -0.205],
    [-0.07, -0.17, -0.09, -0.13, -0.12, -0.115],
    [-0.2, -0.085, -0.27, -0.05, -0.32, -0.032],
    [-0.38, -0.07, -0.44, -0.15, -0.5, -0.18],
    [-0.465, -0.1, -0.445, -0.04, -0.44, 0],
    [-0.445, 0.04, -0.465, 0.1, -0.5, 0.17],
    [-0.44, 0.14, -0.38, 0.07, -0.32, 0.034],
    [-0.26, 0.055, -0.2, 0.08, -0.15, 0.1],
    [-0.17, 0.13, -0.18, 0.155, -0.17, 0.18],
    [-0.11, 0.175, -0.05, 0.16, -0.02, 0.135],
    [0.04, 0.145, 0.1, 0.145, 0.16, 0.135],
    [0.3, 0.125, 0.42, 0.07, 0.5, 0.01],
  ],
  shark: [
    [0.5, -0.01],
    [0.42, -0.055, 0.3, -0.085, 0.16, -0.092],
    [0.1, -0.12, 0.06, -0.18, 0.015, -0.215],
    [0.015, -0.16, 0.005, -0.115, -0.02, -0.088],
    [-0.12, -0.075, -0.2, -0.055, -0.25, -0.042],
    [-0.265, -0.055, -0.28, -0.065, -0.295, -0.07],
    [-0.295, -0.05, -0.3, -0.04, -0.31, -0.032],
    [-0.34, -0.028, -0.36, -0.024, -0.38, -0.024],
    [-0.42, -0.07, -0.46, -0.15, -0.5, -0.2],
    [-0.475, -0.12, -0.45, -0.05, -0.435, -0.005],
    [-0.44, 0.035, -0.45, 0.07, -0.465, 0.1],
    [-0.43, 0.075, -0.4, 0.04, -0.38, 0.012],
    [-0.3, 0.025, -0.22, 0.04, -0.16, 0.052],
    [-0.18, 0.07, -0.195, 0.085, -0.205, 0.105],
    [-0.16, 0.1, -0.12, 0.085, -0.09, 0.065],
    [0, 0.08, 0.06, 0.085, 0.09, 0.085],
    [0.06, 0.13, 0.02, 0.185, -0.035, 0.22],
    [0.05, 0.205, 0.14, 0.15, 0.2, 0.078],
    [0.28, 0.07, 0.34, 0.06, 0.39, 0.045],
    [0.43, 0.035, 0.48, 0.02, 0.5, -0.01],
  ],
  ray: [
    [0.42, 0],
    [0.38, -0.06, 0.32, -0.1, 0.26, -0.16],
    [0.2, -0.25, 0.12, -0.34, 0.02, -0.4],
    [0.02, -0.3, -0.04, -0.2, -0.1, -0.1],
    [-0.13, -0.06, -0.15, -0.035, -0.17, -0.018],
    [-0.28, -0.01, -0.4, -0.006, -0.5, 0],
    [-0.4, 0.006, -0.28, 0.01, -0.17, 0.018],
    [-0.15, 0.035, -0.13, 0.06, -0.1, 0.1],
    [-0.04, 0.2, 0.02, 0.3, 0.02, 0.4],
    [0.12, 0.34, 0.2, 0.25, 0.26, 0.16],
    [0.32, 0.1, 0.38, 0.06, 0.42, 0],
  ],
}

const lerp = (from: number, to: number, t: number) => from + (to - from) * t

// Bends a unit-space point for the current stroke of the swim cycle.
function flex(kind: Kind, x: number, y: number, cycle: number): [number, number] {
  const tail = Math.max(0, 0.15 - x) / 0.65 // 0 at mid-body, 1 at tail tip
  const bend = tail * tail

  if (kind === "ray") {
    // Wings ripple: tips narrow with each beat and sweep slightly behind the body.
    const wing = Math.abs(y) / 0.4
    const beat = Math.sin(cycle - wing * 0.9)
    return [
      x + wing * wing * beat * 0.035,
      y * (0.8 + beat * wing * 0.14) + bend * Math.sin(cycle * 0.5 + x * 4) * 0.07,
    ]
  }

  // Seen side-on, a tail beat mostly foreshortens the tail, plus a little wave.
  const beat = Math.sin(cycle + x * 3)
  return [x + bend * (beat + 1) * 0.04, y + bend * beat * 0.04]
}

function drawSilhouette(ctx: CanvasRenderingContext2D, kind: Kind, cycle: number) {
  const [start, ...curves] = OUTLINES[kind]

  ctx.beginPath()
  const [startX, startY] = flex(kind, start[0], start[1], cycle)
  ctx.moveTo(startX, startY)
  for (const c of curves) {
    const [ax, ay] = flex(kind, c[0], c[1], cycle)
    const [bx, by] = flex(kind, c[2], c[3], cycle)
    const [x, y] = flex(kind, c[4], c[5], cycle)
    ctx.bezierCurveTo(ax, ay, bx, by, x, y)
  }
  ctx.closePath()
  ctx.fill()
}

function createSwimmers(width: number): Swimmer[] {
  const specs = width < MOBILE_WIDTH ? MOBILE_SPECS : DESKTOP_SPECS
  const sizeScale = Math.min(1.15, Math.max(0.6, width / 1280))
  const seedX = Math.random()
  const seedY = Math.random()

  return specs.map(({ kind, depth, school }, i) => {
    const [minLength, maxLength] = LENGTH_RANGE[kind]
    const length = (school ? lerp(14, 24, depth) : lerp(minLength, maxLength, depth)) * sizeScale

    const members = Array.from({ length: school ?? 1 }, (_, m) => ({
      // Loose staggered formation trailing behind the first fish.
      dx: m === 0 ? 0 : -length * (m * 0.75 + Math.random() * 0.5),
      dy: m === 0 ? 0 : length * (m % 2 ? 1 : -1) * (0.4 + Math.random() * 0.9),
      phase: Math.random() * Math.PI * 2,
    }))

    return {
      kind,
      length,
      alpha: lerp(MIN_ALPHA, MAX_ALPHA, depth),
      speed: lerp(7, 18, depth) * (kind === "shark" ? 1.3 : 1) * lerp(0.85, 1.15, Math.random()),
      direction: Math.random() < 0.5 ? 1 : -1,
      // Low-discrepancy spacing avoids clumps that plain random would produce.
      x: ((seedX + i * 0.7549) % 1) * width,
      y: lerp(0.1, 0.92, (seedY + i * 0.5698) % 1),
      phase: Math.random() * Math.PI * 2,
      swayRate: kind === "fish" ? lerp(3.4, 2.2, depth) : 1.2,
      bobRate: lerp(0.18, 0.32, Math.random()),
      bobAmount: lerp(5, 16, depth),
      margin: length * (school ? school + 1 : 1),
      members,
    }
  })
}

export function AquariumBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")

    let width = 0
    let height = 0
    let pixelScale = 1
    let swimmers: Swimmer[] = []
    let time = 0 // seconds of animation
    let lastFrame: number | null = null
    let frameId: number | undefined
    let resizeTimer: number | undefined

    const draw = () => {
      ctx.setTransform(pixelScale, 0, 0, pixelScale, 0, 0)
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = SILHOUETTE_COLOR

      for (const s of swimmers) {
        const bobCycle = time * s.bobRate + s.phase
        const bob = Math.sin(bobCycle) * s.bobAmount
        // Nose follows the vertical drift.
        const tilt = Math.atan2(Math.cos(bobCycle) * s.bobAmount * s.bobRate, s.speed)

        ctx.globalAlpha = s.alpha
        for (const member of s.members) {
          ctx.save()
          ctx.translate(s.x + member.dx * s.direction, s.y * height + bob + member.dy)
          ctx.scale(s.direction * s.length, s.length)
          ctx.rotate(tilt)
          drawSilhouette(ctx, s.kind, time * s.swayRate + s.phase + member.phase)
          ctx.restore()
        }
      }
    }

    const advance = (seconds: number) => {
      time += seconds
      for (const s of swimmers) {
        s.x += s.speed * s.direction * seconds
        if (s.direction === 1 && s.x > width + s.margin) {
          s.x = -s.margin
        } else if (s.direction === -1 && s.x < -s.margin) {
          s.x = width + s.margin
        } else {
          continue
        }
        // Fully off screen: re-enter at a new height.
        s.y = lerp(0.1, 0.92, Math.random())
      }
    }

    const tick = (now: number) => {
      frameId = requestAnimationFrame(tick)
      if (lastFrame === null) {
        lastFrame = now
        return
      }
      const elapsed = now - lastFrame
      if (elapsed < MIN_FRAME_MS) return
      lastFrame = now
      advance(Math.min(elapsed, MAX_DELTA_MS) / 1000)
      draw()
    }

    const stop = () => {
      if (frameId !== undefined) cancelAnimationFrame(frameId)
      frameId = undefined
      lastFrame = null
    }

    // Runs or pauses the loop to match tab visibility and motion preference.
    const syncLoop = () => {
      stop()
      if (!document.hidden && !motionQuery.matches) {
        frameId = requestAnimationFrame(tick)
      }
    }

    const resize = () => {
      const previousWidth = width
      width = canvas.clientWidth
      height = canvas.clientHeight
      pixelScale = Math.min(window.devicePixelRatio || 1, MAX_DPR) * RENDER_SCALE
      canvas.width = Math.max(1, Math.round(width * pixelScale))
      canvas.height = Math.max(1, Math.round(height * pixelScale))

      const crossedBreakpoint = (previousWidth < MOBILE_WIDTH) !== (width < MOBILE_WIDTH)
      if (swimmers.length === 0 || crossedBreakpoint) {
        swimmers = createSwimmers(width)
      } else if (previousWidth > 0) {
        for (const s of swimmers) s.x *= width / previousWidth
      }
      draw()
    }

    const handleResize = () => {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(resize, RESIZE_DEBOUNCE_MS)
    }

    resize()
    syncLoop()

    window.addEventListener("resize", handleResize)
    document.addEventListener("visibilitychange", syncLoop)
    motionQuery.addEventListener("change", syncLoop)

    return () => {
      stop()
      window.clearTimeout(resizeTimer)
      window.removeEventListener("resize", handleResize)
      document.removeEventListener("visibilitychange", syncLoop)
      motionQuery.removeEventListener("change", syncLoop)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full print:hidden"
    />
  )
}
